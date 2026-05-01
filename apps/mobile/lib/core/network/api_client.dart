import 'package:dio/dio.dart';
import 'package:flutter/foundation.dart';
import '../storage/secure_storage.dart';

class ApiClient {
  static const String _baseUrl = 'http://localhost:3000/api/v1';

  final Dio _dio;
  final SecureStorage _storage;

  ApiClient(this._storage) : _dio = Dio() {
    _dio.options = BaseOptions(
      baseUrl: _baseUrl,
      connectTimeout: const Duration(seconds: 15),
      receiveTimeout: const Duration(seconds: 15),
      headers: {'Content-Type': 'application/json'},
    );
    _dio.interceptors.add(_AuthInterceptor(_storage));
    if (kDebugMode) {
      _dio.interceptors.add(LogInterceptor(requestBody: true, responseBody: true));
    }
  }

  Future<Map<String, dynamic>> sendOtp({
    required String phone,
    required String tenantId,
  }) async {
    final res = await _dio.post('/auth/otp/send', data: {'phone': phone},
        options: Options(headers: {'x-tenant-id': tenantId}));
    return res.data as Map<String, dynamic>;
  }

  Future<Map<String, dynamic>> verifyOtp({
    required String phone,
    required String code,
    required String tenantId,
  }) async {
    final res = await _dio.post('/auth/otp/verify',
        data: {'phone': phone, 'code': code},
        options: Options(headers: {'x-tenant-id': tenantId}));
    return res.data as Map<String, dynamic>;
  }

  Future<Map<String, dynamic>> getMe(String tenantId) async {
    final res = await _dio.get('/auth/me',
        options: Options(headers: {'x-tenant-id': tenantId}));
    return res.data as Map<String, dynamic>;
  }
}

class _AuthInterceptor extends Interceptor {
  final SecureStorage _storage;
  _AuthInterceptor(this._storage);

  @override
  void onRequest(RequestOptions options, RequestInterceptorHandler handler) async {
    final token = await _storage.getToken();
    if (token != null) {
      options.headers['Authorization'] = 'Bearer $token';
    }
    handler.next(options);
  }
}
