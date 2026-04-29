import 'package:flutter/material.dart';

class ClientDetailScreen extends StatelessWidget {
  final String clientId;
  const ClientDetailScreen({super.key, required this.clientId});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFF0B0D18),
      appBar: AppBar(title: const Text('تفاصيل العميل')),
      body: Center(
        child: Text('Client: $clientId',
          style: const TextStyle(color: Colors.white70, fontSize: 18)),
      ),
    );
  }
}
