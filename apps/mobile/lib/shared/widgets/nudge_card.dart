import 'package:flutter/material.dart';
import '../../core/theme/app_theme.dart';
import '../../../features/dashboard/presentation/screens/dashboard_screen.dart';

// ─────────────────────────────────────────
// NUDGE CARD — standard dark card
// ─────────────────────────────────────────
class NudgeCard extends StatelessWidget {
  final Widget child;
  final EdgeInsetsGeometry? padding;
  final VoidCallback? onTap;
  final bool glowing;

  const NudgeCard({
    super.key,
    required this.child,
    this.padding,
    this.onTap,
    this.glowing = false,
  });

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: onTap,
      child: AnimatedContainer(
        duration: const Duration(milliseconds: 200),
        padding:  padding ?? const EdgeInsets.all(NudgeSpacing.md),
        decoration: BoxDecoration(
          color:        NudgeColors.darkSurface1,
          borderRadius: BorderRadius.circular(NudgeRadius.xl),
          border:       Border.all(
            color: glowing
                ? NudgeColors.primary500.withOpacity(0.4)
                : NudgeColors.darkBorder,
          ),
          boxShadow: glowing
              ? [BoxShadow(color: NudgeColors.primary500.withOpacity(0.2), blurRadius: 24)]
              : [const BoxShadow(color: Colors.black26, blurRadius: 8, offset: Offset(0, 2))],
        ),
        child: child,
      ),
    );
  }
}

// ─────────────────────────────────────────
// STAT TILE — dashboard stat card
// ─────────────────────────────────────────
class StatTile extends StatelessWidget {
  final StatData data;
  const StatTile({super.key, required this.data});

  @override
  Widget build(BuildContext context) {
    return Container(
      padding:    const EdgeInsets.all(14),
      decoration: BoxDecoration(
        color:        data.color.withOpacity(0.07),
        borderRadius: BorderRadius.circular(NudgeRadius.xl),
        border:       Border.all(color: data.color.withOpacity(0.2)),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        mainAxisAlignment:  MainAxisAlignment.spaceBetween,
        children: [
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Icon(data.icon, color: data.color, size: 20),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 7, vertical: 3),
                decoration: BoxDecoration(
                  color:        data.color.withOpacity(0.12),
                  borderRadius: BorderRadius.circular(NudgeRadius.full),
                ),
                child: Text(
                  data.sub,
                  style: TextStyle(color: data.color, fontSize: 9, fontWeight: FontWeight.w700),
                ),
              ),
            ],
          ),
          Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                children: [
                  if (data.isSar)
                    Text('SAR ', style: TextStyle(color: data.color, fontSize: 11, fontWeight: FontWeight.w600)),
                  Text(
                    data.value,
                    style: const TextStyle(color: Colors.white, fontSize: 22, fontWeight: FontWeight.w900),
                  ),
                ],
              ),
              Text(data.label, style: const TextStyle(color: NudgeColors.neutral500, fontSize: 11)),
            ],
          ),
        ],
      ),
    );
  }
}
