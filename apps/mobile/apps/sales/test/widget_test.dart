import 'package:brd_one_sales_app/main.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  testWidgets('pumps BRD ONE Sales app', (tester) async {
    await tester.pumpWidget(const BrdSalesApp());
    await tester.pump(const Duration(milliseconds: 60));
    expect(find.byType(BrdSalesApp), findsOneWidget);
  });
}
