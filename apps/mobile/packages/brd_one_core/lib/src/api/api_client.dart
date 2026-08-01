import 'dart:async';
import 'dart:convert';
import 'dart:math';

import 'package:equatable/equatable.dart';
import 'package:http/http.dart' as http;

import '../config/env.dart';

typedef JsonMap = Map<String, dynamic>;
typedef AccessTokenProvider = FutureOr<String?> Function();
typedef JsonDecoder<T> = T Function(Object? json);

class ApiException extends Equatable implements Exception {
  const ApiException({
    required this.message,
    this.statusCode,
    this.code,
    this.details,
  });

  final String message;
  final int? statusCode;
  final String? code;
  final Object? details;

  @override
  List<Object?> get props => [message, statusCode, code, details];

  @override
  String toString() {
    final status = statusCode == null ? '' : ' ($statusCode)';
    final apiCode = code == null ? '' : ' [$code]';
    return 'ApiException$status$apiCode: $message';
  }
}

class ApiClient {
  ApiClient({
    ApiEnv? env,
    http.Client? httpClient,
    this.accessTokenProvider,
    Random? random,
  })  : env = env ?? ApiEnv.fromDartDefine(),
        _httpClient = httpClient ?? http.Client(),
        _random = random ?? Random.secure();

  final ApiEnv env;
  final AccessTokenProvider? accessTokenProvider;
  final http.Client _httpClient;
  final Random _random;

  Future<T> get<T>(
    String path, {
    Map<String, Object?> queryParameters = const {},
    JsonDecoder<T>? decode,
    bool authenticated = true,
  }) async {
    final data = await _request(
      'GET',
      path,
      queryParameters: queryParameters,
      authenticated: authenticated,
    );
    return _decode(data, decode);
  }

  Future<T> post<T>(
    String path, {
    Object? body,
    Map<String, Object?> queryParameters = const {},
    Map<String, String> headers = const {},
    String? idempotencyKey,
    JsonDecoder<T>? decode,
    bool authenticated = true,
  }) async {
    final data = await _request(
      'POST',
      path,
      body: body,
      queryParameters: queryParameters,
      headers: headers,
      idempotencyKey: idempotencyKey,
      authenticated: authenticated,
    );
    return _decode(data, decode);
  }

  Future<T> patch<T>(
    String path, {
    Object? body,
    Map<String, Object?> queryParameters = const {},
    Map<String, String> headers = const {},
    JsonDecoder<T>? decode,
    bool authenticated = true,
  }) async {
    final data = await _request(
      'PATCH',
      path,
      body: body,
      queryParameters: queryParameters,
      headers: headers,
      authenticated: authenticated,
    );
    return _decode(data, decode);
  }

  void close() => _httpClient.close();

  Future<Object?> _request(
    String method,
    String path, {
    Object? body,
    Map<String, Object?> queryParameters = const {},
    Map<String, String> headers = const {},
    String? idempotencyKey,
    bool authenticated = true,
  }) async {
    final requestHeaders = <String, String>{
      'accept': 'application/json',
      ...headers,
    };

    if (body != null) {
      requestHeaders['content-type'] = 'application/json';
    }

    if (authenticated) {
      final accessToken = await accessTokenProvider?.call();
      if (accessToken != null && accessToken.isNotEmpty) {
        requestHeaders['authorization'] = 'Bearer $accessToken';
      }
    }

    if (method == 'POST') {
      requestHeaders.putIfAbsent(
        'idempotency-key',
        () => idempotencyKey ?? _newIdempotencyKey(),
      );
    }

    final response = await _httpClient.send(
      http.Request(method, _uri(path, queryParameters))
        ..headers.addAll(requestHeaders)
        ..body = body == null ? '' : jsonEncode(body),
    );
    final bytes = await response.stream.toBytes();
    final responseBody = utf8.decode(bytes);
    final payload = responseBody.isEmpty ? null : _decodeJson(responseBody);

    if (response.statusCode < 200 || response.statusCode >= 300) {
      throw _exceptionFromPayload(payload, response.statusCode);
    }

    if (payload case {'ok': false}) {
      throw _exceptionFromPayload(payload, response.statusCode);
    }

    if (payload case {'data': final data}) {
      return data;
    }

    return payload;
  }

  Uri _uri(String path, Map<String, Object?> queryParameters) {
    final base = env.baseUri;
    final normalizedPath = path.startsWith('/') ? path : '/$path';
    final basePath = base.path.endsWith('/')
        ? base.path.substring(0, base.path.length - 1)
        : base.path;
    final query = <String, String>{};

    for (final entry in queryParameters.entries) {
      final value = entry.value;
      if (value != null) {
        query[entry.key] = value.toString();
      }
    }

    return base.replace(
      path: '$basePath$normalizedPath',
      queryParameters: query.isEmpty ? null : query,
    );
  }

  Object? _decodeJson(String body) {
    try {
      return jsonDecode(body);
    } on FormatException catch (error) {
      throw ApiException(
        message: 'Response body was not valid JSON',
        code: 'INVALID_JSON',
        details: error.message,
      );
    }
  }

  ApiException _exceptionFromPayload(Object? payload, int statusCode) {
    if (payload case {'error': final Object error}) {
      if (error case {'message': final Object message}) {
        return ApiException(
          message: message.toString(),
          statusCode: statusCode,
          code: error['code']?.toString(),
          details: error,
        );
      }
    }

    return ApiException(
      message:
          statusCode == 401 ? 'Authentication is required' : 'Request failed',
      statusCode: statusCode,
      details: payload,
    );
  }

  T _decode<T>(Object? data, JsonDecoder<T>? decode) {
    if (decode != null) {
      return decode(data);
    }
    return data as T;
  }

  String _newIdempotencyKey() {
    final suffix = List<int>.generate(8, (_) => _random.nextInt(256))
        .map((value) => value.toRadixString(16).padLeft(2, '0'))
        .join();
    return 'brd-mobile-${DateTime.now().microsecondsSinceEpoch}-$suffix';
  }

  static JsonMap expectMap(Object? json) {
    if (json case final Map<String, dynamic> map) {
      return map;
    }
    if (json case final Map<Object?, Object?> map) {
      return map.map((key, value) => MapEntry(key.toString(), value));
    }
    throw const ApiException(
        message: 'Expected a JSON object', code: 'INVALID_RESPONSE');
  }

  static List<JsonMap> expectMapList(Object? json) {
    if (json is! List) {
      throw const ApiException(
          message: 'Expected a JSON array', code: 'INVALID_RESPONSE');
    }
    return json.map(expectMap).toList(growable: false);
  }
}
