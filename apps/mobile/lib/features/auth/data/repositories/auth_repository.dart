import '../../../../core/network/api_client.dart';
import '../../../../core/storage/secure_storage.dart';
import '../models/auth_models.dart';

class AuthRepository {
  final ApiClient _api;
  final SecureStorage _storage;

  // Default tenant for the app — can be overridden per-tenant build
  static const String _defaultTenantId = 'demo';

  AuthRepository(this._api, this._storage);

  String get tenantId => _defaultTenantId;

  Future<void> sendOtp(String phone) async {
    await _api.sendOtp(phone: phone, tenantId: tenantId);
  }

  Future<AuthUser> verifyOtp(String phone, String code) async {
    final data = await _api.verifyOtp(
      phone: phone,
      code: code,
      tenantId: tenantId,
    );
    final token = data['token'] as String;
    final user  = AuthUser.fromJson(data['user'] as Map<String, dynamic>);

    await _storage.saveToken(token);
    await _storage.saveTenantId(user.tenantId);
    await _storage.savePhone(phone);

    return user;
  }

  Future<AuthUser?> getStoredUser() async {
    final token = await _storage.getToken();
    if (token == null) return null;
    try {
      final data = await _api.getMe(tenantId);
      return AuthUser.fromJson(data['user'] as Map<String, dynamic>);
    } catch (_) {
      await _storage.deleteToken();
      return null;
    }
  }

  Future<bool> hasValidToken() async {
    final token = await _storage.getToken();
    return token != null;
  }

  Future<void> logout() => _storage.clearAll();
}
