import 'dart:async';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_animate/flutter_animate.dart';
import 'package:flutter_bloc/flutter_bloc.dart';
import 'package:go_router/go_router.dart';
import '../../bloc/auth_bloc.dart';
import '../../bloc/auth_event.dart';
import '../../bloc/auth_state.dart';
import '../../../../core/theme/app_theme.dart';

class OtpScreen extends StatefulWidget {
  final String phone;
  const OtpScreen({super.key, required this.phone});

  @override
  State<OtpScreen> createState() => _OtpScreenState();
}

class _OtpScreenState extends State<OtpScreen> {
  static const int _otpLength  = 6;
  static const int _resendSecs = 60;

  final List<TextEditingController> _controllers =
      List.generate(_otpLength, (_) => TextEditingController());
  final List<FocusNode> _focusNodes =
      List.generate(_otpLength, (_) => FocusNode());

  late Timer _timer;
  int _secondsLeft = _resendSecs;
  bool _canResend  = false;

  @override
  void initState() {
    super.initState();
    _startTimer();
    // Auto-focus first box
    WidgetsBinding.instance.addPostFrameCallback((_) {
      _focusNodes[0].requestFocus();
    });
  }

  void _startTimer() {
    setState(() {
      _secondsLeft = _resendSecs;
      _canResend   = false;
    });
    _timer = Timer.periodic(const Duration(seconds: 1), (t) {
      if (_secondsLeft <= 1) {
        t.cancel();
        setState(() => _canResend = true);
      } else {
        setState(() => _secondsLeft--);
      }
    });
  }

  @override
  void dispose() {
    _timer.cancel();
    for (final c in _controllers) c.dispose();
    for (final f in _focusNodes) f.dispose();
    super.dispose();
  }

  String get _currentCode =>
      _controllers.map((c) => c.text).join();

  bool get _isFilled => _currentCode.length == _otpLength;

  void _onDigitEntered(int index, String value) {
    if (value.isEmpty) {
      // Backspace — move focus back
      if (index > 0) _focusNodes[index - 1].requestFocus();
      return;
    }
    if (index < _otpLength - 1) {
      _focusNodes[index + 1].requestFocus();
    } else {
      // Last digit — unfocus and auto-submit
      _focusNodes[index].unfocus();
      if (_isFilled) _submit();
    }
  }

  void _submit() {
    if (!_isFilled) return;
    context.read<AuthBloc>().add(AuthVerifyOtpRequested(
          phone: widget.phone,
          code: _currentCode,
        ));
  }

  void _resend() {
    if (!_canResend) return;
    // Clear all boxes
    for (final c in _controllers) c.clear();
    _focusNodes[0].requestFocus();
    _startTimer();
    context.read<AuthBloc>().add(AuthSendOtpRequested(widget.phone));
  }

  String _formatPhone(String phone) {
    // Display as +966 5XX XXX XXX
    final digits = phone.replaceAll('+', '');
    if (digits.length >= 12) {
      return '+${digits.substring(0, 3)} ${digits.substring(3, 6)} ${digits.substring(6, 9)} ${digits.substring(9)}';
    }
    return phone;
  }

