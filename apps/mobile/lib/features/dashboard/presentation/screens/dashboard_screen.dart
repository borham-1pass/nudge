import 'package:flutter/material.dart';
import 'package:flutter_animate/flutter_animate.dart';
import 'package:lottie/lottie.dart';
import 'package:fl_chart/fl_chart.dart';

import '../../../../core/theme/app_theme.dart';
import '../../../../shared/widgets/nudge_card.dart';
import '../../../../shared/widgets/stat_tile.dart';

class DashboardScreen extends StatefulWidget {
  const DashboardScreen({super.key});

  @override
  State<DashboardScreen> createState() => _DashboardScreenState();
}

class _DashboardScreenState extends State<DashboardScreen> {
  int _selectedPeriod = 0;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: NudgeColors.darkBg,
      body: CustomScrollView(
        physics: const BouncingScrollPhysics(),
        slivers: [
          _buildAppBar(context),
          SliverPadding(
            padding: const EdgeInsets.all(NudgeSpacing.md),
            sliver: SliverList(
              delegate: SliverChildListDelegate([
                _buildPeriodSelector(),
                const SizedBox(height: NudgeSpacing.md),
                _buildStatsGrid(),
                const SizedBox(height: NudgeSpacing.lg),
                _buildRevenueChart(),
                const SizedBox(height: NudgeSpacing.lg),
                _buildTodayBookings(),
                const SizedBox(height: NudgeSpacing.lg),
                _buildQuickActions(context),
                const SizedBox(height: NudgeSpacing.xxl),
              ]),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildAppBar(BuildContext context) {
    return SliverAppBar(
      pinned:          false,
      floating:        true,
      backgroundColor: NudgeColors.darkBg,
      expandedHeight:  120,
      flexibleSpace:   FlexibleSpaceBar(
        background: Container(
          padding: const EdgeInsets.fromLTRB(20, 60, 20, 16),
          child: Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                mainAxisAlignment: MainAxisAlignment.end,
                children: [
                  Text('صباح الخير 👋', style: Theme.of(context).textTheme.bodyMedium),
                  Text('نادي القوة', style: Theme.of(context).textTheme.headlineMedium),
                ]
                    .animate(interval: 100.ms)
                    .fadeIn(duration: 400.ms)
                    .slideX(begin: 0.2),
              ),
              Row(
                children: [
                  // Live dot
                  Container(
                    padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 5),
                    decoration: BoxDecoration(
                      color: NudgeColors.success.withOpacity(0.1),
                      borderRadius: BorderRadius.circular(NudgeRadius.full),
                      border: Border.all(color: NudgeColors.success.withOpacity(0.3)),
                    ),
                    child: Row(
                      children: [
                        Container(
                          width: 6, height: 6,
                          decoration: BoxDecoration(
                            color: NudgeColors.success,
                            shape: BoxShape.circle,
                          ),
                        )
                            .animate(onPlay: (c) => c.repeat())
                            .fadeIn(duration: 600.ms)
                            .then()
                            .fadeOut(duration: 600.ms),
                        const SizedBox(width: 5),
                        const Text('مباشر', style: TextStyle(color: NudgeColors.success, fontSize: 11, fontWeight: FontWeight.w600)),
                      ],
                    ),
                  ),
                  const SizedBox(width: 10),
                  // Notification bell
                  GestureDetector(
                    child: Container(
                      width: 40, height: 40,
                      decoration: BoxDecoration(
                        color: NudgeColors.darkSurface2,
                        borderRadius: BorderRadius.circular(NudgeRadius.md),
                        border: Border.all(color: NudgeColors.darkBorder),
                      ),
                      child: const Icon(Icons.notifications_outlined, color: Colors.white, size: 20),
                    ),
                  ),
                ],
              ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildPeriodSelector() {
    final periods = ['اليوم', 'هذا الأسبوع', 'هذا الشهر'];
    return Container(
      padding: const EdgeInsets.all(4),
      decoration: BoxDecoration(
        color:        NudgeColors.darkSurface2,
        borderRadius: BorderRadius.circular(NudgeRadius.lg),
        border:       Border.all(color: NudgeColors.darkBorder),
      ),
      child: Row(
        children: List.generate(periods.length, (i) {
          final selected = i == _selectedPeriod;
          return Expanded(
            child: GestureDetector(
              onTap: () => setState(() => _selectedPeriod = i),
              child: AnimatedContainer(
                duration: const Duration(milliseconds: 200),
                curve: Curves.easeInOut,
                padding: const EdgeInsets.symmetric(vertical: 9),
                decoration: BoxDecoration(
                  color:        selected ? NudgeColors.primary600 : Colors.transparent,
                  borderRadius: BorderRadius.circular(NudgeRadius.md),
                  boxShadow: selected ? [
                    BoxShadow(color: NudgeColors.primary500.withOpacity(0.4), blurRadius: 12),
                  ] : null,
                ),
                child: Text(
                  periods[i],
                  textAlign: TextAlign.center,
                  style: TextStyle(
                    color:      selected ? Colors.white : NudgeColors.neutral400,
                    fontSize:   13,
                    fontWeight: selected ? FontWeight.w700 : FontWeight.w400,
                  ),
                ),
              ),
            ),
          );
        }),
      ),
    ).animate().fadeIn(duration: 400.ms, delay: 100.ms);
  }

  Widget _buildStatsGrid() {
    final stats = [
      StatData(label: 'الحجوزات', value: '24', sub: '+5 من أمس', icon: Icons.calendar_today_rounded, color: NudgeColors.primary500),
      StatData(label: 'الإيرادات', value: '3,240', sub: '↑ 34%', icon: Icons.attach_money_rounded, color: NudgeColors.accent400, isSar: true),
      StatData(label: 'الاشتراكات', value: '187', sub: '12 تجديد قريب', icon: Icons.card_membership_rounded, color: Color(0xFFA78BFA)),
      StatData(label: 'العملاء', value: '342', sub: '8 جدد', icon: Icons.people_rounded, color: NudgeColors.info),
    ];

    return GridView.builder(
      shrinkWrap: true,
      physics:    const NeverScrollableScrollPhysics(),
      gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
        crossAxisCount:  2,
        crossAxisSpacing: 10,
        mainAxisSpacing:  10,
        childAspectRatio: 1.5,
      ),
      itemCount: stats.length,
      itemBuilder: (ctx, i) => StatTile(data: stats[i])
          .animate(delay: Duration(milliseconds: 100 + i * 80))
          .fadeIn(duration: 400.ms)
          .slideY(begin: 0.3),
    );
  }

  Widget _buildRevenueChart() {
    return NudgeCard(
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Text('الإيرادات', style: Theme.of(context).textTheme.titleLarge),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                decoration: BoxDecoration(
                  color: NudgeColors.accent400.withOpacity(0.1),
                  borderRadius: BorderRadius.circular(NudgeRadius.full),
                  border: Border.all(color: NudgeColors.accent400.withOpacity(0.3)),
                ),
                child: const Text('آخر 7 أيام', style: TextStyle(color: NudgeColors.accent400, fontSize: 11, fontWeight: FontWeight.w600)),
              ),
            ],
          ),
          const SizedBox(height: 4),
          const Text('SAR 22,680', style: TextStyle(fontSize: 28, fontWeight: FontWeight.w900, color: Colors.white)),
          const Text('↑ 18% عن الأسبوع الماضي', style: TextStyle(color: NudgeColors.success, fontSize: 12)),
          const SizedBox(height: 20),
          SizedBox(
            height: 120,
            child: BarChart(
              BarChartData(
                alignment:    BarChartAlignment.spaceAround,
                maxY:         100,
                barTouchData: BarTouchData(enabled: true),
                titlesData: FlTitlesData(
                  show: true,
                  bottomTitles: AxisTitles(sideTitles: SideTitles(
                    showTitles: true,
                    getTitlesWidget: (val, meta) {
                      const days = ['أح', 'إث', 'ث', 'أر', 'خ', 'ج', 'س'];
                      return Text(days[val.toInt() % 7], style: const TextStyle(color: NudgeColors.neutral500, fontSize: 10));
                    },
                  )),
                  leftTitles:   AxisTitles(sideTitles: SideTitles(showTitles: false)),
                  topTitles:    AxisTitles(sideTitles: SideTitles(showTitles: false)),
                  rightTitles:  AxisTitles(sideTitles: SideTitles(showTitles: false)),
                ),
                gridData:     FlGridData(show: false),
                borderData:   FlBorderData(show: false),
                barGroups:    [35, 58, 45, 72, 60, 88, 95].asMap().entries.map((e) {
                  final isLast = e.key == 6;
                  return BarChartGroupData(
                    x: e.key,
                    barRods: [
                      BarChartRodData(
                        toY:           e.value.toDouble(),
                        width:         18,
                        borderRadius:  BorderRadius.circular(6),
                        gradient:      isLast
                            ? const LinearGradient(
                                colors: [NudgeColors.primary400, NudgeColors.primary600],
                                begin: Alignment.topCenter,
                                end:   Alignment.bottomCenter,
                              )
                            : null,
                        color: isLast ? null : NudgeColors.primary500.withOpacity(0.25),
                      ),
                    ],
                  );
                }).toList(),
              ),
              swapAnimationDuration: const Duration(milliseconds: 600),
              swapAnimationCurve:    Curves.easeInOutCubic,
            ),
          ),
        ],
      ),
    ).animate(delay: 300.ms).fadeIn(duration: 400.ms).slideY(begin: 0.2);
  }

  Widget _buildTodayBookings() {
    final bookings = [
      BookingPreview(name: 'محمد العتيبي', service: 'تدريب شخصي', time: '10:00 ص', status: 'confirmed'),
      BookingPreview(name: 'سارة الغامدي', service: 'بيلاتس جماعي', time: '11:30 ص', status: 'pending'),
      BookingPreview(name: 'فهد الحربي', service: 'تدليك رياضي', time: '02:00 م', status: 'confirmed'),
      BookingPreview(name: 'ليلى المنصور', service: 'تدريب شخصي', time: '04:00 م', status: 'confirmed'),
    ];

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Text('حجوزات اليوم', style: Theme.of(context).textTheme.titleLarge),
            TextButton(
              onPressed: () {},
              child: const Text('عرض الكل', style: TextStyle(color: NudgeColors.primary400, fontSize: 13)),
            ),
          ],
        ),
        const SizedBox(height: 10),
        ...bookings.asMap().entries.map((e) => _buildBookingItem(e.value)
            .animate(delay: Duration(milliseconds: 400 + e.key * 80))
            .fadeIn(duration: 350.ms)
            .slideX(begin: 0.2)),
      ],
    );
  }

  Widget _buildBookingItem(BookingPreview b) {
    final isConfirmed = b.status == 'confirmed';
    return Container(
      margin:  const EdgeInsets.only(bottom: 8),
      padding: const EdgeInsets.all(14),
      decoration: BoxDecoration(
        color:        NudgeColors.darkSurface1,
        borderRadius: BorderRadius.circular(NudgeRadius.lg),
        border:       Border.all(color: NudgeColors.darkBorder),
      ),
      child: Row(
        children: [
          Container(
            width: 40, height: 40,
            decoration: BoxDecoration(
              color:        NudgeColors.primary500.withOpacity(0.1),
              borderRadius: BorderRadius.circular(NudgeRadius.md),
            ),
            child: Center(
              child: Text(b.name[0], style: const TextStyle(color: NudgeColors.primary400, fontWeight: FontWeight.w700, fontSize: 16)),
            ),
          ),
          const SizedBox(width: 12),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(b.name, style: const TextStyle(color: Colors.white, fontWeight: FontWeight.w600, fontSize: 14)),
                Text(b.service, style: const TextStyle(color: NudgeColors.neutral400, fontSize: 12)),
              ],
            ),
          ),
          Column(
            crossAxisAlignment: CrossAxisAlignment.end,
            children: [
              Text(b.time, style: const TextStyle(color: NudgeColors.neutral300, fontSize: 13)),
              const SizedBox(height: 3),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 2),
                decoration: BoxDecoration(
                  color:        isConfirmed
                      ? NudgeColors.accent400.withOpacity(0.1)
                      : NudgeColors.warning.withOpacity(0.1),
                  borderRadius: BorderRadius.circular(NudgeRadius.full),
                ),
                child: Text(
                  isConfirmed ? 'مؤكد' : 'معلق',
                  style: TextStyle(
                    color:      isConfirmed ? NudgeColors.accent400 : NudgeColors.warning,
                    fontSize:   10,
                    fontWeight: FontWeight.w700,
                  ),
                ),
              ),
            ],
          ),
        ],
      ),
    );
  }

  Widget _buildQuickActions(BuildContext context) {
    final actions = [
      QuickAction(icon: Icons.add_circle_outline_rounded,  label: 'حجز جديد',   color: NudgeColors.primary500),
      QuickAction(icon: Icons.person_add_outlined,         label: 'عميل جديد',  color: NudgeColors.accent400),
      QuickAction(icon: Icons.card_membership_outlined,    label: 'اشتراك جديد',color: Color(0xFFA78BFA)),
      QuickAction(icon: Icons.qr_code_scanner_rounded,     label: 'مسح QR',     color: NudgeColors.info),
    ];

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text('إجراءات سريعة', style: Theme.of(context).textTheme.titleLarge),
        const SizedBox(height: 12),
        Row(
          children: actions.asMap().entries.map((e) {
            final a = e.value;
            return Expanded(
              child: GestureDetector(
                child: Container(
                  margin: EdgeInsets.only(left: e.key < actions.length - 1 ? 8 : 0),
                  padding: const EdgeInsets.symmetric(vertical: 14),
                  decoration: BoxDecoration(
                    color:        a.color.withOpacity(0.08),
                    borderRadius: BorderRadius.circular(NudgeRadius.lg),
                    border:       Border.all(color: a.color.withOpacity(0.2)),
                  ),
                  child: Column(
                    children: [
                      Icon(a.icon, color: a.color, size: 22),
                      const SizedBox(height: 5),
                      Text(a.label, textAlign: TextAlign.center, style: TextStyle(color: a.color, fontSize: 11, fontWeight: FontWeight.w600)),
                    ],
                  ),
                ),
              )
                  .animate(delay: Duration(milliseconds: 600 + e.key * 60))
                  .fadeIn(duration: 350.ms)
                  .scale(begin: const Offset(0.8, 0.8)),
            );
          }).toList(),
        ),
      ],
    );
  }
}

// Data classes
class StatData {
  final String label, value, sub;
  final IconData icon;
  final Color color;
  final bool isSar;
  StatData({required this.label, required this.value, required this.sub, required this.icon, required this.color, this.isSar = false});
}

class BookingPreview {
  final String name, service, time, status;
  BookingPreview({required this.name, required this.service, required this.time, required this.status});
}

class QuickAction {
  final IconData icon;
  final String label;
  final Color color;
  QuickAction({required this.icon, required this.label, required this.color});
}
