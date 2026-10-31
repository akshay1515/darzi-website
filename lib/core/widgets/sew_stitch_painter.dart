import 'dart:math' as math;
import 'package:flutter/material.dart';
import '../theme/app_colors.dart';
import 'sew_stitch_foot_vectors.dart';
import 'sew_stitch_needle_vectors.dart';


/// CustomPainter that renders the animated sewing machine presser foot, reciprocating needle, and advancing stitches.
class SewStitchPainter extends CustomPainter {
  /// Animation progress between 0.0 and 1.0 representing one full stitch cycle.
  final double progress;

  /// Whether dark theme styling should be applied.
  final bool isDark;

  /// Optional custom color override for thread / monochromatic mode.
  final Color? color;

  SewStitchPainter({
    required this.progress,
    required this.isDark,
    this.color,
  });

  @override
  void paint(Canvas canvas, Size size) {
    final scale = size.width / 512.0;
    canvas.save();
    canvas.scale(scale, scale);

    // Color definitions
    final isMono = color != null;
    final Color outlineColor = isMono
        ? color!
        : (isDark ? const Color(0xFFF1F5F9) : const Color(0xFF0F172A));

    final Color footFillColor = isMono
        ? color!.withValues(alpha: 0.35)
        : (isDark ? const Color(0xFF334155) : const Color(0xFFC4C8CC));

    final Color footHighlightColor = isMono
        ? color!.withValues(alpha: 0.55)
        : (isDark ? const Color(0xFF64748B) : Colors.white.withValues(alpha: 0.9));

    final Color needleBodyColor = isMono
        ? color!.withValues(alpha: 0.5)
        : (isDark ? const Color(0xFF475569) : const Color(0xFFD1D5DB));

    final Color needleHighlightColor = isMono
        ? color!.withValues(alpha: 0.7)
        : (isDark ? const Color(0xFF94A3B8) : Colors.white.withValues(alpha: 0.95));

    final Color threadColor = AppColors.sky400;

    final Color underStitchColor = isMono
        ? color!.withValues(alpha: 0.2)
        : (isDark ? const Color(0xFF1E293B) : Colors.white);

    // Paints
    final outlinePaint = Paint()
      ..color = outlineColor
      ..style = PaintingStyle.stroke
      ..strokeWidth = 8.0
      ..strokeCap = StrokeCap.round
      ..strokeJoin = StrokeJoin.round;

    final fineOutlinePaint = Paint()
      ..color = outlineColor
      ..style = PaintingStyle.stroke
      ..strokeWidth = 4.0
      ..strokeCap = StrokeCap.round
      ..strokeJoin = StrokeJoin.round;

    final footFillPaint = Paint()
      ..color = footFillColor
      ..style = PaintingStyle.fill;

    final footHighlightPaint = Paint()
      ..color = footHighlightColor
      ..style = PaintingStyle.fill;

    final needleBodyPaint = Paint()
      ..color = needleBodyColor
      ..style = PaintingStyle.fill;

    final needleHighlightPaint = Paint()
      ..color = needleHighlightColor
      ..style = PaintingStyle.fill;

    final eyePaint = Paint()
      ..color = outlineColor
      ..style = PaintingStyle.fill;

    final threadPaint = Paint()
      ..color = threadColor
      ..style = PaintingStyle.stroke
      ..strokeWidth = 8.0
      ..strokeCap = StrokeCap.round
      ..strokeJoin = StrokeJoin.round;

    final underStitchPaint = Paint()
      ..color = underStitchColor
      ..style = PaintingStyle.stroke
      ..strokeWidth = 14.0
      ..strokeCap = StrokeCap.round
      ..strokeJoin = StrokeJoin.round;

    // 1. Draw Stitches (Seam line under the cloth mask)
    canvas.save();
    canvas.clipPath(SewStitchFootVectors.maskPath);

    // Continuous conveyor of stitches advancing along vector (-40, -20)
    final double stitchCycle = progress % 1.0;
    final double shiftX = -40.0 * stitchCycle;
    final double shiftY = -20.0 * stitchCycle;

    // Base stitch centers along the diagonal seam (spacing dx=40, dy=20)
    for (int k = -1; k <= 9; k++) {
      final cx = 45.0 + (k * 40.0) + shiftX;
      final cy = 40.0 + (k * 20.0) + shiftY;
      final p1 = Offset(cx - 10.0, cy - 5.2);
      final p2 = Offset(cx + 10.0, cy + 5.2);

      canvas.drawLine(p1, p2, underStitchPaint);
      canvas.drawLine(p1, p2, threadPaint);
    }
    canvas.restore();

    // 2. Draw Foot (Stationary at position 143.93, 42.28)
    canvas.save();
    canvas.translate(143.929, 42.284);

    // Foot base fill & highlights
    canvas.drawPath(SewStitchFootVectors.footFillPath, footFillPaint);
    canvas.drawPath(SewStitchFootVectors.footHighlightPath, footHighlightPaint);

    // Foot doodle strokes
    for (final path in SewStitchFootVectors.footOutlinePaths) {
      canvas.drawPath(path, outlinePaint);
    }
    canvas.restore();

    // 3. Draw Needle (Reciprocating vertically with realistic punch motion)
    // progress: 0.0 = fully down, 0.5 = fully up, 1.0 = fully down
    final double punch = math.sin(progress * math.pi);
    final double needleX = 300.914 + (8.0 * punch);
    final double needleY = -78.696 - (98.0 * punch);

    canvas.save();
    canvas.translate(needleX, needleY);

    // Needle metallic body fill & highlight
    canvas.drawPath(SewStitchNeedleVectors.needleBodyPath, needleBodyPaint);
    canvas.drawPath(SewStitchNeedleVectors.needleHighlightPath, needleHighlightPaint);

    // Needle eye hole
    canvas.drawPath(SewStitchNeedleVectors.needleEyePath, eyePaint);

    // Needle thread segment running through eye
    canvas.drawPath(SewStitchNeedleVectors.needleThreadPath, threadPaint);

    // Needle outlines
    canvas.drawPath(SewStitchNeedleVectors.needleOutlinePaths[0], outlinePaint);
    canvas.drawPath(SewStitchNeedleVectors.needleOutlinePaths[1], outlinePaint);
    canvas.drawPath(SewStitchNeedleVectors.needleOutlinePaths[2], fineOutlinePaint);

    canvas.restore();

    canvas.restore();
  }

  @override
  bool shouldRepaint(covariant SewStitchPainter oldDelegate) {
    return oldDelegate.progress != progress ||
        oldDelegate.isDark != isDark ||
        oldDelegate.color != color;
  }
}
