import 'package:equatable/equatable.dart';
import '../data/models/auth_models.dart';

abstract class AuthState extends Equatable {
  const AuthState();
  @override
  List<Object?> get props => [];
}

/// Still checking secure storage — router shows splash
class AuthInitial extends AuthState {
  const AuthInitial();
}

/// Sending OTP or verifying code
class AuthLoading extends AuthState {
  const AuthLoading();
}

/// OTP sent successfully — navigate to OTP screen
class AuthOtpSent extends AuthState {
  final String phone;
  const AuthOtpSent(this.phone);
  @override
  List<Object?> get props => [phone];
}

/// Fully authenticated
class AuthAuthenticated extends AuthState {
  final AuthUser user;
  const AuthAuthenticated(this.user);
  @override
  List<Object?> get props => [user];
}

/// Not authenticated — navigate to login
class AuthUnauthenticated extends AuthState {
  const AuthUnauthenticated();
}

class AuthError extends AuthState {
  final String message;
  const AuthError(this.message);
  @override
  List<Object?> get props => [message];
}
