import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

import '../../core/theme/app_theme.dart';

class MainShell extends StatelessWidget {
  final Widget child;
  const MainShell({super.key, required this.child});

  int _indexFromLocation(BuildContext context) {
    final location = GoRouterState.of(context).matchedLocation;
    if (location.startsWith('/dashboard'))   return 0;
    if (location.startsWith('/bookings'))    return 1;
    if (location.startsWith('/clients'))     return 2;
    if (location.startsWith('/memberships')) return 3;
    if (location.startsWith('/profile'))     return 4;
    return 0;
  }

  void _onTabTapped(BuildContext context, int index) {
    switch (index) {
      case 0: context.go('/dashboard');    break;
      case 1: context.go('/bookings');     break;
      case 2: context.go('/clients');      break;
      case 3: context.go('/memberships');  break;
      case 4: context.go('/profile');      break;
    }
  }

  @override
  Widget build(BuildContext context) {
    final currentIndex = _indexFromLocation(context);

    return Scaffold(
      backgroundColor: NudgeColors.darkBg,
      body:            child,
      bottomNavigationBar: Container(
        decoration: const BoxDecoration(
          color:  NudgeColors.darkSurface1,
          border: Border(top: BorderSide(color: NudgeColors.darkBorder)),
        ),
        child: NavigationBar(
          selectedIndex:    currentIndex,
          onDestinationSelected: (i) => _onTabTapped(context, i),
          backgroundColor: Colors.transparent,
          elevation:        0,
          destinations: const [
            NavigationDestination(icon: Icon(Icons.dashboard_outlined),   selectedIcon: Icon(Icons.dashboard_rounded),    label: 'الرئيسية'),
            NavigationDestination(icon: Icon(Icons.calendar_today_outlined), selectedIcon: Icon(Icons.calendar_today_rounded), label: 'الحجوزات'),
            NavigationDestination(icon: Icon(Icons.people_outline),       selectedIcon: Icon(Icons.people_rounded),       label: 'العملاء'),
            NavigationDestination(icon: Icon(Icons.card_membership_outlined), selectedIcon: Icon(Icons.card_membership_rounded), label: 'الاشتراكات'),
            NavigationDestination(icon: Icon(Icons.person_outline),       selectedIcon: Icon(Icons.person_rounded),       label: 'حسابي'),
          ],
        ),
      ),
    );
  }
}
