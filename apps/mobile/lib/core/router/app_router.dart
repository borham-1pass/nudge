import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

import '../../features/auth/presentation/screens/splash_screen.dart';
import '../../features/auth/presentation/screens/onboarding_screen.dart';
import '../../features/auth/presentation/screens/login_screen.dart';
import '../../features/auth/presentation/screens/otp_screen.dart';
import '../../features/dashboard/presentation/screens/dashboard_screen.dart';
import '../../features/bookings/presentation/screens/bookings_screen.dart';
import '../../features/bookings/presentation/screens/new_booking_screen.dart';
import '../../features/clients/presentation/screens/clients_screen.dart';
import '../../features/clients/presentation/screens/client_detail_screen.dart';
import '../../features/memberships/presentation/screens/memberships_screen.dart';
import '../../features/payments/presentation/screens/payments_screen.dart';
import '../../features/profile/presentation/screens/profile_screen.dart';
import '../../shared/widgets/main_shell.dart';

class AppRouter {
  static final _rootNavigatorKey   = GlobalKey<NavigatorState>();
  static final _shellNavigatorKey  = GlobalKey<NavigatorState>();

  static final router = GoRouter(
    navigatorKey:   _rootNavigatorKey,
    initialLocation: '/splash',
    debugLogDiagnostics: false,

    routes: [
      // Splash
      GoRoute(
        path:     '/splash',
        name:     'splash',
        builder:  (_, __) => const SplashScreen(),
      ),

      // Onboarding
      GoRoute(
        path:     '/onboarding',
        name:     'onboarding',
        builder:  (_, __) => const OnboardingScreen(),
      ),

      // Auth
      GoRoute(
        path:    '/login',
        name:    'login',
        builder: (_, __) => const LoginScreen(),
        routes: [
          GoRoute(
            path:    'otp',
            name:    'otp',
            builder: (ctx, state) => OtpScreen(
              phone: state.extra as String,
            ),
          ),
        ],
      ),

      // Main shell (bottom nav)
      ShellRoute(
        navigatorKey: _shellNavigatorKey,
        builder: (ctx, state, child) => MainShell(child: child),
        routes: [
          GoRoute(
            path:    '/dashboard',
            name:    'dashboard',
            builder: (_, __) => const DashboardScreen(),
          ),
          GoRoute(
            path:    '/bookings',
            name:    'bookings',
            builder: (_, __) => const BookingsScreen(),
            routes: [
              GoRoute(
                path:    'new',
                name:    'new-booking',
                builder: (_, __) => const NewBookingScreen(),
              ),
            ],
          ),
          GoRoute(
            path:    '/clients',
            name:    'clients',
            builder: (_, __) => const ClientsScreen(),
            routes: [
              GoRoute(
                path:    ':id',
                name:    'client-detail',
                builder: (ctx, state) => ClientDetailScreen(
                  clientId: state.pathParameters['id']!,
                ),
              ),
            ],
          ),
          GoRoute(
            path:    '/memberships',
            name:    'memberships',
            builder: (_, __) => const MembershipsScreen(),
          ),
          GoRoute(
            path:    '/payments',
            name:    'payments',
            builder: (_, __) => const PaymentsScreen(),
          ),
          GoRoute(
            path:    '/profile',
            name:    'profile',
            builder: (_, __) => const ProfileScreen(),
          ),
        ],
      ),
    ],

    // Redirect logic
    redirect: (context, state) {
      // TODO: check auth state via BLoC/storage
      // If not authenticated and not on auth routes → /login
      // If authenticated and on auth routes → /dashboard
      return null;
    },

    errorBuilder: (context, state) => Scaffold(
      backgroundColor: const Color(0xFF0B0D18),
      body: Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            const Text('404', style: TextStyle(fontSize: 72, fontWeight: FontWeight.w900, color: Color(0xFF6366F1))),
            const Text('الصفحة غير موجودة', style: TextStyle(color: Colors.white, fontSize: 18)),
            const SizedBox(height: 24),
            ElevatedButton(
              onPressed: () => context.go('/dashboard'),
              child: const Text('الرئيسية'),
            ),
          ],
        ),
      ),
    ),
  );
}
