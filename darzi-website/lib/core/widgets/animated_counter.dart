import 'package:flutter/material.dart';

/// Counts up from 0 to a parsed numeric value extracted from [rawValue].
/// Supports suffixes like "k+", "%", " ms", "+" etc.
/// If parsing fails, renders [rawValue] directly.
class AnimatedCounter extends StatelessWidget {
  final String rawValue;
  final TextStyle style;
  final int delayMs;

  const AnimatedCounter({
    super.key,
    required this.rawValue,
    required this.style,
    this.delayMs = 0,
  });

  /// Splits [rawValue] into (numericPart, suffix).
  /// E.g. "120k+" → (120.0, "k+")
  ///      "100%"  → (100.0, "%")
  ///      "450+"  → (450.0, "+")
  ///      "0 ms"  → (0.0, " ms")
  (double?, String) _parse() {
    final raw = rawValue.trim();
    // Walk forward while we have digits (or a leading dot/comma)
    int i = 0;
    while (i < raw.length && (RegExp(r'[0-9.,]').hasMatch(raw[i]))) {
      i++;
    }
    if (i == 0) return (null, raw);
    final numStr = raw.substring(0, i).replaceAll(',', '');
    final suffix = raw.substring(i);
    final num = double.tryParse(numStr);
    if (num == null) return (null, raw);
    return (num, suffix);
  }

  @override
  Widget build(BuildContext context) {
    final (target, suffix) = _parse();

    if (target == null) {
      return Text(rawValue, style: style);
    }

    return TweenAnimationBuilder<double>(
      tween: Tween(begin: 0, end: target),
      duration: Duration(milliseconds: 1200 + delayMs),
      curve: Curves.easeOut,
      builder: (context, value, _) {
        final display = target >= 10 ? value.round().toString() : value.toStringAsFixed(1);
        return Text('$display$suffix', style: style);
      },
    );
  }
}

