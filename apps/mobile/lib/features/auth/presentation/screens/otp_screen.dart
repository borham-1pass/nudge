import 'package:flutter/material.dart';

class OtpScreen extends StatelessWidget {
  final String phone;
  const OtpScreen({super.key, required this.phone});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFF0B0D18),
      appBar: AppBar(title: const Text('التحقق')),
      body: Center(
        child: Text('OTP → $phone',
          style: const TextStyle(color: Colors.white70, fontSize: 18)),
      ),
    );
  }
}
