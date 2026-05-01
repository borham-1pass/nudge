class AuthUser {
  final String id;
  final String phone;
  final String tenantId;
  final String? name;
  final String? role;

  const AuthUser({
    required this.id,
    required this.phone,
    required this.tenantId,
    this.name,
    this.role,
  });

  factory AuthUser.fromJson(Map<String, dynamic> json) => AuthUser(
        id:       json['id'] as String,
        phone:    json['phone'] as String,
        tenantId: json['tenantId'] as String,
        name:     json['name'] as String?,
        role:     json['role'] as String?,
      );
}
