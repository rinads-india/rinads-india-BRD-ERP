# BRD ONE Mobile

Flutter mobile workspace for BRD ONE role apps. Shared packages live alongside
the apps so feature teams can iterate on common API and UI seams without copying
code across app targets.

## Shared packages

- `packages/brd_one_core` - auth state, fixture-backed BRD ONE API client, structured API errors, mobile DTOs.
- `packages/brd_one_ui` - Material 3 teal/copper theme, KPI cards, branded headers, sections, detail rows, stage chips, and error panels.

## Apps

Run commands assume Flutter is on PATH. In Cursor Cloud use:

```bash
export PATH=/opt/flutter/bin:$PATH
```

### Sales executive

```bash
cd apps/mobile/apps/sales
flutter pub get
flutter run
```

Branding: **BRD ONE Sales**. Flow: Splash -> Login -> MFA -> bottom-nav shell for Dashboard, Leads, Bookings, Pipeline, and More.

### Workshop

```bash
cd apps/mobile/apps/workshop
flutter pub get
flutter run
```

Branding: **BRD ONE Workshop**. Flow: Login -> MFA -> Dashboard, Appointments, Job Cards, and Bays.

### Customer portal lite

```bash
cd apps/mobile/apps/customer
flutter pub get
flutter run
```

Branding: **BRD ONE Customer**. Flow: simplified phone/email login -> Booking status, Documents, Service booking CTA, NPS survey, and Complaints.

### Branch / GM manager

```bash
cd apps/mobile/apps/manager
flutter pub get
flutter run
```

Branding: **BRD ONE Manager**. Flow: Command KPIs, Approvals inbox, Team scorecards, and AI insights.

## Verification

From each app directory:

```bash
flutter pub get
flutter analyze
```

At minimum, run Sales tests:

```bash
cd apps/mobile/apps/sales
flutter test
```
