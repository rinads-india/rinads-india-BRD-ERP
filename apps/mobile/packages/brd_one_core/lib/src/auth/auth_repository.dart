import 'package:equatable/equatable.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../api/api_client.dart';
import '../api/endpoints.dart';
import '../config/env.dart';
import 'auth_session.dart';

final brdApiEnvProvider = Provider<ApiEnv>((ref) => ApiEnv.fromDartDefine());

final tokenStoreProvider = Provider<TokenStore>((ref) => TokenStore());

final brdApiClientProvider = Provider<ApiClient>((ref) {
  final tokenStore = ref.watch(tokenStoreProvider);
  return ApiClient(
    env: ref.watch(brdApiEnvProvider),
    accessTokenProvider: () async => (await tokenStore.read())?.accessToken,
  );
});

final authRepositoryProvider = Provider<AuthRepository>((ref) {
  return AuthRepository(
    apiClient: ref.watch(brdApiClientProvider),
    tokenStore: ref.watch(tokenStoreProvider),
  );
});

class MfaSetup extends Equatable {
  const MfaSetup({
    required this.message,
    this.secret,
    this.otpauthUrl,
  });

  factory MfaSetup.fromJson(JsonMap json) {
    return MfaSetup(
      message: json['message']?.toString() ?? '',
      secret: json['secret']?.toString(),
      otpauthUrl: json['otpauthUrl']?.toString(),
    );
  }

  final String message;
  final String? secret;
  final String? otpauthUrl;

  @override
  List<Object?> get props => [message, secret, otpauthUrl];
}

class LoginChallenge extends Equatable {
  const LoginChallenge({
    required this.sessionId,
    required this.mfaRequired,
    this.channels = const [],
    this.mfaSetup,
  });

  factory LoginChallenge.fromJson(JsonMap json) {
    return LoginChallenge(
      sessionId: json['sessionId']?.toString() ?? '',
      mfaRequired: json['mfaRequired'] == true,
      channels: (json['channels'] as List? ?? const [])
          .map((value) => value.toString())
          .toList(growable: false),
      mfaSetup: json['mfaSetup'] == null
          ? null
          : MfaSetup.fromJson(ApiClient.expectMap(json['mfaSetup'])),
    );
  }

  final String sessionId;
  final bool mfaRequired;
  final List<String> channels;
  final MfaSetup? mfaSetup;

  @override
  List<Object?> get props => [sessionId, mfaRequired, channels, mfaSetup];
}

class AuthRepository {
  const AuthRepository({
    required ApiClient apiClient,
    required TokenStore tokenStore,
  })  : _apiClient = apiClient,
        _tokenStore = tokenStore;

  final ApiClient _apiClient;
  final TokenStore _tokenStore;

  Future<LoginChallenge> login({
    required String tenantSlug,
    required String email,
    required String password,
  }) {
    return _apiClient.post<LoginChallenge>(
      BrdEndpoints.authLogin,
      authenticated: false,
      body: {
        'tenantSlug': tenantSlug,
        'email': email,
        'password': password,
      },
      decode: (json) => LoginChallenge.fromJson(ApiClient.expectMap(json)),
    );
  }

  Future<AuthSession> verifyMfa({
    required String sessionId,
    required String code,
  }) async {
    final session = await _apiClient.post<AuthSession>(
      BrdEndpoints.authMfa,
      authenticated: false,
      body: {
        'sessionId': sessionId,
        'code': code,
      },
      decode: (json) => AuthSession.fromJson(ApiClient.expectMap(json)),
    );
    await _tokenStore.save(session);
    return session;
  }

  Future<AuthSession> refresh({String? refreshToken}) async {
    final currentSession = await _tokenStore.read();
    final token = refreshToken ?? currentSession?.refreshToken;

    if (token == null || token.isEmpty || currentSession == null) {
      throw const ApiException(
        message: 'A saved session with a refresh token is required',
        code: 'AUTH_SESSION_REQUIRED',
      );
    }

    final refreshed = await _apiClient.post<JsonMap>(
      BrdEndpoints.authRefresh,
      authenticated: false,
      body: {'refreshToken': token},
      decode: ApiClient.expectMap,
    );
    final updatedSession = currentSession.copyWith(
      accessToken: refreshed['accessToken']?.toString(),
      accessTokenExpiresAt: DateTime.tryParse(
          refreshed['accessTokenExpiresAt']?.toString() ?? ''),
      expiresIn: _readInt(refreshed['expiresIn']),
    );
    await _tokenStore.save(updatedSession);
    return updatedSession;
  }

  Future<void> logout({String? sessionId}) async {
    if (sessionId != null && sessionId.isNotEmpty) {
      await _apiClient.post<void>(
        BrdEndpoints.authLogout,
        body: {'sessionId': sessionId},
        decode: (_) {},
      );
    }
    await _tokenStore.clear();
  }

  Future<AuthSession?> readSession() => _tokenStore.read();
}

int? _readInt(Object? value) {
  if (value is int) {
    return value;
  }
  if (value == null) {
    return null;
  }
  return int.tryParse(value.toString());
}
