import 'package:brd_one_core/brd_one_core.dart';
import 'package:brd_one_ui/brd_one_ui.dart';
import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import 'package:provider/provider.dart';

void main() => runApp(const BrdManagerApp());

class BrdManagerApp extends StatelessWidget {
  const BrdManagerApp({super.key});
  @override
  Widget build(BuildContext context) => Provider(
      create: (_) => BrdOneApiClient(),
      child: MaterialApp.router(
          title: 'BRD ONE Manager', theme: brdOneTheme(), routerConfig: _r));
}

final _r = GoRouter(initialLocation: '/command', routes: [
  GoRoute(path: '/', redirect: (_, __) => '/command'),
  ShellRoute(builder: (_, __, child) => _Shell(child: child), routes: [
    GoRoute(path: '/command', builder: (_, __) => const _Kpis()),
    GoRoute(path: '/approvals', builder: (_, __) => const _Approvals()),
    GoRoute(path: '/team', builder: (_, __) => const _Team()),
    GoRoute(path: '/insights', builder: (_, __) => const _Insights())
  ])
]);

class _Shell extends StatelessWidget {
  const _Shell({required this.child});
  final Widget child;
  static const tabs = [
    ['/command', 'KPIs'],
    ['/approvals', 'Approvals'],
    ['/team', 'Team'],
    ['/insights', 'AI']
  ];
  @override
  Widget build(BuildContext context) {
    final p = GoRouterState.of(context).uri.path;
    final i = tabs.indexWhere((t) => p == t[0]);
    return Scaffold(
        appBar: AppBar(title: const Text('BRD ONE Manager')),
        body: child,
        bottomNavigationBar: NavigationBar(
            selectedIndex: i < 0 ? 0 : i,
            onDestinationSelected: (x) => context.go(tabs[x][0]),
            destinations: [
              for (final t in tabs)
                NavigationDestination(
                    icon: const Icon(Icons.circle_outlined), label: t[1])
            ]));
  }
}

class _Kpis extends StatelessWidget {
  const _Kpis();
  @override
  Widget build(BuildContext context) =>
      BrdScreen(title: 'Command KPIs', children: [
        FutureBuilder<List<KpiMetric>>(
            future: context.read<BrdOneApiClient>().fetchManagerKpis(),
            builder: (_, s) => s.hasData
                ? BrdKpiGrid(children: [
                    for (final k in s.data!)
                      BrdKpiCard(
                          label: k.label,
                          value: k.value,
                          detail: k.detail,
                          trend: k.trend)
                  ])
                : const CircularProgressIndicator())
      ]);
}

class _Approvals extends StatelessWidget {
  const _Approvals();
  @override
  Widget build(BuildContext context) =>
      BrdScreen(title: 'Approvals inbox', children: [
        FutureBuilder<List<ApprovalItem>>(
            future: context.read<BrdOneApiClient>().fetchApprovals(),
            builder: (_, s) => s.hasData
                ? Column(children: [
                    for (final a in s.data!)
                      ListTile(title: Text(a.title), subtitle: Text(a.sla))
                  ])
                : const CircularProgressIndicator())
      ]);
}

class _Team extends StatelessWidget {
  const _Team();
  @override
  Widget build(BuildContext context) =>
      BrdScreen(title: 'Team scorecards', children: [
        FutureBuilder<List<TeamScore>>(
            future: context.read<BrdOneApiClient>().fetchTeamScores(),
            builder: (_, s) => s.hasData
                ? Column(children: [
                    for (final m in s.data!)
                      ListTile(title: Text(m.name), subtitle: Text(m.focus))
                  ])
                : const CircularProgressIndicator())
      ]);
}

class _Insights extends StatelessWidget {
  const _Insights();
  @override
  Widget build(BuildContext context) =>
      BrdScreen(title: 'AI insights', children: [
        FutureBuilder<List<AiInsight>>(
            future: context.read<BrdOneApiClient>().fetchAiInsights(),
            builder: (_, s) => s.hasData
                ? Column(children: [
                    for (final i in s.data!)
                      ListTile(title: Text(i.title), subtitle: Text(i.summary))
                  ])
                : const CircularProgressIndicator())
      ]);
}
