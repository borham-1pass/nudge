import 'package:flutter/material.dart';

class ProfileScreen extends StatelessWidget {
  const ProfileScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFF0B0D18),
      appBar: AppBar(title: const Text('ProfileScreen')),
      body: const Center(
        child: Text('TODO: ProfileScreen',
          style: TextStyle(color: Colors.white70, fontSize: 18)),
      ),
    );
  }
}
