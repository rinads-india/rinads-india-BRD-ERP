import 'package:brd_one_core/brd_one_core.dart';
import 'package:brd_one_ui/brd_one_ui.dart';
import 'package:flutter/material.dart';

void main() {
  runApp(const BrdWorkshopApp());
}

class BrdWorkshopApp extends StatelessWidget {
  const BrdWorkshopApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'BRD ONE Workshop',
      theme: BrdTheme.light(),
      darkTheme: BrdTheme.dark(),
      home: const WorkshopHomePage(),
    );
  }
}

class WorkshopHomePage extends StatelessWidget {
  const WorkshopHomePage({super.key});

  @override
  Widget build(BuildContext context) {
    final env = ApiEnv.fromDartDefine();
    return BrdAppScaffold(
      title: 'Workshop control',
      body: ListView(
        children: [
          Text(
            'Appointments, job cards, bays, and warranty queues.',
            style: Theme.of(context).textTheme.headlineMedium,
          ),
          const SizedBox(height: 20),
          const BrdKpiTile(
              label: 'Open job cards', value: '31', delta: '9 awaiting parts'),
          const SizedBox(height: 12),
          const BrdKpiTile(
              label: 'Bay utilization',
              value: '84%',
              delta: 'Peak load until 4 PM'),
          const SizedBox(height: 20),
          BrdCard(child: Text('API base: ${env.baseUrl}')),
        ],
      ),
    );
  }
}
