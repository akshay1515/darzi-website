import 'package:flutter/material.dart';

enum AnimationDirection { up, left, right }

/// A reusable widget that fades + slides in when first inserted into the tree.
/// Uses a [delay] to stagger multiple sections for a polished entrance effect.
class AnimatedSection extends StatefulWidget {
  final Widget child;
  final int delayMs;
  final AnimationDirection slideFrom;

  const AnimatedSection({
    super.key,
    required this.child,
    this.delayMs = 0,
    this.slideFrom = AnimationDirection.up,
  });

  @override
  State<AnimatedSection> createState() => _AnimatedSectionState();
}

class _AnimatedSectionState extends State<AnimatedSection>
    with SingleTickerProviderStateMixin {
  late AnimationController _controller;
  late Animation<double> _fade;
  late Animation<Offset> _slide;

  @override
  void initState() {
    super.initState();
    _controller = AnimationController(
      vsync: this,
      duration: const Duration(milliseconds: 700),
    );

    _fade = CurvedAnimation(parent: _controller, curve: Curves.easeOut);

    final begin = switch (widget.slideFrom) {
      AnimationDirection.up => const Offset(0, 0.12),
      AnimationDirection.left => const Offset(-0.12, 0),
      AnimationDirection.right => const Offset(0.12, 0),
    };

    _slide = Tween<Offset>(begin: begin, end: Offset.zero).animate(
      CurvedAnimation(parent: _controller, curve: Curves.easeOut),
    );

    Future.delayed(Duration(milliseconds: widget.delayMs), () {
      if (mounted) _controller.forward();
    });
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return FadeTransition(
      opacity: _fade,
      child: SlideTransition(position: _slide, child: widget.child),
    );
  }
}

