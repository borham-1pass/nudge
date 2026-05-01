import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_animate/flutter_animate.dart';
import 'package:flutter_bloc/flutter_bloc.dart';
import 'package:go_router/go_router.dart';
import '../../bloc/auth_bloc.dart';
import '../../bloc/auth_event.dart';
import '../../bloc/auth_state.dart';
import '../../../../core/theme/app_theme.dart';

class LoginScreen extends StatefulWidget {
  const LoginScreen({super.key});

  @override
  State<LoginScreen> createState() => _LoginScreenState();
}

class _LoginScreenState extends State<LoginScreen> {
  final _phoneController = TextEditingController();
  final _formKey = GlobalKey<FormState>();
  bool _submitted = false;

  @override
  void dispose() {
    _phoneController.dispose();
    super.dispose();
  }

  void _submit() {
    setState(() => _submitted = true);
    if (!_formKey.currentState!.validate()) return;

    final rawPhone = _phoneController.text.trim().replaceAll(RegExp(r'\D'), '');
    // Always send with +966 prefix
    final e164 = rawPhone.startsWith('966') ? '+$rawPhone' : '+966$rawPhone';
    context.read<AuthBloc>().add(AuthSendOtpRequested(e164));
  }

  @override
  Widget build(BuildContext context) {
    return BlocConsumer<AuthBloc, AuthState>(
      listener: (context, state) {
        if (state is AuthOtpSent) {
          context.push('/login/otp', extra: state.phone);
        } else if (state is AuthAuthenticated) {
          context.go('/dashboard');
        } else if (state is AuthError) {
          ScaffoldMessenger.of(context).showSnackBar(
            SnackBar(
              content: Text(state.message,
                  textDirection: TextDirection.rtl,
                  style: const TextStyle(fontFamily: 'IBMPlexSansArabic')),
              backgroundColor: NudgeColors.error,
              behavior: SnackBarBehavior.floating,
            ),
          );
        }
      },
      builder: (context, state) {
        final isLoading = state is AuthLoading;
        return Scaffold(
          backgroundColor: NudgeColors.darkBg,
          body: SafeArea(
            child: CustomScrollView(
              slivers: [
                SliverFillRemaining(
                  hasScrollBody: false,
                  child: Padding(
                    padding: const EdgeInsets.symmetric(horizontal: 24),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.stretch,
                      children: [
                        const SizedBox(height: 48),
                        _buildHeader(),
                        const SizedBox(height: 48),
                        _buildForm(isLoading),
                        const SizedBox(height: 24),
                        _buildSubmitButton(isLoading),
                        const Spacer(),
                        _buildFooter(),
                        const SizedBox(height: 24),
                      ],
                    ),
                  ),
                ),
              ],
            ),
          ),
        );
      },
    );
  }

  Widget _buildHeader() {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        // Logo mark
        Container(
          width: 56,
          height: 56,
          decoration: BoxDecoration(
            gradient: const LinearGradient(
              colors: NudgeColors.gradientBrand,
              begin: Alignment.topLeft,
              end: Alignment.bottomRight,
            ),
            borderRadius: BorderRadius.circular(NudgeRadius.lg),
            boxShadow: [
              BoxShadow(
                color: NudgeColors.primary600.withOpacity(0.4),
                blurRadius: 20,
                offset: const Offset(0, 6),
              ),
            ],
          ),
          child: const Center(
            child: Text('N',
                style: TextStyle(
                    color: Colors.white,
                    fontSize: 30,
                    fontWeight: FontWeight.w800)),
          ),
        ).animate().scale(begin: const Offset(0.7, 0.7), duration: 500.ms, curve: Curves.elasticOut),
        const SizedBox(height: 24),
        Text(
          'مرحباً بك 👋',
          style: Theme.of(context).textTheme.displaySmall,
          textDirection: TextDirection.rtl,
        ).animate().fadeIn(delay: 100.ms, duration: 400.ms).slideY(begin: 0.2, end: 0),
        const SizedBox(height: 8),
        Text(
          'أدخل رقم جوالك للمتابعة',
          style: Theme.of(context).textTheme.bodyLarge?.copyWith(
                color: NudgeColors.neutral400,
              ),
          textDirection: TextDirection.rtl,
        ).animate().fadeIn(delay: 200.ms, duration: 400.ms),
      ],
    );
  }

  Widget _buildForm(bool isLoading) {
    return Form(
      key: _formKey,
      autovalidateMode: _submitted
          ? AutovalidateMode.onUserInteraction
          : AutovalidateMode.disabled,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            'رقم الجوال',
            style: Theme.of(context).textTheme.labelLarge?.copyWith(
                  color: NudgeColors.neutral200,
                ),
            textDirection: TextDirection.rtl,
          ),
          const SizedBox(height: 8),
          _PhoneField(
            controller: _phoneController,
            enabled: !isLoading,
          ),
        ],
      ),
    ).animate().fadeIn(delay: 300.ms, duration: 400.ms).slideY(begin: 0.1, end: 0);
  }

  Widget _buildSubmitButton(bool isLoading) {
    return SizedBox(
      height: 54,
      child: ElevatedButton(
        onPressed: isLoading ? null : _submit,
        style: ElevatedButton.styleFrom(
          backgroundColor: NudgeColors.primary600,
          disabledBackgroundColor: NudgeColors.primary900,
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(NudgeRadius.lg),
          ),
        ),
        child: isLoading
            ? const SizedBox(
                width: 22,
                height: 22,
                child: CircularProgressIndicator(
                  strokeWidth: 2.5,
                  color: Colors.white,
                ),
              )
            : const Text(
                'إرسال رمز التحقق',
                style: TextStyle(
                  fontSize: 16,
                  fontWeight: FontWeight.w700,
                  fontFamily: 'IBMPlexSansArabic',
                ),
              ),
      ),
    ).animate().fadeIn(delay: 400.ms, duration: 400.ms);
  }

  Widget _buildFooter() {
    return Center(
      child: Text(
        'بالمتابعة، أنت توافق على شروط الاستخدام وسياسة الخصوصية',
        style: Theme.of(context).textTheme.bodySmall,
        textAlign: TextAlign.center,
        textDirection: TextDirection.rtl,
      ),
    );
  }
}

