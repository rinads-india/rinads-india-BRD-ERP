import 'package:brd_one_core/brd_one_core.dart';
import 'package:brd_one_ui/brd_one_ui.dart';
import 'package:flutter/material.dart';

void main() {
  runApp(const BrdSalesApp());
}

class BrdSalesApp extends StatelessWidget {
  const BrdSalesApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'BRD ONE Sales',
      theme: BrdTheme.light(),
      darkTheme: BrdTheme.dark(),
      home: const SalesHomePage(),
    );
  }
}

class SalesHomePage extends StatelessWidget {
  const SalesHomePage({super.key});

  @override
  Widget build(BuildContext context) {
    final env = ApiEnv.fromDartDefine();
    return BrdAppScaffold(
      title: 'Sales cockpit',
      body: ListView(
        children: [
          Text(
            'Lead, enquiry, booking, and pipeline workflows.',
            style: Theme.of(context).textTheme.headlineMedium,
          ),
          const SizedBox(height: 20),
          const BrdKpiTile(
              label: 'Hot leads', value: '42', delta: '+8 since yesterday'),
          const SizedBox(height: 12),
          const BrdKpiTile(
              label: 'Pipeline bookings',
              value: '18',
              delta: '6 pending allocation'),
          const SizedBox(height: 20),
          BrdCard(child: Text('API base: ${env.baseUrl}')),
        ],
      ),
    );
  }
}
