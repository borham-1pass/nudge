import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_bloc/flutter_bloc.dart';
import 'package:flutter_localizations/flutter_localizations.dart';

import 'core/theme/app_theme.dart';
import 'core/router/app_router.dart';
import 'core/storage/secure_storage.dart';
import 'core/network/api_client.dart';
import 'features/auth/data/repositories/auth_repository.dart';
import 'features/auth/bloc/auth_bloc.dart';

void main() async {
  WidgetsFlutterBinding.ensureInitialized();

  SystemChrome.setSystemUIOverlayStyle(const SystemUiOverlayStyle(
    statusBarColor:           Colors.transparent,
    statusBarIconBrightness:  Brightness.light,
    systemNavigationBarColor: Color(0xFF0B0D18),
  ));

  await SystemChrome.setPreferredOrientations([
    DeviceOrientation.portraitUp,
    DeviceOrientation.portraitDown,
  ]);

  // Manual DI wiring (no build_runner needed)
  final storage    = SecureStorage();
  final apiClient  = ApiClient(storage);
  final authRepo   = AuthRepository(apiClient, storage);

  runApp(NudgeApp(authRepo: authRepo));
}

class NudgeApp extends StatelessWidget {
  final AuthRepository authRepo;
  const NudgeApp({super.key, required this.authRepo});

  @override
  Widget build(BuildContext context) {
    return BlocProvider(
      create: (_) => AuthBloc(authRepo),
      child: Builder(
        builder: (context) => MaterialApp.router(
          title:           'Nudge',
          debugShowCheckedModeBanner: false,
          theme:      NudgeTheme.darkTheme,
          themeMode:  ThemeMode.dark,
          locale:              const Locale('ar', 'SA'),
          supportedLocales: const [
            Locale('ar', 'SA'),
            Locale('en', 'US'),
          ],
          localizationsDelegates: const [
            GlobalMaterialLocalizations.delegate,
            GlobalWidgetsLocalizations.delegate,
            GlobalCupertinoLocalizations.delegate,
          ],
          routerConfig: AppRouter.buildRouter(context),
        ),
      ),
    );
  }
}