class _PhoneField extends StatelessWidget {
  final TextEditingController controller;
  final bool enabled;

  const _PhoneField({required this.controller, required this.enabled});

  @override
  Widget build(BuildContext context) {
    return TextFormField(
      controller: controller,
      enabled: enabled,
      keyboardType: TextInputType.phone,
      textDirection: TextDirection.ltr,
      inputFormatters: [
        FilteringTextInputFormatter.digitsOnly,
        LengthLimitingTextInputFormatter(9), // Saudi: 9 digits after country code
      ],
      style: const TextStyle(
        fontSize: 20,
        fontWeight: FontWeight.w600,
        color: Colors.white,
        letterSpacing: 2,
      ),
      decoration: InputDecoration(
        hintText: '5XX XXX XXX',
        hintStyle: const TextStyle(
          color: NudgeColors.neutral600,
          fontSize: 20,
          letterSpacing: 2,
          fontWeight: FontWeight.w400,
        ),
        prefixIcon: _CountryCodePrefix(),
        filled: true,
        fillColor: NudgeColors.darkSurface2,
        border: OutlineInputBorder(
          borderRadius: BorderRadius.circular(NudgeRadius.lg),
          borderSide: const BorderSide(color: NudgeColors.darkBorder),
        ),
        enabledBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(NudgeRadius.lg),
          borderSide: const BorderSide(color: NudgeColors.darkBorder),
        ),
        focusedBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(NudgeRadius.lg),
          borderSide: const BorderSide(color: NudgeColors.primary500, width: 2),
        ),
        errorBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(NudgeRadius.lg),
          borderSide: const BorderSide(color: NudgeColors.error),
        ),
        focusedErrorBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(NudgeRadius.lg),
          borderSide: const BorderSide(color: NudgeColors.error, width: 2),
        ),
        contentPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 16),
      ),
      validator: (v) {
        if (v == null || v.trim().isEmpty) return 'أدخل رقم الجوال';
        final digits = v.trim().replaceAll(RegExp(r'\D'), '');
        if (digits.length < 9) return 'رقم الجوال غير صحيح';
        if (!digits.startsWith('5')) return 'يجب أن يبدأ الرقم بـ 5';
        return null;
      },
    );
  }
}

class _CountryCodePrefix extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Container(
      margin: const EdgeInsets.symmetric(vertical: 8, horizontal: 4),
      padding: const EdgeInsets.symmetric(horizontal: 12),
      decoration: BoxDecoration(
        color: NudgeColors.darkSurface3,
        borderRadius: BorderRadius.circular(NudgeRadius.md),
      ),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: const [
          Text('🇸🇦', style: TextStyle(fontSize: 18)),
          SizedBox(width: 6),
          Text(
            '+966',
            style: TextStyle(
              color: NudgeColors.neutral200,
              fontSize: 15,
              fontWeight: FontWeight.w600,
              letterSpacing: 0.5,
            ),
          ),
        ],
      ),
    );
  }
}
