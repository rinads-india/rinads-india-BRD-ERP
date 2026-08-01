import 'package:brd_one_core/brd_one_core.dart';
import 'package:brd_one_ui/brd_one_ui.dart';
import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import 'package:provider/provider.dart';

void main() => runApp(const BrdWorkshopApp());

class BrdWorkshopApp extends StatelessWidget {
  const BrdWorkshopApp({super.key});
  @override
  Widget build(BuildContext context) => MultiProvider(
          providers: [
            ChangeNotifierProvider(create: (_) => AuthController()),
            Provider(create: (_) => BrdOneApiClient())
          ],
          child: MaterialApp.router(
              title: 'BRD ONE Workshop',
              theme: brdOneTheme(),
              routerConfig: _r));
}

final _r = GoRouter(initialLocation: '/login', routes: [
  GoRoute(path: '/', redirect: (_, __) => '/login'),
  GoRoute(path: '/login', builder: (_, __) => const _Login()),
  GoRoute(path: '/mfa', builder: (_, __) => const _Mfa()),
  ShellRoute(builder: (_, __, child) => _Shell(child: child), routes: [
    GoRoute(path: '/dashboard', builder: (_, __) => const _Dashboard()),
    GoRoute(path: '/appointments', builder: (_, __) => const _Appointments()),
    GoRoute(path: '/job-cards', builder: (_, __) => const _Jobs()),
    GoRoute(
        path: '/job-cards/:id',
        builder: (_, s) => _Job(id: s.pathParameters['id']!)),
    GoRoute(path: '/bays', builder: (_, __) => const _Bays())
  ])
]);

class _Login extends StatelessWidget {
  const _Login();
  @override
  Widget build(BuildContext context) => Scaffold(
          body: BrdScreen(title: 'Workshop sign in', children: [
        const TextField(decoration: InputDecoration(labelText: 'Email')),
        FilledButton(
            onPressed: () {
              context.go('/mfa');
            },
            child: const Text('Continue to MFA'))
      ]));
}

class _Mfa extends StatelessWidget {
  const _Mfa();
  @override
  Widget build(BuildContext context) => Scaffold(
          body: BrdScreen(title: 'Verify MFA', children: [
        FilledButton(
            onPressed: () => context.go('/dashboard'),
            child: const Text('Open Workshop'))
      ]));
}

class _Shell extends StatelessWidget {
  const _Shell({required this.child});
  final Widget child;
  static const tabs = [
    ['/dashboard', 'Dashboard'],
    ['/appointments', 'Appointments'],
    ['/job-cards', 'Job Cards'],
    ['/bays', 'Bays']
  ];
  @override
  Widget build(BuildContext context) {
    final p = GoRouterState.of(context).uri.path;
    final i = tabs.indexWhere((t) => p.startsWith(t[0]));
    return Scaffold(
        appBar: AppBar(title: const Text('BRD ONE Workshop')),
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

class _Dashboard extends StatelessWidget {
  const _Dashboard();
  @override
  Widget build(BuildContext context) =>
      BrdScreen(title: 'Dashboard', children: [
        const BrdBrandHeader(
            brand: 'BRD ONE Workshop', subtitle: 'Service operations.'),
        FutureBuilder<List<KpiMetric>>(
            future: context.read<BrdOneApiClient>().fetchWorkshopKpis(),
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

class _Appointments extends StatelessWidget {
  const _Appointments();
  @override
  Widget build(BuildContext context) =>
      BrdScreen(title: 'Appointments', children: [
        FutureBuilder<List<AppointmentSummary>>(
            future: context.read<BrdOneApiClient>().fetchAppointments(),
            builder: (_, s) => s.hasData
                ? Column(children: [
                    for (final a in s.data!)
                      ListTile(
                          title: Text(a.customer), subtitle: Text(a.status))
                  ])
                : const CircularProgressIndicator())
      ]);
}

class _Jobs extends StatelessWidget {
  const _Jobs();
  @override
  Widget build(BuildContext context) =>
      BrdScreen(title: 'Job Cards', children: [
        FutureBuilder<List<JobCardSummary>>(
            future: context.read<BrdOneApiClient>().fetchJobCards(),
            builder: (context, s) => s.hasData
                ? Column(children: [
                    for (final j in s.data!)
                      ListTile(
                          title: Text(j.id),
                          subtitle: Text(j.status),
                          onTap: () => context.push('/job-cards/${j.id}'))
                  ])
                : const CircularProgressIndicator())
      ]);
}

class _Job extends StatelessWidget {
  const _Job({required this.id});
  final String id;
  @override
  Widget build(BuildContext context) =>
      BrdScreen(title: 'Job card detail', children: [
        FutureBuilder<JobCardSummary>(
            future: context.read<BrdOneApiClient>().fetchJobCardDetail(id),
            builder: (_, s) => s.hasData
                ? Column(children: [
                    BrdSection(
                        title: 'Labour',
                        child: Text(s.data!.labour.join(', '))),
                    BrdSection(
                        title: 'Parts', child: Text(s.data!.parts.join(', ')))
                  ])
                : const CircularProgressIndicator())
      ]);
}

class _Bays extends StatelessWidget {
  const _Bays();
  @override
  Widget build(BuildContext context) => BrdScreen(title: 'Bays', children: [
        FutureBuilder<List<BaySummary>>(
            future: context.read<BrdOneApiClient>().fetchBays(),
            builder: (_, s) => s.hasData
                ? Column(children: [
                    for (final b in s.data!)
                      ListTile(title: Text(b.name), subtitle: Text(b.status))
                  ])
                : const CircularProgressIndicator())
      ]);
}
