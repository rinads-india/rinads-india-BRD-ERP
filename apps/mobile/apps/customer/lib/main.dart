import 'package:brd_one_core/brd_one_core.dart';
import 'package:brd_one_ui/brd_one_ui.dart';
import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import 'package:provider/provider.dart';

void main() => runApp(const BrdCustomerApp());

class BrdCustomerApp extends StatelessWidget {
  const BrdCustomerApp({super.key});
  @override
  Widget build(BuildContext context) => MultiProvider(
          providers: [
            ChangeNotifierProvider(create: (_) => AuthController()),
            Provider(create: (_) => BrdOneApiClient())
          ],
          child: MaterialApp.router(
              title: 'BRD ONE Customer',
              theme: brdOneTheme(),
              routerConfig: _r));
}

final _r = GoRouter(initialLocation: '/login', routes: [
  GoRoute(path: '/', redirect: (_, __) => '/login'),
  GoRoute(
      path: '/login',
      builder: (_, __) => Scaffold(
              body: BrdScreen(title: 'Customer login', children: [
            const TextField(
                decoration: InputDecoration(labelText: 'Phone or email')),
            FilledButton(
                onPressed: () => _.go('/status'),
                child: const Text('Open customer portal'))
          ]))),
  ShellRoute(builder: (_, __, child) => _Shell(child: child), routes: [
    GoRoute(path: '/status', builder: (_, __) => const _Status()),
    GoRoute(path: '/documents', builder: (_, __) => const _Docs()),
    GoRoute(
        path: '/service',
        builder: (_, __) => const BrdScreen(
            title: 'Service booking CTA',
            children: [Text('Book your next service slot.')])),
    GoRoute(
        path: '/nps',
        builder: (_, __) =>
            const BrdScreen(title: 'NPS survey form', children: [
              TextField(decoration: InputDecoration(labelText: 'Tell us why'))
            ])),
    GoRoute(path: '/complaints', builder: (_, __) => const _Complaints())
  ])
]);

class _Shell extends StatelessWidget {
  const _Shell({required this.child});
  final Widget child;
  static const tabs = [
    ['/status', 'Booking'],
    ['/documents', 'Docs'],
    ['/service', 'Service'],
    ['/nps', 'NPS'],
    ['/complaints', 'Care']
  ];
  @override
  Widget build(BuildContext context) {
    final p = GoRouterState.of(context).uri.path;
    final i = tabs.indexWhere((t) => p == t[0]);
    return Scaffold(
        appBar: AppBar(title: const Text('BRD ONE Customer')),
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

class _Status extends StatelessWidget {
  const _Status();
  @override
  Widget build(BuildContext context) =>
      BrdScreen(title: 'My Booking status', children: [
        FutureBuilder<BookingSummary>(
            future:
                context.read<BrdOneApiClient>().fetchCustomerBookingStatus(),
            builder: (_, s) => s.hasData
                ? BrdStageChips(
                    stages: bookingPipelineStages, currentStage: s.data!.stage)
                : const CircularProgressIndicator())
      ]);
}

class _Docs extends StatelessWidget {
  const _Docs();
  @override
  Widget build(BuildContext context) =>
      BrdScreen(title: 'Documents', children: [
        FutureBuilder<List<DocumentItem>>(
            future: context.read<BrdOneApiClient>().fetchCustomerDocuments(),
            builder: (_, s) => s.hasData
                ? Column(children: [
                    for (final d in s.data!)
                      ListTile(title: Text(d.name), subtitle: Text(d.status))
                  ])
                : const CircularProgressIndicator())
      ]);
}

class _Complaints extends StatelessWidget {
  const _Complaints();
  @override
  Widget build(BuildContext context) =>
      BrdScreen(title: 'Complaints', children: [
        FutureBuilder<List<ComplaintItem>>(
            future: context.read<BrdOneApiClient>().fetchComplaints(),
            builder: (_, s) => s.hasData
                ? Column(children: [
                    for (final c in s.data!)
                      ListTile(title: Text(c.subject), subtitle: Text(c.status))
                  ])
                : const CircularProgressIndicator())
      ]);
}
