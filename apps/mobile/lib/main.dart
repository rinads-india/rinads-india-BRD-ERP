import 'package:flutter/material.dart';

void main() {
  runApp(const BrdOneMobileApp());
}

class BrdOneMobileApp extends StatelessWidget {
  const BrdOneMobileApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'BRD ONE',
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: const Color(0xFF0B3D3A)),
        useMaterial3: true,
      ),
      home: const MobileShellPage(),
    );
  }
}

class MobileShellPage extends StatelessWidget {
  const MobileShellPage({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('BRD ONE Mobile')),
      body: const Padding(
        padding: EdgeInsets.all(24),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              'Dealer-grade mobility',
              style: TextStyle(fontSize: 28, fontWeight: FontWeight.w700),
            ),
            SizedBox(height: 12),
            Text(
              'This Flutter shell will consume the same shared BRD ONE API contracts used by the web portal.',
            ),
            SizedBox(height: 24),
            Card(
              child: ListTile(
                title: Text('Wave 1 scope'),
                subtitle: Text('Lead, enquiry, booking, stock, and customer-care workflows.'),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
