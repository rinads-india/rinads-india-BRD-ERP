import 'package:brd_one_core/brd_one_core.dart';
import 'package:brd_one_ui/brd_one_ui.dart';
import 'package:flutter/material.dart';

void main() {
  runApp(const BrdCustomerApp());
}

class BrdCustomerApp extends StatelessWidget {
  const BrdCustomerApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'BRD ONE Customer',
      theme: BrdTheme.light(),
      darkTheme: BrdTheme.dark(),
      home: const CustomerHomePage(),
    );
  }
}

class CustomerHomePage extends StatelessWidget {
  const CustomerHomePage({super.key});

  @override
  Widget build(BuildContext context) {
    final env = ApiEnv.fromDartDefine();
    return BrdAppScaffold(
      title: 'Customer garage',
      body: ListView(
        children: [
          Text(
            'Bookings, service visits, complaints, and delivery updates.',
            style: Theme.of(context).textTheme.headlineMedium,
          ),
          const SizedBox(height: 20),
          const BrdStatusChip(label: 'booking verification'),
          const SizedBox(height: 12),
          const BrdEmptyState(
            title: 'No open service requests',
            message:
                'New service bookings and complaint updates will appear here.',
          ),
          const SizedBox(height: 20),
          BrdCard(child: Text('API base: ${env.baseUrl}')),
        ],
      ),
    );
  }
}
