import 'package:flutter/material.dart';

class BrdColors {
  const BrdColors._();

  static const teal = Color(0xFF0B3D3A);
  static const tealDark = Color(0xFF062725);
  static const tealLight = Color(0xFF1D5B56);
  static const copper = Color(0xFFB87333);
  static const copperLight = Color(0xFFD3985A);
  static const parchment = Color(0xFFF4EBDD);
  static const parchmentDark = Color(0xFFE4D7C5);
  static const ink = Color(0xFF17211F);
  static const mutedInk = Color(0xFF64706D);
  static const success = Color(0xFF15803D);
  static const warning = Color(0xFFB45309);
  static const danger = Color(0xFFB42318);
  static const info = Color(0xFF2563EB);
}

class BrdTypography {
  const BrdTypography._();

  static const fontFamily = 'Inter';

  static TextTheme textTheme(Color textColor) {
    return TextTheme(
      displayLarge: TextStyle(
          color: textColor,
          fontSize: 48,
          fontWeight: FontWeight.w700,
          letterSpacing: -2.4,
          height: 0.95),
      headlineMedium: TextStyle(
          color: textColor,
          fontSize: 28,
          fontWeight: FontWeight.w700,
          letterSpacing: -0.7),
      titleLarge: TextStyle(
          color: textColor, fontSize: 20, fontWeight: FontWeight.w700),
      titleMedium: TextStyle(
          color: textColor, fontSize: 16, fontWeight: FontWeight.w700),
      bodyLarge: TextStyle(color: textColor, fontSize: 16, height: 1.5),
      bodyMedium: TextStyle(color: textColor, fontSize: 14, height: 1.45),
      labelLarge: const TextStyle(
          fontSize: 14, fontWeight: FontWeight.w800, letterSpacing: 0.2),
      labelSmall: const TextStyle(
          fontSize: 11, fontWeight: FontWeight.w800, letterSpacing: 1.3),
    ).apply(fontFamily: fontFamily);
  }
}

class BrdTheme {
  const BrdTheme._();

  static ThemeData light() {
    final colorScheme = ColorScheme.fromSeed(
      seedColor: BrdColors.teal,
      brightness: Brightness.light,
      primary: BrdColors.teal,
      secondary: BrdColors.copper,
      surface: Colors.white,
    );
    return _base(colorScheme).copyWith(
      scaffoldBackgroundColor: BrdColors.parchment,
      cardColor: Colors.white,
      dividerColor: BrdColors.teal.withValues(alpha: 0.12),
    );
  }

  static ThemeData dark() {
    final colorScheme = ColorScheme.fromSeed(
      seedColor: BrdColors.teal,
      brightness: Brightness.dark,
      primary: BrdColors.parchment,
      secondary: BrdColors.copperLight,
      surface: BrdColors.tealDark,
    );
    return _base(colorScheme).copyWith(
      scaffoldBackgroundColor: const Color(0xFF071B19),
      cardColor: BrdColors.tealDark,
      dividerColor: BrdColors.parchment.withValues(alpha: 0.12),
    );
  }

  static ThemeData _base(ColorScheme colorScheme) {
    final isDark = colorScheme.brightness == Brightness.dark;
    final textColor = isDark ? BrdColors.parchment : BrdColors.ink;
    final theme = ThemeData(
      useMaterial3: true,
      colorScheme: colorScheme,
      fontFamily: BrdTypography.fontFamily,
      textTheme: BrdTypography.textTheme(textColor),
    );
    return theme.copyWith(
      appBarTheme: AppBarTheme(
        centerTitle: false,
        elevation: 0,
        scrolledUnderElevation: 0,
        backgroundColor: Colors.transparent,
        foregroundColor: textColor,
        titleTextStyle: BrdTypography.textTheme(textColor).titleLarge,
      ),
      cardTheme: CardThemeData(
        elevation: 0,
        color: isDark ? BrdColors.tealDark : Colors.white,
        margin: EdgeInsets.zero,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(28),
          side: BorderSide(
              color: isDark
                  ? BrdColors.parchment.withValues(alpha: 0.10)
                  : Colors.white.withValues(alpha: 0.68)),
        ),
      ),
      filledButtonTheme: FilledButtonThemeData(
        style: FilledButton.styleFrom(
          minimumSize: const Size(0, 52),
          backgroundColor: BrdColors.teal,
          foregroundColor: BrdColors.parchment,
          shape:
              RoundedRectangleBorder(borderRadius: BorderRadius.circular(18)),
          textStyle: theme.textTheme.labelLarge,
        ),
      ),
      outlinedButtonTheme: OutlinedButtonThemeData(
        style: OutlinedButton.styleFrom(
          minimumSize: const Size(0, 52),
          foregroundColor: colorScheme.primary,
          side: BorderSide(color: colorScheme.primary.withValues(alpha: 0.28)),
          shape:
              RoundedRectangleBorder(borderRadius: BorderRadius.circular(18)),
          textStyle: theme.textTheme.labelLarge,
        ),
      ),
      inputDecorationTheme: InputDecorationTheme(
        filled: true,
        fillColor:
            isDark ? BrdColors.teal.withValues(alpha: 0.22) : Colors.white,
        border: OutlineInputBorder(
          borderRadius: BorderRadius.circular(18),
          borderSide:
              BorderSide(color: colorScheme.outline.withValues(alpha: 0.24)),
        ),
        enabledBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(18),
          borderSide:
              BorderSide(color: colorScheme.outline.withValues(alpha: 0.20)),
        ),
        focusedBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(18),
          borderSide: const BorderSide(color: BrdColors.copper, width: 1.5),
        ),
      ),
    );
  }
}

ThemeData brdOneTheme({Brightness brightness = Brightness.light}) =>
    brightness == Brightness.dark ? BrdTheme.dark() : BrdTheme.light();
