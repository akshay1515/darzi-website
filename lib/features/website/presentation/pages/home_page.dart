import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

import '../../../../core/theme/app_colors.dart';
import '../../../../core/widgets/animated_counter.dart';
import '../../../../core/widgets/animated_section.dart';
import '../../../../core/widgets/hover_card.dart';
import '../../../../core/widgets/parallax_hero_background.dart';
import '../../../../core/widgets/responsive_layout.dart';
import '../../../../core/widgets/section_header.dart';
import '../../../cms/presentation/cms_provider.dart';
import '../../../../core/widgets/stitch_animation_widget.dart';

class HomePage extends StatefulWidget {
  const HomePage({super.key});

  @override
  State<HomePage> createState() => _HomePageState();
}

class _HomePageState extends State<HomePage> {
  double _scrollOffset = 0;

  @override
  Widget build(BuildContext context) {
    final cms = CmsProvider.of(context);
    final hero = cms.content.hero;
    final isDark = Theme.of(context).brightness == Brightness.dark;

    return NotificationListener<ScrollNotification>(
      onNotification: (notification) {
        setState(() => _scrollOffset = notification.metrics.pixels);
        return false;
      },
      child: Column(
        children: [
          // -------------------------------------------------------------------
          // 1. HERO SECTION
          // -------------------------------------------------------------------
          AnimatedSection(
            delayMs: 0,
            slideFrom: AnimationDirection.up,
            child: Container(
              padding: EdgeInsets.symmetric(
                vertical: Responsive.isDesktop(context) ? 80 : 40,
              ),
              child: Stack(
                children: [
                  // Parallax background (orbs + fabric grid)
                  Positioned.fill(
                    child: ParallaxHeroBackground(
                      scrollOffset: _scrollOffset,
                      isDark: isDark,
                    ),
                  ),

                  // Radial gradient overlay (original design)
                  Positioned.fill(
                    child: Container(
                      decoration: BoxDecoration(
                        gradient: RadialGradient(
                          center: const Alignment(0.4, -0.6),
                          radius: 1.2,
                          colors: [
                            AppColors.primaryCyan.withValues(
                              alpha: isDark ? 0.12 : 0.08,
                            ),
                            Colors.transparent,
                          ],
                        ),
                      ),
                    ),
                  ),

                  // Hero content
                  MaxContentWidth(
                    child: Responsive.isDesktop(context)
                        ? Row(
                            crossAxisAlignment: CrossAxisAlignment.center,
                            children: [
                              Expanded(flex: 6, child: _HeroCopy(hero: hero)),
                              const SizedBox(width: 48),
                              Expanded(
                                flex: 5,
                                child: AnimatedSection(
                                  delayMs: 200,
                                  slideFrom: AnimationDirection.right,
                                  child: Center(
                                    child: StitchAnimationWidget(
                                      size: 380,
                                      caption: 'Authentic Vector Sewing Stitch Canvas Engine • Extracted from Darzi Core',
                                    ),
                                  ),
                                ),
                              ),
                            ],
                          )
                        : Column(
                            children: [
                              _HeroCopy(hero: hero),
                              const SizedBox(height: 36),
                              AnimatedSection(
                                delayMs: 300,
                                slideFrom: AnimationDirection.up,
                                child: Center(
                                  child: StitchAnimationWidget(
                                    size: 300,
                                    caption: 'Authentic Vector Sewing Stitch Engine • Live Dart Canvas',
                                  ),
                                ),
                              ),
                            ],
                          ),
                  ),
                ],
              ),
            ),
          ),

          // -------------------------------------------------------------------
          // 2. DYNAMIC STATS COUNTER BAR
          // -------------------------------------------------------------------
          AnimatedSection(
            delayMs: 100,
            slideFrom: AnimationDirection.up,
            child: Container(
              padding: const EdgeInsets.symmetric(vertical: 40),
              decoration: BoxDecoration(
                color: isDark ? AppColors.darkSurface : AppColors.cyan50,
                border: Border.symmetric(
                  horizontal: BorderSide(
                    color: isDark
                        ? AppColors.borderDark
                        : AppColors.borderLight,
                  ),
                ),
              ),
              child: MaxContentWidth(
                child: Wrap(
                  spacing: 30,
                  runSpacing: 24,
                  alignment: WrapAlignment.spaceAround,
                  children: hero.stats.asMap().entries.map((entry) {
                    final idx = entry.key;
                    final stat = entry.value;
                    return AnimatedSection(
                      delayMs: 200 + idx * 80,
                      slideFrom: AnimationDirection.up,
                      child: SizedBox(
                        width: Responsive.isDesktop(context) ? 220 : 160,
                        child: Column(
                          children: [
                            AnimatedCounter(
                              rawValue: stat.value,
                              delayMs: idx * 80,
                              style: const TextStyle(
                                fontSize: 38,
                                fontWeight: FontWeight.w900,
                                color: AppColors.primaryCyan,
                                letterSpacing: -1,
                              ),
                            ),
                            const SizedBox(height: 4),
                            Text(
                              stat.label,
                              textAlign: TextAlign.center,
                              style: TextStyle(
                                fontSize: 14,
                                fontWeight: FontWeight.bold,
                                color: isDark
                                    ? AppColors.textMainDark
                                    : AppColors.textMainLight,
                              ),
                            ),
                            const SizedBox(height: 4),
                            Text(
                              stat.description,
                              textAlign: TextAlign.center,
                              style: TextStyle(
                                fontSize: 12,
                                color: isDark
                                    ? AppColors.textMutedDark
                                    : AppColors.textSecondaryLight,
                              ),
                            ),
                          ],
                        ),
                      ),
                    );
                  }).toList(),
                ),
              ),
            ),
          ),

          // -------------------------------------------------------------------
          // 3. WHY TAILORFLOW CMS (PILLARS)
          // -------------------------------------------------------------------
          AnimatedSection(
            delayMs: 0,
            slideFrom: AnimationDirection.up,
            child: Padding(
              padding: const EdgeInsets.symmetric(vertical: 80),
              child: MaxContentWidth(
                child: Column(
                  children: [
                    const SectionHeader(
                      badge: 'THE SARTORIAL ADVANTAGE',
                      title: 'Engineered for Real Tailor Shop Conditions',
                      subtitle: 'Generic cloud applications break when Wi-Fi cuts out in basement fitting suites. Darzi operates with 100% autonomy, keeping your workshop humming.',
                    ),
                    const SizedBox(height: 50),
                    Wrap(
                      spacing: 24,
                      runSpacing: 24,
                      children: [
                        _buildFeatureCard(
                          context,
                          index: 0,
                          icon: Icons.offline_bolt_outlined,
                          title: '100% Offline SQLite Engine',
                          description: 'Drift SQLite embedded via Dart FFI. Store thousands of clients, body measurements, and active orders locally with zero cloud latency.',
                          tag: 'ARCHITECTURE',
                        ),
                        _buildFeatureCard(
                          context,
                          index: 1,
                          icon: Icons.print_outlined,
                          title: 'Native ESC/POS Thermal Printing',
                          description: 'Direct thermal docket printing for cutting slips and artisan tokens over USB or LAN—no print dialog delays or network dependencies.',
                          tag: 'HARDWARE',
                        ),
                        _buildFeatureCard(
                          context,
                          index: 2,
                          icon: Icons.straighten_outlined,
                          title: 'Anatomical 3D Measure Cards',
                          description: 'Structured fitting templates with posture variations, asymmetric adjustments, and historical progress across client visits.',
                          tag: 'FITTING ROOM',
                        ),
                        _buildFeatureCard(
                          context,
                          index: 3,
                          icon: Icons.assignment_ind_outlined,
                          title: 'Artisan "Assign Work" Dispatch',
                          description: 'Allocate individual coats, trousers, and vests to specialized artisans with live progress tracking and cutting docket slips.',
                          tag: 'WORKSHOP FLOOR',
                        ),
                        _buildFeatureCard(
                          context,
                          index: 4,
                          icon: Icons.inventory_2_outlined,
                          title: 'Fabric Vault & Swatch Archive',
                          description: 'Track fabric bolts, roll meters, shrinkage margins, and high-resolution swatch photos with automatic order deductions.',
                          tag: 'LOGISTICS',
                        ),
                        _buildFeatureCard(
                          context,
                          index: 5,
                          icon: Icons.security_outlined,
                          title: 'Encrypted Data Sovereignty',
                          description: 'Your confidential client dimensions and billing figures remain in your possession. Export complete SQLite and JSON dumps anytime.',
                          tag: 'DATA PRIVACY',
                        ),
                      ],
                    ),
                  ],
                ),
              ),
            ),
          ),

          // -------------------------------------------------------------------
          // 4. ORDER LIFECYCLE WORKFLOW
          // -------------------------------------------------------------------
          AnimatedSection(
            delayMs: 0,
            slideFrom: AnimationDirection.up,
            child: Container(
              padding: const EdgeInsets.symmetric(vertical: 80),
              decoration: BoxDecoration(
                color: isDark ? AppColors.darkSurface : Colors.white,
                border: Border.symmetric(
                  horizontal: BorderSide(
                    color: isDark
                        ? AppColors.borderDark
                        : AppColors.borderLight,
                  ),
                ),
              ),
              child: MaxContentWidth(
                child: Column(
                  children: [
                    const SectionHeader(
                      badge: 'PRODUCTION ORCHESTRATION',
                      title: 'From First Measurement to Final Delivery',
                      subtitle: 'Darzi standardizes the bespoke garment lifecycle with strict hierarchical status validation and sub-tailor accountability.',
                    ),
                    const SizedBox(height: 50),
                    Wrap(
                      spacing: 16,
                      runSpacing: 20,
                      alignment: WrapAlignment.center,
                      children: [
                        _buildWorkflowCard(
                          context,
                          index: 0,
                          step: '01',
                          title: 'Client Intake',
                          subtitle: 'Anatomical Measurements & Posture Flags',
                          icon: Icons.person_add_alt,
                          color: AppColors.primaryCyan,
                        ),
                        _buildWorkflowCard(
                          context,
                          index: 1,
                          step: '02',
                          title: 'Cutting Floor',
                          subtitle: 'ESC/POS Cutting Docket & Fabric Prep',
                          icon: Icons.content_cut,
                          color: const Color(0xFFF59E0B),
                        ),
                        _buildWorkflowCard(
                          context,
                          index: 2,
                          step: '03',
                          title: 'Stitching Desk',
                          subtitle: 'Sub-Tailor Workload Dispatch',
                          icon: Icons.handyman,
                          color: const Color(0xFF3B82F6),
                        ),
                        _buildWorkflowCard(
                          context,
                          index: 3,
                          step: '04',
                          title: 'Trial Ready',
                          subtitle: 'Bespoke Fitting & Alteration Notes',
                          icon: Icons.checkroom,
                          color: const Color(0xFF8B5CF6),
                        ),
                        _buildWorkflowCard(
                          context,
                          index: 4,
                          step: '05',
                          title: 'Delivered',
                          subtitle: 'Tax Invoice & Final Settlement',
                          icon: Icons.verified,
                          color: AppColors.accentGreen,
                        ),
                      ],
                    ),
                  ],
                ),
              ),
            ),
          ),

          // -------------------------------------------------------------------
          // 5. TESTIMONIALS
          // -------------------------------------------------------------------
          AnimatedSection(
            delayMs: 0,
            slideFrom: AnimationDirection.up,
            child: Padding(
              padding: const EdgeInsets.symmetric(vertical: 80),
              child: MaxContentWidth(
                child: Column(
                  children: [
                    const SectionHeader(
                      badge: 'ATELIER TESTIMONIALS',
                      title: 'Trusted by Master Tailors Worldwide',
                      subtitle: 'Hear from bespoke couturiers and tailoring shop owners who switched from chaotic paper registers to Darzi.',
                    ),
                    const SizedBox(height: 50),
                    Wrap(
                      spacing: 24,
                      runSpacing: 24,
                      alignment: WrapAlignment.center,
                      children: [
                        _buildTestimonialCard(
                          context,
                          index: 0,
                          quote: 'In our basement cutting workshop, the internet cuts out ten times a day. With Darzi, our cutters print thermal slips continuously without a single glitch. It transformed our workflow.',
                          author: 'Masterji R. K. Verma',
                          role: 'Master Cutter, Verma Bespoke Suits (Delhi)',
                          rating: 5,
                        ),
                        _buildTestimonialCard(
                          context,
                          index: 1,
                          quote: 'Handling bridal lehengas with multi-garment blouses and dupattas was a nightmare on spreadsheets. Darzi\'s multi-product order tabs and posture notes cut our alteration rates in half.',
                          author: 'Priya Sundaram',
                          role: 'Creative Director, Sundaram Couture (Mumbai)',
                          rating: 5,
                        ),
                        _buildTestimonialCard(
                          context,
                          index: 2,
                          quote: 'The offline data ownership guarantee was the deciding factor. Our high-profile clients value their privacy. Darzi keeps all measurement records safely encrypted on our local Mac.',
                          author: 'Charles Sterling',
                          role: 'Founder, Sterling & Sons Sartorial (London)',
                          rating: 5,
                        ),
                      ],
                    ),
                  ],
                ),
              ),
            ),
          ),

          // -------------------------------------------------------------------
          // 6. CALL TO ACTION BANNER
          // -------------------------------------------------------------------
          AnimatedSection(
            delayMs: 0,
            slideFrom: AnimationDirection.up,
            child: Container(
              margin: const EdgeInsets.only(bottom: 60),
              child: MaxContentWidth(
                child: Container(
                  padding: const EdgeInsets.symmetric(
                    horizontal: 40,
                    vertical: 60,
                  ),
                  decoration: BoxDecoration(
                    gradient: const LinearGradient(
                      colors: [Color(0xFF0E2D33), Color(0xFF152023)],
                      begin: Alignment.topLeft,
                      end: Alignment.bottomRight,
                    ),
                    borderRadius: BorderRadius.circular(24),
                    border: Border.all(
                      color: AppColors.primaryCyan.withValues(alpha: 0.3),
                      width: 1.5,
                    ),
                    boxShadow: [
                      BoxShadow(
                        color: AppColors.primaryCyan.withValues(alpha: 0.1),
                        blurRadius: 30,
                        offset: const Offset(0, 10),
                      ),
                    ],
                  ),
                  child: Column(
                    children: [
                      const Text(
                        'MODERNIZE YOUR SARTORIAL CRAFT TODAY',
                        style: TextStyle(
                          fontSize: 12,
                          fontWeight: FontWeight.w800,
                          letterSpacing: 1.5,
                          color: AppColors.primaryCyan,
                        ),
                      ),
                      const SizedBox(height: 16),
                      const Text(
                        'Experience the Power of 100% Offline Atelier Computing',
                        textAlign: TextAlign.center,
                        style: TextStyle(
                          fontSize: 32,
                          fontWeight: FontWeight.w800,
                          color: Colors.white,
                          letterSpacing: -0.5,
                        ),
                      ),
                      const SizedBox(height: 16),
                      ConstrainedBox(
                        constraints: const BoxConstraints(maxWidth: 640),
                        child: const Text(
                          'Join hundreds of master tailors who operate with zero cloud lag, seamless thermal docket printing, and absolute measurement privacy.',
                          textAlign: TextAlign.center,
                          style: TextStyle(
                            fontSize: 16,
                            color: Color(0xFF94A3B8),
                            height: 1.5,
                          ),
                        ),
                      ),
                      const SizedBox(height: 32),
                      Wrap(
                        spacing: 16,
                        runSpacing: 12,
                        alignment: WrapAlignment.center,
                        children: [
                          ElevatedButton.icon(
                            onPressed: () => context.go('/contact'),
                            icon: const Icon(Icons.calendar_month, size: 18),
                            label: const Text(
                              'Schedule Private Atelier Walkthrough',
                            ),
                            style: ElevatedButton.styleFrom(
                              padding: const EdgeInsets.symmetric(
                                horizontal: 28,
                                vertical: 18,
                              ),
                            ),
                          ),
                          OutlinedButton.icon(
                            onPressed: () => context.go('/product'),
                            icon: const Icon(Icons.menu_book, size: 18),
                            label: const Text('Explore Technical Specs'),
                            style: OutlinedButton.styleFrom(
                              padding: const EdgeInsets.symmetric(
                                horizontal: 24,
                                vertical: 18,
                              ),
                              foregroundColor: Colors.white,
                              side: const BorderSide(
                                color: AppColors.primaryCyan,
                              ),
                            ),
                          ),
                        ],
                      ),
                    ],
                  ),
                ),
              ),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildFeatureCard(
    BuildContext context, {
    required int index,
    required IconData icon,
    required String title,
    required String description,
    required String tag,
  }) {
    return AnimatedSection(
      delayMs: index * 80,
      slideFrom: AnimationDirection.up,
      child: HoverCard(
        child: _FeatureCard(
          icon: icon,
          title: title,
          description: description,
          tag: tag,
        ),
      ),
    );
  }

  Widget _buildWorkflowCard(
    BuildContext context, {
    required int index,
    required String step,
    required String title,
    required String subtitle,
    required IconData icon,
    required Color color,
  }) {
    return AnimatedSection(
      delayMs: index * 60,
      slideFrom: AnimationDirection.up,
      child: HoverCard(
        child: _WorkflowStageCard(
          step: step,
          title: title,
          subtitle: subtitle,
          icon: icon,
          color: color,
        ),
      ),
    );
  }

  Widget _buildTestimonialCard(
    BuildContext context, {
    required int index,
    required String quote,
    required String author,
    required String role,
    required int rating,
  }) {
    return AnimatedSection(
      delayMs: index * 100,
      slideFrom: AnimationDirection.up,
      child: HoverCard(
        child: _TestimonialCard(
          quote: quote,
          author: author,
          role: role,
          rating: rating,
        ),
      ),
    );
  }
}

// ---------------------------------------------------------------------------
// HERO COPY
// ---------------------------------------------------------------------------

class _HeroCopy extends StatelessWidget {
  final dynamic hero;

  const _HeroCopy({required this.hero});

  @override
  Widget build(BuildContext context) {
    final isDark = Theme.of(context).brightness == Brightness.dark;

    return Column(
      crossAxisAlignment: Responsive.isDesktop(context)
          ? CrossAxisAlignment.start
          : CrossAxisAlignment.center,
      children: [
        // Slogan Badge
        AnimatedSection(
          delayMs: 50,
          slideFrom: AnimationDirection.left,
          child: Container(
            padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 6),
            decoration: BoxDecoration(
              color: isDark ? AppColors.darkPill : AppColors.cyan50,
              borderRadius: BorderRadius.circular(20),
              border: Border.all(
                color: AppColors.primaryCyan.withValues(alpha: 0.4),
              ),
            ),
            child: Row(
              mainAxisSize: MainAxisSize.min,
              children: [
                const Icon(
                  Icons.offline_pin,
                  size: 14,
                  color: AppColors.primaryCyan,
                ),
                const SizedBox(width: 6),
                Text(
                  hero.badge,
                  style: const TextStyle(
                    fontSize: 11,
                    fontWeight: FontWeight.w700,
                    letterSpacing: 1.1,
                    color: AppColors.primaryCyan,
                  ),
                ),
              ],
            ),
          ),
        ),
        const SizedBox(height: 20),

        // Headline
        AnimatedSection(
          delayMs: 120,
          slideFrom: AnimationDirection.up,
          child: RichText(
            textAlign: Responsive.isDesktop(context)
                ? TextAlign.start
                : TextAlign.center,
            text: TextSpan(
              style: TextStyle(
                fontSize: Responsive.isDesktop(context) ? 48 : 34,
                fontWeight: FontWeight.w900,
                height: 1.15,
                letterSpacing: -1.2,
                fontFamily: 'Inter',
                color: isDark ? Colors.white : AppColors.textMainLight,
              ),
              children: [
                TextSpan(text: '${hero.titlePrefix} '),
                TextSpan(
                  text: hero.titleHighlight,
                  style: const TextStyle(
                    color: AppColors.primaryCyan,
                    decoration: TextDecoration.underline,
                    decorationColor: AppColors.primaryCyan,
                    decorationThickness: 2,
                  ),
                ),
                TextSpan(text: ' ${hero.titleSuffix}'),
              ],
            ),
          ),
        ),
        const SizedBox(height: 20),

        // Subtitle
        AnimatedSection(
          delayMs: 200,
          slideFrom: AnimationDirection.up,
          child: Text(
            hero.subtitle,
            textAlign: Responsive.isDesktop(context)
                ? TextAlign.start
                : TextAlign.center,
            style: TextStyle(
              fontSize: 17,
              height: 1.6,
              color: isDark
                  ? AppColors.textSecondaryDark
                  : AppColors.textSecondaryLight,
            ),
          ),
        ),
        const SizedBox(height: 28),

        // Feature Pills — staggered slide-in from left
        Wrap(
          spacing: 12,
          runSpacing: 8,
          alignment: Responsive.isDesktop(context)
              ? WrapAlignment.start
              : WrapAlignment.center,
          children: (hero.pills as List).asMap().entries.map((entry) {
            final idx = entry.key;
            final pill = entry.value;
            return AnimatedSection(
              delayMs: 280 + idx * 60,
              slideFrom: AnimationDirection.left,
              child: Row(
                mainAxisSize: MainAxisSize.min,
                children: [
                  const Icon(
                    Icons.check_circle,
                    size: 16,
                    color: AppColors.accentGreen,
                  ),
                  const SizedBox(width: 6),
                  Text(
                    pill.title,
                    style: TextStyle(
                      fontSize: 13,
                      fontWeight: FontWeight.w600,
                      color: isDark
                          ? AppColors.textMainDark
                          : AppColors.textMainLight,
                    ),
                  ),
                ],
              ),
            );
          }).toList(),
        ),
        const SizedBox(height: 36),

        // CTA Buttons
        AnimatedSection(
          delayMs: 450,
          slideFrom: AnimationDirection.up,
          child: Wrap(
            spacing: 16,
            runSpacing: 12,
            alignment: Responsive.isDesktop(context)
                ? WrapAlignment.start
                : WrapAlignment.center,
            children: [
              ElevatedButton.icon(
                onPressed: () => context.go(hero.primaryCtaLink),
                icon: const Icon(Icons.arrow_forward, size: 18),
                label: Text(hero.primaryCtaText),
                style: ElevatedButton.styleFrom(
                  padding: const EdgeInsets.symmetric(
                    horizontal: 26,
                    vertical: 18,
                  ),
                ),
              ),
              OutlinedButton.icon(
                onPressed: () => context.go(hero.secondaryCtaLink),
                icon: const Icon(Icons.calendar_today, size: 16),
                label: Text(hero.secondaryCtaText),
                style: OutlinedButton.styleFrom(
                  padding: const EdgeInsets.symmetric(
                    horizontal: 22,
                    vertical: 18,
                  ),
                ),
              ),
            ],
          ),
        ),
      ],
    );
  }
}

// ---------------------------------------------------------------------------
// FEATURE CARD
// ---------------------------------------------------------------------------

class _FeatureCard extends StatefulWidget {
  final IconData icon;
  final String title;
  final String description;
  final String tag;

  const _FeatureCard({
    required this.icon,
    required this.title,
    required this.description,
    required this.tag,
  });

  @override
  State<_FeatureCard> createState() => _FeatureCardState();
}

class _FeatureCardState extends State<_FeatureCard> {
  bool _hovered = false;

  @override
  Widget build(BuildContext context) {
    final isDark = Theme.of(context).brightness == Brightness.dark;

    return MouseRegion(
      onEnter: (_) => setState(() => _hovered = true),
      onExit: (_) => setState(() => _hovered = false),
      child: AnimatedContainer(
        duration: const Duration(milliseconds: 200),
        curve: Curves.easeOut,
        width: Responsive.isDesktop(context) ? 360 : double.infinity,
        padding: const EdgeInsets.all(28),
        decoration: BoxDecoration(
          color: isDark ? AppColors.darkCard : Colors.white,
          borderRadius: BorderRadius.circular(20),
          border: Border.all(
            color: _hovered
                ? AppColors.primaryCyan.withValues(alpha: 0.5)
                : isDark
                ? AppColors.borderDark
                : AppColors.borderLight,
            width: _hovered ? 1.5 : 1.0,
          ),
          boxShadow: [
            BoxShadow(
              color: _hovered
                  ? AppColors.primaryCyan.withValues(alpha: 0.08)
                  : Colors.black.withValues(alpha: isDark ? 0.2 : 0.04),
              blurRadius: _hovered ? 24 : 16,
              offset: const Offset(0, 6),
            ),
          ],
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                AnimatedScale(
                  scale: _hovered ? 1.1 : 1.0,
                  duration: const Duration(milliseconds: 200),
                  child: Container(
                    width: 48,
                    height: 48,
                    decoration: BoxDecoration(
                      color: isDark ? AppColors.darkPill : AppColors.cyan50,
                      borderRadius: BorderRadius.circular(12),
                      border: Border.all(
                        color: AppColors.primaryCyan.withValues(
                          alpha: _hovered ? 0.6 : 0.3,
                        ),
                      ),
                    ),
                    child: Center(
                      child: Icon(
                        widget.icon,
                        color: AppColors.primaryCyan,
                        size: 24,
                      ),
                    ),
                  ),
                ),
                Container(
                  padding: const EdgeInsets.symmetric(
                    horizontal: 8,
                    vertical: 4,
                  ),
                  decoration: BoxDecoration(
                    color: isDark
                        ? AppColors.darkSurface
                        : const Color(0xFFF1F5F9),
                    borderRadius: BorderRadius.circular(6),
                  ),
                  child: Text(
                    widget.tag,
                    style: const TextStyle(
                      fontSize: 9,
                      fontWeight: FontWeight.w700,
                      letterSpacing: 0.8,
                      color: AppColors.primaryCyan,
                    ),
                  ),
                ),
              ],
            ),
            const SizedBox(height: 20),
            Text(
              widget.title,
              style: TextStyle(
                fontSize: 18,
                fontWeight: FontWeight.w800,
                color: isDark
                    ? AppColors.textMainDark
                    : AppColors.textMainLight,
              ),
            ),
            const SizedBox(height: 10),
            Text(
              widget.description,
              style: TextStyle(
                fontSize: 14,
                height: 1.5,
                color: isDark
                    ? AppColors.textSecondaryDark
                    : AppColors.textSecondaryLight,
              ),
            ),
          ],
        ),
      ),
    );
  }
}

// ---------------------------------------------------------------------------
// WORKFLOW STAGE CARD
// ---------------------------------------------------------------------------

class _WorkflowStageCard extends StatefulWidget {
  final String step;
  final String title;
  final String subtitle;
  final IconData icon;
  final Color color;

  const _WorkflowStageCard({
    required this.step,
    required this.title,
    required this.subtitle,
    required this.icon,
    required this.color,
  });

  @override
  State<_WorkflowStageCard> createState() => _WorkflowStageCardState();
}

class _WorkflowStageCardState extends State<_WorkflowStageCard>
    with SingleTickerProviderStateMixin {
  bool _hovered = false;
  late AnimationController _pulseController;
  late Animation<double> _pulse;

  @override
  void initState() {
    super.initState();
    _pulseController = AnimationController(
      vsync: this,
      duration: const Duration(milliseconds: 900),
    );
    _pulse = Tween<double>(begin: 1.0, end: 1.15).animate(
      CurvedAnimation(parent: _pulseController, curve: Curves.easeInOut),
    );
  }

  @override
  void dispose() {
    _pulseController.dispose();
    super.dispose();
  }

  void _onEnter(_) {
    setState(() => _hovered = true);
    _pulseController.repeat(reverse: true);
  }

  void _onExit(_) {
    setState(() => _hovered = false);
    _pulseController.stop();
    _pulseController.reset();
  }

  @override
  Widget build(BuildContext context) {
    final isDark = Theme.of(context).brightness == Brightness.dark;

    return MouseRegion(
      onEnter: _onEnter,
      onExit: _onExit,
      child: AnimatedContainer(
        duration: const Duration(milliseconds: 200),
        curve: Curves.easeOut,
        width: 200,
        padding: const EdgeInsets.all(20),
        decoration: BoxDecoration(
          color: _hovered
              ? (isDark
                    ? AppColors.darkCard
                    : widget.color.withValues(alpha: 0.04))
              : (isDark ? AppColors.darkCard : const Color(0xFFF8FAFC)),
          borderRadius: BorderRadius.circular(16),
          border: Border.all(
            color: _hovered
                ? widget.color.withValues(alpha: 0.5)
                : isDark
                ? AppColors.borderDark
                : AppColors.borderLight,
            width: _hovered ? 1.5 : 1.0,
          ),
          boxShadow: _hovered
              ? [
                  BoxShadow(
                    color: widget.color.withValues(alpha: 0.12),
                    blurRadius: 20,
                    offset: const Offset(0, 6),
                  ),
                ]
              : [],
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                AnimatedBuilder(
                  animation: _pulse,
                  builder: (context, child) {
                    return Transform.scale(
                      scale: _hovered ? _pulse.value : 1.0,
                      child: child,
                    );
                  },
                  child: Text(
                    widget.step,
                    style: TextStyle(
                      fontSize: 16,
                      fontWeight: FontWeight.w900,
                      fontFamily: 'monospace',
                      color: widget.color,
                      shadows: _hovered
                          ? [
                              Shadow(
                                color: widget.color.withValues(alpha: 0.6),
                                blurRadius: 8,
                              ),
                            ]
                          : [],
                    ),
                  ),
                ),
                Icon(widget.icon, color: widget.color, size: 20),
              ],
            ),
            const SizedBox(height: 16),
            Text(
              widget.title,
              style: const TextStyle(fontSize: 16, fontWeight: FontWeight.bold),
            ),
            const SizedBox(height: 6),
            Text(
              widget.subtitle,
              style: TextStyle(
                fontSize: 12,
                height: 1.4,
                color: isDark
                    ? AppColors.textSecondaryDark
                    : AppColors.textSecondaryLight,
              ),
            ),
          ],
        ),
      ),
    );
  }
}

