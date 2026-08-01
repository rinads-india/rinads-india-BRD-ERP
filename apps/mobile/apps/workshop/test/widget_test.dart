import 'package:brd_one_workshop_app/main.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  testWidgets('pumps BRD ONE Workshop app', (tester) async {
    await tester.pumpWidget(const BrdWorkshopApp());
    expect(find.text('BRD ONE Workshop'), findsWidgets);
  });
}
