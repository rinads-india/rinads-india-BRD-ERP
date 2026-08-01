import 'package:brd_one_customer_app/main.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  testWidgets('pumps BRD ONE Customer app', (tester) async {
    await tester.pumpWidget(const BrdCustomerApp());
    expect(find.text('BRD ONE Customer'), findsWidgets);
  });
}