// ---------------------------------------------------------------------------
// TESTIMONIAL CARD
// ---------------------------------------------------------------------------

class _TestimonialCard extends StatelessWidget {
  final String quote;
  final String author;
  final String role;
  final int rating;

  const _TestimonialCard({
    required this.quote,
    required this.author,
    required this.role,
    required this.rating,
  });

  @override
  Widget build(BuildContext context) {
    final isDark = Theme.of(context).brightness == Brightness.dark;

    return Container(
      width: Responsive.isDesktop(context) ? 360 : double.infinity,
      padding: const EdgeInsets.all(28),
      decoration: BoxDecoration(
        color: isDark ? AppColors.darkCard : Colors.white,
        borderRadius: BorderRadius.circular(20),
        border: Border.all(
          color: isDark ? AppColors.borderDark : AppColors.borderLight,
        ),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: List.generate(
              rating,
              (index) =>
                  const Icon(Icons.star, color: AppColors.accentGold, size: 18),
            ),
          ),
          const SizedBox(height: 16),
          Text(
            '"$quote"',
            style: TextStyle(
              fontSize: 14,
              height: 1.6,
              fontStyle: FontStyle.italic,
              color: isDark ? AppColors.textMainDark : AppColors.textMainLight,
            ),
          ),
          const SizedBox(height: 20),
          Divider(color: isDark ? AppColors.borderDark : AppColors.borderLight),
          const SizedBox(height: 12),
          Text(
            author,
            style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 14),
          ),
          const SizedBox(height: 4),
          Text(
            role,
            style: TextStyle(
              fontSize: 12,
              color: isDark
                  ? AppColors.textSecondaryDark
                  : AppColors.textSecondaryLight,
            ),
          ),
        ],
      ),
    );
  }
}
