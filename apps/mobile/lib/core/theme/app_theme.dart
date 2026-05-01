import 'package:flutter/material.dart';
import 'package:flutter/services.dart';

// ─────────────────────────────────────────────────────────────
// NUDGE BRAND TOKENS
// ─────────────────────────────────────────────────────────────

class NudgeColors {
  // Primary — Deep Indigo
  static const primary50  = Color(0xFFEEF2FF);
  static const primary100 = Color(0xFFE0E7FF);
  static const primary400 = Color(0xFF818CF8);
  static const primary500 = Color(0xFF6366F1);
  static const primary600 = Color(0xFF4F46E5);
  static const primary700 = Color(0xFF4338CA);
  static const primary900 = Color(0xFF312E81);
  static const primary950 = Color(0xFF1E1B4B);

  // Accent — Electric Lime
  static const accent300  = Color(0xFFBEF264);
  static const accent400  = Color(0xFFA3E635);
  static const accent500  = Color(0xFF84CC16);

  // Dark surfaces
  static const darkBg       = Color(0xFF0B0D18);
  static const darkSurface1 = Color(0xFF141828);
  static const darkSurface2 = Color(0xFF1C2035);
  static const darkSurface3 = Color(0xFF252A42);
  static const darkBorder   = Color(0xFF2E3450);

  // Neutral
  static const neutral50  = Color(0xFFF8F9FC);
  static const neutral100 = Color(0xFFF1F3F9);
  static const neutral200 = Color(0xFFE2E6F0);
  static const neutral300 = Color(0xFFBFC5D4);
  static const neutral400 = Color(0xFF9AA1B4);
  static const neutral500 = Color(0xFF6B7385);
  static const neutral600 = Color(0xFF4A5168);
  static const neutral700 = Color(0xFF353A4F);

  // Semantic
  static const success = Color(0xFF10B981);
  static const warning = Color(0xFFF59E0B);
  static const error   = Color(0xFFEF4444);
  static const info    = Color(0xFF3B82F6);

  // Gradients
  static const List<Color> gradientBrand  = [primary600, Color(0xFF7C3AED)];
  static const List<Color> gradientAccent = [accent400, accent500];
  static const List<Color> gradientHero   = [primary950, primary900, darkSurface2];
}

class NudgeSpacing {
  static const xs   = 4.0;
  static const sm   = 8.0;
  static const md   = 16.0;
  static const lg   = 24.0;
  static const xl   = 32.0;
  static const xxl  = 48.0;
  static const xxxl = 64.0;
}

class NudgeRadius {
  static const sm   = 8.0;
  static const md   = 12.0;
  static const lg   = 16.0;
  static const xl   = 20.0;
  static const xxl  = 28.0;
  static const full = 999.0;
}

// ─────────────────────────────────────────────────────────────
// THEME
// ─────────────────────────────────────────────────────────────

class NudgeTheme {
  static ThemeData get darkTheme {
    return ThemeData(
      useMaterial3: true,
      brightness: Brightness.dark,
      fontFamily: 'IBMPlexSansArabic',

      // Color scheme
      colorScheme: const ColorScheme.dark(
        primary:         NudgeColors.primary500,
        primaryContainer:NudgeColors.primary900,
        secondary:       NudgeColors.accent400,
        secondaryContainer: Color(0xFF2A3010),
        surface:         NudgeColors.darkSurface1,
        background:      NudgeColors.darkBg,
        error:           NudgeColors.error,
        onPrimary:       Colors.white,
        onSecondary:     NudgeColors.darkBg,
        onSurface:       NudgeColors.neutral50,
        onBackground:    NudgeColors.neutral50,
      ),

      scaffoldBackgroundColor: NudgeColors.darkBg,

      // AppBar
      appBarTheme: const AppBarTheme(
        backgroundColor:  NudgeColors.darkBg,
        foregroundColor:  Colors.white,
        elevation:        0,
        scrolledUnderElevation: 0,
        systemOverlayStyle: SystemUiOverlayStyle(
          statusBarColor:           Colors.transparent,
          statusBarIconBrightness:  Brightness.light,
        ),
        titleTextStyle: TextStyle(
          fontFamily: 'IBMPlexSansArabic',
          fontSize:   18,
          fontWeight: FontWeight.w700,
          color:      Colors.white,
        ),
      ),

      // Cards
      cardTheme: CardTheme(
        color:         NudgeColors.darkSurface1,
        elevation:     0,
        shape:         RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(NudgeRadius.xl),
          side:         const BorderSide(color: NudgeColors.darkBorder, width: 1),
        ),
        margin:        EdgeInsets.zero,
      ),

      // BottomNav
      bottomNavigationBarTheme: const BottomNavigationBarThemeData(
        backgroundColor:      NudgeColors.darkSurface1,
        selectedItemColor:    NudgeColors.primary400,
        unselectedItemColor:  NudgeColors.neutral500,
        elevation:            0,
        type:                 BottomNavigationBarType.fixed,
      ),

      // NavigationBar (Material 3)
      navigationBarTheme: NavigationBarThemeData(
        backgroundColor:    NudgeColors.darkSurface1,
        indicatorColor:     NudgeColors.primary500.withOpacity(0.15),
        iconTheme:          MaterialStateProperty.resolveWith((states) {
          if (states.contains(MaterialState.selected)) {
            return const IconThemeData(color: NudgeColors.primary400, size: 24);
          }
          return const IconThemeData(color: NudgeColors.neutral500, size: 22);
        }),
        labelTextStyle:     MaterialStateProperty.resolveWith((states) {
          if (states.contains(MaterialState.selected)) {
            return const TextStyle(color: NudgeColors.primary400, fontSize: 11, fontWeight: FontWeight.w600);
          }
          return const TextStyle(color: NudgeColors.neutral500, fontSize: 11);
        }),
        elevation:          0,
        surfaceTintColor:   Colors.transparent,
        shadowColor:        Colors.transparent,
        overlayColor:       MaterialStateProperty.all(Colors.transparent),
      ),

      // Input
      inputDecorationTheme: InputDecorationTheme(
        filled:           true,
        fillColor:        NudgeColors.darkSurface2,
        contentPadding:   const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
        border:           OutlineInputBorder(
          borderRadius: BorderRadius.circular(NudgeRadius.lg),
          borderSide:   const BorderSide(color: NudgeColors.darkBorder),
        ),
        enabledBorder:    OutlineInputBorder(
          borderRadius: BorderRadius.circular(NudgeRadius.lg),
          borderSide:   const BorderSide(color: NudgeColors.darkBorder),
        ),
        focusedBorder:    OutlineInputBorder(
          borderRadius: BorderRadius.circular(NudgeRadius.lg),
          borderSide:   const BorderSide(color: NudgeColors.primary500, width: 2),
        ),
        errorBorder:      OutlineInputBorder(
          borderRadius: BorderRadius.circular(NudgeRadius.lg),
          borderSide:   const BorderSide(color: NudgeColors.error),
        ),
        hintStyle:        const TextStyle(color: NudgeColors.neutral500, fontSize: 14),
        labelStyle:       const TextStyle(color: NudgeColors.neutral400, fontSize: 14),
      ),

      // ElevatedButton
      elevatedButtonTheme: ElevatedButtonThemeData(
        style: ElevatedButton.styleFrom(
          backgroundColor:  NudgeColors.primary600,
          foregroundColor:  Colors.white,
          elevation:        0,
          shape:            RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(NudgeRadius.lg),
          ),
          padding:          const EdgeInsets.symmetric(horizontal: 24, vertical: 14),
          textStyle:        const TextStyle(
            fontSize:     15,
            fontWeight:   FontWeight.w700,
            fontFamily:   'IBMPlexSansArabic',
          ),
        ),
      ),

