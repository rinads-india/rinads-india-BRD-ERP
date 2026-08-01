import 'package:brd_one_manager_app/main.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  testWidgets('pumps BRD ONE Manager app', (tester) async {
    await tester.pumpWidget(const BrdManagerApp());
    expect(find.text('BRD ONE Manager'), findsWidgets);
  });
}
