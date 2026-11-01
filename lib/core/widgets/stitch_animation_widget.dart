import 'package:flutter/material.dart';
import '../theme/app_colors.dart';
import 'sew_stitch_painter.dart';

/// An interactive, animated representation of the Bespoke Sewing Machine Stitch Engine.
/// Extracted directly from Darzi's core vector rendering architecture.
class StitchAnimationWidget extends StatefulWidget {
  final double size;
  final bool interactive;
  final String? caption;

  const StitchAnimationWidget({
    super.key,
    this.size = 280,
    this.interactive = true,
    this.caption,
  });

  @override
  State<StitchAnimationWidget> createState() => _StitchAnimationWidgetState();
}

class _StitchAnimationWidgetState extends State<StitchAnimationWidget>
    with SingleTickerProviderStateMixin {
  late AnimationController _controller;
  bool _isPlaying = true;
  double _speed = 1.0;
  int _stitchCount = 1420;

  @override
  void initState() {
    super.initState();
    _controller = AnimationController(
      vsync: this,
      duration: const Duration(milliseconds: 900),
    )..addStatusListener((status) {
        if (status == AnimationStatus.completed) {
          _stitchCount++;
          _controller.repeat();
          if (mounted) setState(() {});
        }
      });
    _controller.repeat();
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  void _togglePlayback() {
    if (_isPlaying) {
      _controller.stop();
    } else {
      _controller.repeat();
    }
    setState(() {
      _isPlaying = !_isPlaying;
    });
  }

  void _setSpeed(double speed) {
    setState(() {
      _speed = speed;
      _controller.duration = Duration(
        milliseconds: (900 / speed).round(),
      );
      if (_isPlaying) {
        _controller.repeat();
      }
    });
  }

  @override
  Widget build(BuildContext context) {
    final isDark = Theme.of(context).brightness == Brightness.dark;

    return Container(
      width: widget.size,
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: isDark ? AppColors.darkCard : Colors.white,
        borderRadius: BorderRadius.circular(20),
        border: Border.all(
          color: isDark ? AppColors.borderDark : AppColors.borderLight,
        ),
        boxShadow: [
          BoxShadow(
            color: AppColors.primaryCyan.withValues(alpha: isDark ? 0.08 : 0.05),
            blurRadius: 24,
            offset: const Offset(0, 10),
          ),
        ],
      ),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          // Header / Badge
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Flexible(
                child: Row(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    Container(
                      width: 8,
                      height: 8,
                      decoration: BoxDecoration(
                        color: _isPlaying ? AppColors.accentGreen : AppColors.accentGold,
                        shape: BoxShape.circle,
                        boxShadow: [
                          BoxShadow(
                            color: (_isPlaying ? AppColors.accentGreen : AppColors.accentGold)
                                .withValues(alpha: 0.5),
                            blurRadius: 6,
                            spreadRadius: 1,
                          ),
                        ],
                      ),
                    ),
                    const SizedBox(width: 6),
                    Flexible(
                      child: Text(
                        'TAILOR ENGINE ACTIVE',
                        overflow: TextOverflow.ellipsis,
                        style: TextStyle(
                          fontSize: 9,
                          fontWeight: FontWeight.w700,
                          letterSpacing: 0.8,
                          color: isDark ? AppColors.primaryCyan : AppColors.cyanDark,
                        ),
                      ),
                    ),
                  ],
                ),
              ),
              const SizedBox(width: 8),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 7, vertical: 3),
                decoration: BoxDecoration(
                  color: isDark ? AppColors.darkPill : AppColors.cyan50,
                  borderRadius: BorderRadius.circular(12),
                ),
                child: Text(
                  'Stitches: $_stitchCount',
                  style: TextStyle(
                    fontSize: 10,
                    fontFamily: 'monospace',
                    fontWeight: FontWeight.w600,
                    color: isDark ? AppColors.textSecondaryDark : AppColors.cyanDark,
                  ),
                ),
              ),
            ],
          ),
          const SizedBox(height: 12),

          // Canvas Animation Stage
          ClipRRect(
            borderRadius: BorderRadius.circular(14),
            child: Container(
              height: widget.size * 0.72,
              width: double.infinity,
              decoration: BoxDecoration(
                color: isDark ? const Color(0xFF0F1A1C) : const Color(0xFFF1F5F9),
                border: Border.all(
                  color: isDark ? AppColors.borderDark : const Color(0xFFE2E8F0),
                ),
              ),
              child: AnimatedBuilder(
                animation: _controller,
                builder: (context, child) {
                  return CustomPaint(
                    size: Size(widget.size, widget.size * 0.72),
                    painter: SewStitchPainter(
                      progress: _controller.value,
                      isDark: isDark,
                      color: AppColors.primaryCyan,
                    ),
                  );
                },
              ),
            ),
          ),

          if (widget.caption != null) ...[
            const SizedBox(height: 10),
            Text(
              widget.caption!,
              textAlign: TextAlign.center,
              style: TextStyle(
                fontSize: 12,
                color: isDark ? AppColors.textSecondaryDark : AppColors.textSecondaryLight,
              ),
            ),
          ],

          if (widget.interactive) ...[
            const SizedBox(height: 12),
            // Controls
            Row(
              children: [
                IconButton(
                  onPressed: _togglePlayback,
                  iconSize: 20,
                  tooltip: _isPlaying ? 'Pause Motor' : 'Run Motor',
                  icon: Icon(
                    _isPlaying ? Icons.pause_circle_filled : Icons.play_circle_fill,
                    color: AppColors.primaryCyan,
                  ),
                ),
                Expanded(
                  child: SliderTheme(
                    data: SliderTheme.of(context).copyWith(
                      trackHeight: 3,
                      thumbShape: const RoundSliderThumbShape(enabledThumbRadius: 6),
                      activeTrackColor: AppColors.primaryCyan,
                      inactiveTrackColor: isDark ? AppColors.borderDark : AppColors.borderLight,
                      thumbColor: AppColors.primaryCyan,
                    ),
                    child: Slider(
                      value: _speed,
                      min: 0.5,
                      max: 2.5,
                      divisions: 4,
                      onChanged: _setSpeed,
                    ),
                  ),
                ),
                Text(
                  '${_speed.toStringAsFixed(1)}x',
                  style: const TextStyle(
                    fontSize: 11,
                    fontWeight: FontWeight.w600,
                  ),
                ),
              ],
            ),
          ],
        ],
      ),
    );
  }
}

