import 'dart:convert';

import 'package:equatable/equatable.dart';
import 'package:flutter/foundation.dart';
import 'package:flutter_secure_storage/flutter_secure_storage.dart';

import '../api/api_client.dart';

class AuthUser extends Equatable {
  const AuthUser({
    required this.id,
    required this.name,
    required this.role,
    required this.branch,
  });

  factory AuthUser.fromJson(JsonMap json) {
    return AuthUser(
      id: json['id']?.toString() ?? '',
      name: json['name']?.toString() ?? '',
      role: json['role']?.toString() ?? '',
      branch: json['branch']?.toString() ?? '',
    );
  }

  final String id;
  final String name;
  final String role;
  final String branch;

  JsonMap toJson() => {
        'id': id,
        'name': name,
        'role': role,
        'branch': branch,
      };

  @override
  List<Object?> get props => [id, name, role, branch];
}

class AuthSession extends Equatable {
  const AuthSession({
    required this.accessToken,
    required this.refreshToken,
    required this.user,
    this.accessTokenExpiresAt,
    this.refreshTokenExpiresAt,
    this.expiresIn,
  });

  factory AuthSession.fromJson(JsonMap json) {
    return AuthSession(
      accessToken: json['accessToken']?.toString() ?? '',
      refreshToken: json['refreshToken']?.toString() ?? '',
      user: AuthUser.fromJson(ApiClient.expectMap(json['user'])),
      accessTokenExpiresAt: _readDate(json['accessTokenExpiresAt']),
      refreshTokenExpiresAt: _readDate(json['refreshTokenExpiresAt']),
      expiresIn: _readInt(json['expiresIn']),
    );
  }

  final String accessToken;
  final String refreshToken;
  final AuthUser user;
  final DateTime? accessTokenExpiresAt;
  final DateTime? refreshTokenExpiresAt;
  final int? expiresIn;

  AuthSession copyWith({
    String? accessToken,
    String? refreshToken,
    AuthUser? user,
    DateTime? accessTokenExpiresAt,
    DateTime? refreshTokenExpiresAt,
    int? expiresIn,
  }) {
    return AuthSession(
      accessToken: accessToken ?? this.accessToken,
      refreshToken: refreshToken ?? this.refreshToken,
      user: user ?? this.user,
      accessTokenExpiresAt: accessTokenExpiresAt ?? this.accessTokenExpiresAt,
      refreshTokenExpiresAt:
          refreshTokenExpiresAt ?? this.refreshTokenExpiresAt,
      expiresIn: expiresIn ?? this.expiresIn,
    );
  }

  JsonMap toJson() => {
        'accessToken': accessToken,
        'refreshToken': refreshToken,
        'user': user.toJson(),
        if (accessTokenExpiresAt != null)
          'accessTokenExpiresAt': accessTokenExpiresAt!.toIso8601String(),
        if (refreshTokenExpiresAt != null)
          'refreshTokenExpiresAt': refreshTokenExpiresAt!.toIso8601String(),
        if (expiresIn != null) 'expiresIn': expiresIn,
      };

  @override
  List<Object?> get props => [
        accessToken,
        refreshToken,
        user,
        accessTokenExpiresAt,
        refreshTokenExpiresAt,
        expiresIn,
      ];
}

class TokenStore {
  TokenStore({FlutterSecureStorage? storage})
      : _storage = storage ?? const FlutterSecureStorage();

  static const _sessionKey = 'brd_one.auth.session';
  final FlutterSecureStorage _storage;

  Future<void> save(AuthSession session) {
    return _storage.write(
        key: _sessionKey, value: jsonEncode(session.toJson()));
  }

  Future<AuthSession?> read() async {
    final value = await _storage.read(key: _sessionKey);
    if (value == null || value.isEmpty) {
      return null;
    }

    final decoded = jsonDecode(value);
    return AuthSession.fromJson(ApiClient.expectMap(decoded));
  }

  Future<void> clear() => _storage.delete(key: _sessionKey);
}

DateTime? _readDate(Object? value) {
  if (value == null) {
    return null;
  }
  return DateTime.tryParse(value.toString());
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

class BrdSession {
  const BrdSession(
      {required this.tenant,
      required this.principal,
      required this.mfaVerified});
  final String tenant;
  final String principal;
  final bool mfaVerified;
}

class AuthController extends ChangeNotifier {
  BrdSession? _session;
  bool _awaitingMfa = false;

  BrdSession? get session => _session;
  bool get isAuthenticated => _session != null;
  bool get awaitingMfa => _awaitingMfa;

  void beginPasswordSignIn(
      {required String tenant,
      required String email,
      required String password}) {
    _session = BrdSession(
      tenant: tenant.trim().isEmpty ? 'demo-bengaluru' : tenant.trim(),
      principal: email.trim().isEmpty ? 'consultant@brdone.in' : email.trim(),
      mfaVerified: false,
    );
    _awaitingMfa = true;
    notifyListeners();
  }

  void verifyMfa(String code) {
    final current = _session;
    if (current == null) return;
    _session = BrdSession(
        tenant: current.tenant,
        principal: current.principal,
        mfaVerified: code.trim().isNotEmpty);
    _awaitingMfa = false;
    notifyListeners();
  }

  void signInSimplified(String principal) {
    _session = BrdSession(
        tenant: 'customer-portal',
        principal: principal.trim().isEmpty
            ? 'customer@example.com'
            : principal.trim(),
        mfaVerified: true);
    _awaitingMfa = false;
    notifyListeners();
  }

  void signOut() {
    _session = null;
    _awaitingMfa = false;
    notifyListeners();
  }
}
