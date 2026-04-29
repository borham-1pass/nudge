import 'package:flutter/material.dart';

class MembershipsScreen extends StatelessWidget {
  const MembershipsScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFF0B0D18),
      appBar: AppBar(title: const Text('MembershipsScreen')),
      body: const Center(
        child: Text('TODO: MembershipsScreen',
          style: TextStyle(color: Colors.white70, fontSize: 18)),
      ),
    );
  }
}
