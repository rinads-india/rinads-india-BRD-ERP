import 'package:brd_one_core/brd_one_core.dart';
import 'package:brd_one_ui/brd_one_ui.dart';
import 'package:flutter/material.dart';

void main() {
  runApp(const BrdManagerApp());
}

class BrdManagerApp extends StatelessWidget {
  const BrdManagerApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'BRD ONE Manager',
      theme: BrdTheme.light(),
      darkTheme: BrdTheme.dark(),
      home: const ManagerHomePage(),
    );
  }
}

class ManagerHomePage extends StatelessWidget {
  const ManagerHomePage({super.key});

  @override
  Widget build(BuildContext context) {
    final env = ApiEnv.fromDartDefine();
    return BrdAppScaffold(
      title: 'Manager command',
      body: ListView(
        children: [
          Text(
            'Branch KPIs, AI signals, staff visibility, and escalations.',
            style: Theme.of(context).textTheme.headlineMedium,
          ),
          const SizedBox(height: 20),
          const BrdKpiTile(
              label: 'Retail forecast', value: '126', delta: '+12% vs plan'),
          const SizedBox(height: 12),
          const BrdKpiTile(
              label: 'Critical alerts',
              value: '3',
              delta: '2 workshop, 1 sales'),
          const SizedBox(height: 20),
          BrdCard(child: Text('API base: ${env.baseUrl}')),
        ],
      ),
    );
  }
}
