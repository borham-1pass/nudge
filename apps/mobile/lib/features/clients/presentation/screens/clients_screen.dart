import 'package:flutter/material.dart';

class ClientsScreen extends StatelessWidget {
  const ClientsScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFF0B0D18),
      appBar: AppBar(title: const Text('ClientsScreen')),
      body: const Center(
        child: Text('TODO: ClientsScreen',
          style: TextStyle(color: Colors.white70, fontSize: 18)),
      ),
    );
  }
}
