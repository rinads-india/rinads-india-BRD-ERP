import 'package:equatable/equatable.dart';

class ApiEnv extends Equatable {
  const ApiEnv({required this.baseUrl});

  static const defaultBaseUrl = 'http://10.0.2.2:3000';
  static const _dartDefinedBaseUrl = String.fromEnvironment(
    'BRD_API_BASE_URL',
    defaultValue: defaultBaseUrl,
  );

  factory ApiEnv.fromDartDefine() {
    return const ApiEnv(baseUrl: _dartDefinedBaseUrl);
  }

  final String baseUrl;

  Uri get baseUri => Uri.parse(baseUrl);

  @override
  List<Object?> get props => [baseUrl];
}
