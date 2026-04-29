import 'package:flutter/material.dart';

class SplashScreen extends StatelessWidget {
  const SplashScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFF0B0D18),
      appBar: AppBar(title: const Text('SplashScreen')),
      body: const Center(
        child: Text('TODO: SplashScreen',
          style: TextStyle(color: Colors.white70, fontSize: 18)),
      ),
    );
  }
}
