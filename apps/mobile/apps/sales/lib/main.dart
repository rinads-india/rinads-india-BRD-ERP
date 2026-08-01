import 'package:brd_one_core/brd_one_core.dart';
import 'package:brd_one_ui/brd_one_ui.dart';
import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import 'package:provider/provider.dart';

void main() => runApp(const BrdSalesApp());

class BrdSalesApp extends StatelessWidget {
  const BrdSalesApp({super.key});
  @override
  Widget build(BuildContext context) => MultiProvider(
          providers: [
            ChangeNotifierProvider(create: (_) => AuthController()),
            Provider(
                create: (_) =>
                    BrdOneApiClient(failOnceOperations: const {'sales.kpis'}))
          ],
          child: MaterialApp.router(
              title: 'BRD ONE Sales', theme: brdOneTheme(), routerConfig: _r));
}

final _r = GoRouter(initialLocation: '/splash', routes: [
  GoRoute(path: '/', redirect: (_, __) => '/splash'),
  GoRoute(path: '/splash', builder: (_, __) => const _Splash()),
  GoRoute(path: '/login', builder: (_, __) => const _Login()),
  GoRoute(path: '/mfa', builder: (_, __) => const _Mfa()),
  ShellRoute(builder: (_, __, child) => _Shell(child: child), routes: [
    GoRoute(path: '/dashboard', builder: (_, __) => const _Dashboard()),
    GoRoute(path: '/leads', builder: (_, __) => const _Leads()),
    GoRoute(
        path: '/leads/:id',
        builder: (_, s) => _Lead(id: s.pathParameters['id']!)),
    GoRoute(path: '/bookings', builder: (_, __) => const _Bookings()),
    GoRoute(
        path: '/bookings/:id',
        builder: (_, s) => _Booking(id: s.pathParameters['id']!)),
    GoRoute(path: '/pipeline', builder: (_, __) => const _Pipeline()),
    GoRoute(path: '/more', builder: (_, __) => const _More())
  ])
]);

class _Splash extends StatefulWidget {
  const _Splash();
  @override
  State<_Splash> createState() => _SplashState();
}

class _SplashState extends State<_Splash> {
  @override
  void initState() {
    super.initState();
    Future<void>.delayed(const Duration(milliseconds: 50), () {
      if (mounted) context.go('/login');
    });
  }

  @override
  Widget build(BuildContext context) => const Scaffold(
      body: Center(
          child: BrdBrandHeader(
              brand: 'BRD ONE Sales',
              subtitle: 'Pipeline-first mobility for showroom executives.')));
}

