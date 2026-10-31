import 'package:flutter/material.dart';
import '../theme/app_colors.dart';

/// Parallax hero background with floating glowing orbs and a subtle fabric
/// dot-grid pattern. Pass [scrollOffset] from a [NotificationListener] parent
/// so orbs shift vertically as the page scrolls.
class ParallaxHeroBackground extends StatelessWidget {
  final double scrollOffset;
  final bool isDark;

  const ParallaxHeroBackground({
    super.key,
    required this.scrollOffset,
    required this.isDark,
  });

  @override
  Widget build(BuildContext context) {
    return Stack(
      children: [
        // Fabric grid pattern
        Positioned.fill(
          child: CustomPaint(
            painter: _FabricGridPainter(isDark: isDark),
          ),
        ),

        // Orb 1 — large cyan blob, top-left
        Positioned(
          left: -80,
          top: -60 + scrollOffset * 0.3,
          child: _GlowBlob(
            size: 360,
            color: AppColors.primaryCyan,
            opacity: isDark ? 0.07 : 0.05,
          ),
        ),

        // Orb 2 — medium purple blob, top-right
        Positioned(
          right: -60,
          top: 20 - scrollOffset * 0.2,
          child: _GlowBlob(
            size: 280,
            color: AppColors.accentPurple,
            opacity: isDark ? 0.06 : 0.04,
          ),
        ),

        // Orb 3 — small cyan blob, centre-right
        Positioned(
          right: 120,
          top: 140 + scrollOffset * 0.15,
          child: _GlowBlob(
            size: 180,
            color: AppColors.sky400,
            opacity: isDark ? 0.08 : 0.06,
          ),
        ),

        // Orb 4 — tiny green accent, bottom-left
        Positioned(
          left: 200,
          bottom: -20 - scrollOffset * 0.1,
          child: _GlowBlob(
            size: 140,
            color: AppColors.accentGreen,
            opacity: isDark ? 0.05 : 0.04,
          ),
        ),
      ],
    );
  }
}

/// A single glowing circular blob.
class _GlowBlob extends StatelessWidget {
  final double size;
  final Color color;
  final double opacity;

  const _GlowBlob({
    required this.size,
    required this.color,
    required this.opacity,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      width: size,
      height: size,
      decoration: BoxDecoration(
        shape: BoxShape.circle,
        gradient: RadialGradient(
          colors: [
            color.withValues(alpha: opacity),
            color.withValues(alpha: 0),
          ],
        ),
      ),
    );
  }
}

/// Paints a very subtle diagonal dot-grid simulating woven fabric texture.
class _FabricGridPainter extends CustomPainter {
  final bool isDark;

  _FabricGridPainter({required this.isDark});

  @override
  void paint(Canvas canvas, Size size) {
    final paint = Paint()
      ..color = isDark
          ? AppColors.primaryCyan.withValues(alpha: 0.03)
          : AppColors.primaryCyan.withValues(alpha: 0.035)
      ..style = PaintingStyle.fill;

    const step = 20.0;
    const radius = 1.0;

    for (double x = 0; x < size.width + step; x += step) {
      for (double y = 0; y < size.height + step; y += step) {
        // Diagonal offset for every other row to simulate woven fabric
        final offsetX = (y / step).floor().isOdd ? step / 2 : 0.0;
        canvas.drawCircle(Offset(x + offsetX, y), radius, paint);
      }
    }
  }

  @override
  bool shouldRepaint(_FabricGridPainter oldDelegate) =>
      oldDelegate.isDark != isDark;
}
