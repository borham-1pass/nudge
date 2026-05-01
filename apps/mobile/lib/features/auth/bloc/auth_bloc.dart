import 'package:flutter_bloc/flutter_bloc.dart';
import 'package:dio/dio.dart';
import '../data/repositories/auth_repository.dart';
import 'auth_event.dart';
import 'auth_state.dart';

class AuthBloc extends Bloc<AuthEvent, AuthState> {
  final AuthRepository _repo;

  AuthBloc(this._repo) : super(const AuthInitial()) {
    on<AuthCheckRequested>(_onCheck);
    on<AuthSendOtpRequested>(_onSendOtp);
    on<AuthVerifyOtpRequested>(_onVerifyOtp);
    on<AuthLogoutRequested>(_onLogout);
  }

  Future<void> _onCheck(AuthCheckRequested event, Emitter<AuthState> emit) async {
    final user = await _repo.getStoredUser();
    if (user != null) {
      emit(AuthAuthenticated(user));
    } else {
      emit(const AuthUnauthenticated());
    }
  }

  Future<void> _onSendOtp(AuthSendOtpRequested event, Emitter<AuthState> emit) async {
    emit(const AuthLoading());
    try {
      await _repo.sendOtp(event.phone);
      emit(AuthOtpSent(event.phone));
    } on DioException catch (e) {
      final msg = _extractError(e) ?? 'فشل إرسال رمز التحقق، حاول مجدداً';
      emit(AuthError(msg));
    } catch (_) {
      emit(const AuthError('حدث خطأ، يرجى المحاولة مجدداً'));
    }
  }

  Future<void> _onVerifyOtp(AuthVerifyOtpRequested event, Emitter<AuthState> emit) async {
    emit(const AuthLoading());
    try {
      final user = await _repo.verifyOtp(event.phone, event.code);
      emit(AuthAuthenticated(user));
    } on DioException catch (e) {
      final msg = _extractError(e) ?? 'رمز التحقق غير صحيح';
      emit(AuthError(msg));
    } catch (_) {
      emit(const AuthError('حدث خطأ، يرجى المحاولة مجدداً'));
    }
  }

  Future<void> _onLogout(AuthLogoutRequested event, Emitter<AuthState> emit) async {
    await _repo.logout();
    emit(const AuthUnauthenticated());
  }

  String? _extractError(DioException e) {
    try {
      final data = e.response?.data;
      if (data is Map) return data['error'] as String?;
    } catch (_) {}
    return null;
  }
}
