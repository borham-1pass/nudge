import 'package:flutter_secure_storage/flutter_secure_storage.dart';

class SecureStorage {
  static const _keyToken     = 'nudge_jwt';
  static const _keyTenantId  = 'nudge_tenant_id';
  static const _keyPhone     = 'nudge_phone';

  final FlutterSecureStorage _storage;

  SecureStorage()
      : _storage = const FlutterSecureStorage(
          aOptions: AndroidOptions(encryptedSharedPreferences: true),
        );

  Future<void> saveToken(String token) =>
      _storage.write(key: _keyToken, value: token);

  Future<String?> getToken() => _storage.read(key: _keyToken);

  Future<void> deleteToken() => _storage.delete(key: _keyToken);

  Future<void> saveTenantId(String id) =>
      _storage.write(key: _keyTenantId, value: id);

  Future<String?> getTenantId() => _storage.read(key: _keyTenantId);

  Future<void> savePhone(String phone) =>
      _storage.write(key: _keyPhone, value: phone);

  Future<String?> getPhone() => _storage.read(key: _keyPhone);

  Future<void> clearAll() => _storage.deleteAll();
}
