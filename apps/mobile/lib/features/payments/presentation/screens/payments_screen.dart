import 'package:flutter/material.dart';

class PaymentsScreen extends StatelessWidget {
  const PaymentsScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFF0B0D18),
      appBar: AppBar(title: const Text('PaymentsScreen')),
      body: const Center(
        child: Text('TODO: PaymentsScreen',
          style: TextStyle(color: Colors.white70, fontSize: 18)),
      ),
    );
  }
}