  @override
  Widget build(BuildContext context) {
    return BlocConsumer<AuthBloc, AuthState>(
      listener: (context, state) {
        if (state is AuthAuthenticated) {
          context.go('/dashboard');
        } else if (state is AuthError) {
          // Clear input on error
          for (final c in _controllers) c.clear();
          _focusNodes[0].requestFocus();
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
          appBar: AppBar(
            backgroundColor: NudgeColors.darkBg,
            leading: IconButton(
              icon: const Icon(Icons.arrow_back_ios_new_rounded, size: 20),
              onPressed: () => context.pop(),
            ),
            title: const Text('التحقق من الجوال',
                textDirection: TextDirection.rtl),
          ),
          body: SafeArea(
            child: Padding(
              padding: const EdgeInsets.symmetric(horizontal: 24),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.stretch,
                children: [
                  const SizedBox(height: 32),
                  _buildHeader(),
                  const SizedBox(height: 48),
                  _buildOtpBoxes(isLoading),
                  const SizedBox(height: 40),
                  _buildSubmitButton(isLoading),
                  const SizedBox(height: 24),
                  _buildResendRow(),
                ],
              ),
            ),
          ),
        );
      },
    );
  }

  Widget _buildHeader() {
    return Column(
      children: [
        // Shield icon
        Container(
          width: 72,
          height: 72,
          decoration: BoxDecoration(
            color: NudgeColors.primary500.withOpacity(0.12),
            borderRadius: BorderRadius.circular(NudgeRadius.xl),
            border: Border.all(color: NudgeColors.primary500.withOpacity(0.3)),
          ),
          child: const Icon(Icons.shield_outlined,
              color: NudgeColors.primary400, size: 36),
        )
            .animate()
            .scale(begin: const Offset(0.7, 0.7), duration: 500.ms, curve: Curves.elasticOut),
        const SizedBox(height: 20),
        Text(
          'أدخل رمز التحقق',
          style: Theme.of(context).textTheme.headlineMedium,
          textDirection: TextDirection.rtl,
        ).animate().fadeIn(delay: 100.ms, duration: 400.ms),
        const SizedBox(height: 8),
        RichText(
          textAlign: TextAlign.center,
          textDirection: TextDirection.rtl,
          text: TextSpan(
            style: Theme.of(context).textTheme.bodyMedium?.copyWith(
                  color: NudgeColors.neutral400,
                ),
            children: [
              const TextSpan(text: 'أرسلنا رمزاً مكوناً من 6 أرقام إلى\n'),
              TextSpan(
                text: _formatPhone(widget.phone),
                style: const TextStyle(
                  color: Colors.white,
                  fontWeight: FontWeight.w600,
                  letterSpacing: 1,
                ),
              ),
            ],
          ),
        ).animate().fadeIn(delay: 200.ms, duration: 400.ms),
      ],
    );
  }

  Widget _buildOtpBoxes(bool isLoading) {
    return Row(
      mainAxisAlignment: MainAxisAlignment.spaceBetween,
      children: List.generate(_otpLength, (i) {
        return _OtpBox(
          controller: _controllers[i],
          focusNode: _focusNodes[i],
          enabled: !isLoading,
          onChanged: (v) => _onDigitEntered(i, v),
        ).animate().fadeIn(
              delay: Duration(milliseconds: 300 + i * 60),
              duration: 300.ms,
            ).slideY(begin: 0.3, end: 0, curve: Curves.easeOut);
      }),
    );
  }

  Widget _buildSubmitButton(bool isLoading) {
    return SizedBox(
      height: 54,
      child: ElevatedButton(
        onPressed: (!isLoading && _isFilled) ? _submit : null,
        style: ElevatedButton.styleFrom(
          backgroundColor: NudgeColors.primary600,
          disabledBackgroundColor: NudgeColors.darkSurface3,
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(NudgeRadius.lg),
          ),
        ),
        child: isLoading
            ? const SizedBox(
                width: 22,
                height: 22,
                child: CircularProgressIndicator(
                    strokeWidth: 2.5, color: Colors.white),
              )
            : const Text(
                'تحقق',
                style: TextStyle(
                  fontSize: 16,
                  fontWeight: FontWeight.w700,
                  fontFamily: 'IBMPlexSansArabic',
                ),
              ),
      ),
    );
  }

  Widget _buildResendRow() {
    return Row(
      mainAxisAlignment: MainAxisAlignment.center,
      children: [
        Text(
          'لم تستلم الرمز؟ ',
          style: Theme.of(context).textTheme.bodyMedium?.copyWith(
                color: NudgeColors.neutral400,
              ),
        ),
        if (_canResend)
          GestureDetector(
            onTap: _resend,
            child: const Text(
              'إعادة الإرسال',
              style: TextStyle(
                color: NudgeColors.primary400,
                fontWeight: FontWeight.w600,
                fontSize: 14,
                fontFamily: 'IBMPlexSansArabic',
              ),
            ),
          )
        else
          Text(
            '${_secondsLeft}s',
            style: const TextStyle(
              color: NudgeColors.neutral500,
              fontWeight: FontWeight.w500,
              fontSize: 14,
            ),
          ),
      ],
    );
  }
}

class _OtpBox extends StatelessWidget {
  final TextEditingController controller;
  final FocusNode focusNode;
  final bool enabled;
  final ValueChanged<String> onChanged;

  const _OtpBox({
    required this.controller,
    required this.focusNode,
    required this.enabled,
    required this.onChanged,
  });

  @override
  Widget build(BuildContext context) {
    return SizedBox(
      width: 48,
      height: 58,
      child: TextFormField(
        controller: controller,
        focusNode: focusNode,
        enabled: enabled,
        keyboardType: TextInputType.number,
        textAlign: TextAlign.center,
        maxLength: 1,
        inputFormatters: [FilteringTextInputFormatter.digitsOnly],
        style: const TextStyle(
          fontSize: 24,
          fontWeight: FontWeight.w700,
          color: Colors.white,
        ),
        decoration: InputDecoration(
          counterText: '',
          filled: true,
          fillColor: NudgeColors.darkSurface2,
          contentPadding: EdgeInsets.zero,
          border: OutlineInputBorder(
            borderRadius: BorderRadius.circular(NudgeRadius.md),
            borderSide: const BorderSide(color: NudgeColors.darkBorder),
          ),
          enabledBorder: OutlineInputBorder(
            borderRadius: BorderRadius.circular(NudgeRadius.md),
            borderSide: const BorderSide(color: NudgeColors.darkBorder),
          ),
          focusedBorder: OutlineInputBorder(
            borderRadius: BorderRadius.circular(NudgeRadius.md),
            borderSide: const BorderSide(color: NudgeColors.primary500, width: 2),
          ),
          disabledBorder: OutlineInputBorder(
            borderRadius: BorderRadius.circular(NudgeRadius.md),
            borderSide: const BorderSide(color: NudgeColors.darkBorder),
          ),
        ),
        onChanged: onChanged,
      ),
    );
  }
}