      // OutlinedButton
      outlinedButtonTheme: OutlinedButtonThemeData(
        style: OutlinedButton.styleFrom(
          foregroundColor: NudgeColors.primary400,
          side:            const BorderSide(color: NudgeColors.darkBorder),
          shape:           RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(NudgeRadius.lg),
          ),
          padding:         const EdgeInsets.symmetric(horizontal: 24, vertical: 14),
          textStyle:       const TextStyle(
            fontSize:    15,
            fontWeight:  FontWeight.w600,
            fontFamily:  'IBMPlexSansArabic',
          ),
        ),
      ),

      // Divider
      dividerTheme: const DividerThemeData(
        color:      NudgeColors.darkBorder,
        thickness:  1,
        space:      1,
      ),

      // Chip
      chipTheme: ChipThemeData(
        backgroundColor:      NudgeColors.darkSurface2,
        selectedColor:        NudgeColors.primary500.withOpacity(0.2),
        side:                 const BorderSide(color: NudgeColors.darkBorder),
        shape:                RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(NudgeRadius.full),
        ),
        labelStyle:           const TextStyle(color: NudgeColors.neutral200, fontSize: 12),
        padding:              const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
      ),

      // Text
      textTheme: const TextTheme(
        displayLarge:  TextStyle(fontSize: 48, fontWeight: FontWeight.w800, color: Colors.white, height: 1.1),
        displayMedium: TextStyle(fontSize: 36, fontWeight: FontWeight.w800, color: Colors.white, height: 1.1),
        displaySmall:  TextStyle(fontSize: 28, fontWeight: FontWeight.w700, color: Colors.white, height: 1.2),
        headlineLarge: TextStyle(fontSize: 24, fontWeight: FontWeight.w700, color: Colors.white, height: 1.3),
        headlineMedium:TextStyle(fontSize: 20, fontWeight: FontWeight.w700, color: Colors.white, height: 1.3),
        headlineSmall: TextStyle(fontSize: 18, fontWeight: FontWeight.w600, color: Colors.white, height: 1.4),
        titleLarge:    TextStyle(fontSize: 16, fontWeight: FontWeight.w600, color: Colors.white),
        titleMedium:   TextStyle(fontSize: 14, fontWeight: FontWeight.w600, color: Colors.white),
        titleSmall:    TextStyle(fontSize: 12, fontWeight: FontWeight.w600, color: NudgeColors.neutral200),
        bodyLarge:     TextStyle(fontSize: 16, fontWeight: FontWeight.w400, color: NudgeColors.neutral100, height: 1.6),
        bodyMedium:    TextStyle(fontSize: 14, fontWeight: FontWeight.w400, color: NudgeColors.neutral300, height: 1.5),
        bodySmall:     TextStyle(fontSize: 12, fontWeight: FontWeight.w400, color: NudgeColors.neutral400, height: 1.5),
        labelLarge:    TextStyle(fontSize: 14, fontWeight: FontWeight.w600, color: Colors.white),
        labelMedium:   TextStyle(fontSize: 12, fontWeight: FontWeight.w600, color: NudgeColors.neutral200),
        labelSmall:    TextStyle(fontSize: 10, fontWeight: FontWeight.w500, color: NudgeColors.neutral400),
      ),
    );
  }
}