class _Login extends StatelessWidget {
  const _Login();
  @override
  Widget build(BuildContext context) => Scaffold(
          body: BrdScreen(title: 'Sign in', children: [
        const TextField(decoration: InputDecoration(labelText: 'Tenant')),
        const TextField(decoration: InputDecoration(labelText: 'Email')),
        const TextField(
            obscureText: true,
            decoration: InputDecoration(labelText: 'Password')),
        FilledButton(
            onPressed: () {
              context.read<AuthController>().beginPasswordSignIn(
                  tenant: 'demo', email: 'sales@brdone.in', password: 'demo');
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
        const TextField(decoration: InputDecoration(labelText: 'MFA code')),
        FilledButton(
            onPressed: () {
              context.read<AuthController>().verifyMfa('123456');
              context.go('/dashboard');
            },
            child: const Text('Open Sales workspace'))
      ]));
}

class _Shell extends StatelessWidget {
  const _Shell({required this.child});
  final Widget child;
  static const tabs = [
    ['/dashboard', 'Dashboard'],
    ['/leads', 'Leads'],
    ['/bookings', 'Bookings'],
    ['/pipeline', 'Pipeline'],
    ['/more', 'More']
  ];
  @override
  Widget build(BuildContext context) {
    final path = GoRouterState.of(context).uri.path;
    final i = tabs.indexWhere((t) => path.startsWith(t[0]));
    return Scaffold(
        appBar: AppBar(title: const Text('BRD ONE Sales')),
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

class _Dashboard extends StatefulWidget {
  const _Dashboard();
  @override
  State<_Dashboard> createState() => _DashboardState();
}

class _DashboardState extends State<_Dashboard> {
  late Future<List<KpiMetric>> f;
  @override
  void initState() {
    super.initState();
    f = context.read<BrdOneApiClient>().fetchSalesKpis();
  }

  void retry() =>
      setState(() => f = context.read<BrdOneApiClient>().fetchSalesKpis());
  @override
  Widget build(BuildContext context) =>
      BrdScreen(title: 'Dashboard', children: [
        const BrdBrandHeader(
            brand: 'BRD ONE Sales', subtitle: 'KPIs and exceptions.'),
        FutureBuilder<List<KpiMetric>>(
            future: f,
            builder: (_, s) {
              if (s.hasError) {
                final e = s.error;
                return BrdErrorPanel(
                    title: 'Unable to load Sales KPIs',
                    message: '$e',
                    code: e is ApiException ? e.code ?? 'API' : 'ERR',
                    correlationId: e is ApiException ? '${e.details}' : 'local',
                    onRetry: retry);
              }
              if (!s.hasData) return const CircularProgressIndicator();
              return BrdKpiGrid(children: [
                for (final k in s.data!)
                  BrdKpiCard(
                      label: k.label,
                      value: k.value,
                      detail: k.detail,
                      trend: k.trend)
              ]);
            })
      ]);
}

class _Leads extends StatelessWidget {
  const _Leads();
  @override
  Widget build(BuildContext context) => BrdScreen(title: 'Leads', children: [
        FutureBuilder<List<LeadSummary>>(
            future: context.read<BrdOneApiClient>().fetchSalesLeads(),
            builder: (context, s) => s.hasData
                ? Column(children: [
                    for (final l in s.data!)
                      ListTile(
                          title: Text(l.name),
                          subtitle: Text(l.nextAction),
                          onTap: () => context.push('/leads/${l.id}'))
                  ])
                : const CircularProgressIndicator())
      ]);
}

class _Lead extends StatelessWidget {
  const _Lead({required this.id});
  final String id;
  @override
  Widget build(BuildContext context) =>
      BrdScreen(title: 'Lead detail', children: [
        FutureBuilder<LeadSummary>(
            future: context.read<BrdOneApiClient>().fetchLeadDetail(id),
            builder: (_, s) => s.hasData
                ? BrdSection(
                    title: s.data!.name,
                    child: BrdDetailRow(
                        label: 'Next action', value: s.data!.nextAction))
                : const CircularProgressIndicator())
      ]);
}

class _Bookings extends StatelessWidget {
  const _Bookings();
  @override
  Widget build(BuildContext context) => BrdScreen(title: 'Bookings', children: [
        FutureBuilder<List<BookingSummary>>(
            future: context.read<BrdOneApiClient>().fetchSalesBookings(),
            builder: (context, s) => s.hasData
                ? Column(children: [
                    for (final b in s.data!)
                      ListTile(
                          title: Text(b.customer),
                          subtitle: Text(b.stage),
                          onTap: () => context.push('/bookings/${b.id}'))
                  ])
                : const CircularProgressIndicator())
      ]);
}

class _Booking extends StatelessWidget {
  const _Booking({required this.id});
  final String id;
  @override
  Widget build(BuildContext context) =>
      BrdScreen(title: 'Booking detail', children: [
        FutureBuilder<BookingSummary>(
            future: context.read<BrdOneApiClient>().fetchBookingDetail(id),
            builder: (_, s) => s.hasData
                ? BrdSection(
                    title: s.data!.id,
                    child: Stepper(
                        currentStep:
                            bookingPipelineStages.indexOf(s.data!.stage),
                        controlsBuilder: (_, __) => const SizedBox.shrink(),
                        steps: [
                          for (final st in bookingPipelineStages)
                            Step(title: Text(st), content: Text(st))
                        ]))
                : const CircularProgressIndicator())
      ]);
}

class _Pipeline extends StatelessWidget {
  const _Pipeline();
  @override
  Widget build(BuildContext context) =>
      const BrdScreen(title: 'Pipeline', children: [
        BrdStageChips(stages: bookingPipelineStages, currentStage: 'Clearance')
      ]);
}

class _More extends StatelessWidget {
  const _More();
  @override
  Widget build(BuildContext context) => const BrdScreen(
      title: 'More', children: [Text('Signed in and MFA verified')]);
}
