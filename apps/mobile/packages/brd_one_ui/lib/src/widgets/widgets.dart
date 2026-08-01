import 'package:flutter/material.dart';

import '../theme/brd_theme.dart';

enum BrdButtonVariant { primary, copper, outline, ghost }

class BrdButton extends StatelessWidget {
  const BrdButton(
      {required this.label,
      this.onPressed,
      this.icon,
      this.variant = BrdButtonVariant.primary,
      this.isLoading = false,
      super.key});

  final String label;
  final VoidCallback? onPressed;
  final Widget? icon;
  final BrdButtonVariant variant;
  final bool isLoading;

  @override
  Widget build(BuildContext context) {
    final child =
        _ButtonContent(label: label, icon: icon, isLoading: isLoading);
    final effectiveOnPressed = isLoading ? null : onPressed;
    switch (variant) {
      case BrdButtonVariant.primary:
        return FilledButton(onPressed: effectiveOnPressed, child: child);
      case BrdButtonVariant.copper:
        return FilledButton(
          style: FilledButton.styleFrom(
              backgroundColor: BrdColors.copper,
              foregroundColor: BrdColors.parchment),
          onPressed: effectiveOnPressed,
          child: child,
        );
      case BrdButtonVariant.outline:
        return OutlinedButton(onPressed: effectiveOnPressed, child: child);
      case BrdButtonVariant.ghost:
        return TextButton(onPressed: effectiveOnPressed, child: child);
    }
  }
}

class _ButtonContent extends StatelessWidget {
  const _ButtonContent(
      {required this.label, required this.isLoading, this.icon});

  final String label;
  final Widget? icon;
  final bool isLoading;

  @override
  Widget build(BuildContext context) {
    if (isLoading) {
      return const SizedBox.square(
          dimension: 18, child: CircularProgressIndicator(strokeWidth: 2));
    }
    if (icon == null) return Text(label);
    return Row(
        mainAxisSize: MainAxisSize.min,
        children: [icon!, const SizedBox(width: 8), Text(label)]);
  }
}

class BrdCard extends StatelessWidget {
  const BrdCard(
      {required this.child,
      this.padding = const EdgeInsets.all(20),
      this.onTap,
      super.key});

  final Widget child;
  final EdgeInsetsGeometry padding;
  final VoidCallback? onTap;

  @override
  Widget build(BuildContext context) {
    final content = Padding(padding: padding, child: child);
    return Card(
      child: onTap == null
          ? content
          : InkWell(
              borderRadius: BorderRadius.circular(28),
              onTap: onTap,
              child: content),
    );
  }
}

class BrdKpiTile extends StatelessWidget {
  const BrdKpiTile(
      {required this.label,
      required this.value,
      this.delta,
      this.icon,
      super.key});

  final String label;
  final String value;
  final String? delta;
  final Widget? icon;

  @override
  Widget build(BuildContext context) {
    final textTheme = Theme.of(context).textTheme;
    return BrdCard(
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(children: [
            Expanded(
                child: Text(label.toUpperCase(),
                    style: textTheme.labelSmall
                        ?.copyWith(color: BrdColors.copper))),
            if (icon != null) icon!,
          ]),
          const SizedBox(height: 16),
          Text(value, style: textTheme.headlineMedium),
          if (delta != null) ...[
            const SizedBox(height: 6),
            Text(delta!,
                style:
                    textTheme.bodySmall?.copyWith(color: BrdColors.mutedInk)),
          ],
        ],
      ),
    );
  }
}

class BrdStatusChip extends StatelessWidget {
  const BrdStatusChip({required this.label, this.color, super.key});

  final String label;
  final Color? color;

  @override
  Widget build(BuildContext context) {
    final effectiveColor = color ?? _colorFor(label);
    return DecoratedBox(
      decoration: BoxDecoration(
        color: effectiveColor.withValues(alpha: 0.12),
        borderRadius: BorderRadius.circular(999),
        border: Border.all(color: effectiveColor.withValues(alpha: 0.28)),
      ),
      child: Padding(
        padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 7),
        child: Text(label.toUpperCase(),
            style: Theme.of(context)
                .textTheme
                .labelSmall
                ?.copyWith(color: effectiveColor)),
      ),
    );
  }

  Color _colorFor(String value) {
    final normalized = value.toLowerCase();
    if (normalized.contains('won') ||
        normalized.contains('active') ||
        normalized.contains('complete')) {
      return BrdColors.success;
    }
    if (normalized.contains('pending') ||
        normalized.contains('progress') ||
        normalized.contains('probation')) {
      return BrdColors.warning;
    }
    if (normalized.contains('lost') ||
        normalized.contains('cancel') ||
        normalized.contains('critical')) {
      return BrdColors.danger;
    }
    return BrdColors.teal;
  }
}

class BrdAppScaffold extends StatelessWidget {
  const BrdAppScaffold(
      {required this.title,
      required this.body,
      this.actions,
      this.floatingActionButton,
      super.key});

  final String title;
  final Widget body;
  final List<Widget>? actions;
  final Widget? floatingActionButton;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text(title), actions: actions),
      floatingActionButton: floatingActionButton,
      body: SafeArea(
          child: Padding(padding: const EdgeInsets.all(20), child: body)),
    );
  }
}

class BrdEmptyState extends StatelessWidget {
  const BrdEmptyState(
      {required this.title,
      required this.message,
      this.icon,
      this.action,
      super.key});

  final String title;
  final String message;
  final Widget? icon;
  final Widget? action;

  @override
  Widget build(BuildContext context) {
    return Center(
      child: ConstrainedBox(
        constraints: const BoxConstraints(maxWidth: 360),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            icon ??
                const Icon(Icons.inbox_outlined,
                    size: 48, color: BrdColors.copper),
            const SizedBox(height: 16),
            Text(title,
                style: Theme.of(context).textTheme.titleLarge,
                textAlign: TextAlign.center),
            const SizedBox(height: 8),
            Text(message, textAlign: TextAlign.center),
            if (action != null) ...[const SizedBox(height: 20), action!],
          ],
        ),
      ),
    );
  }
}

class BrdLoading extends StatelessWidget {
  const BrdLoading({this.label = 'Loading BRD ONE', super.key});

  final String label;

  @override
  Widget build(BuildContext context) {
    return Center(
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          const CircularProgressIndicator(color: BrdColors.copper),
          const SizedBox(height: 16),
          Text(label, style: Theme.of(context).textTheme.labelLarge),
        ],
      ),
    );
  }
}

class BrdBrandHeader extends StatelessWidget {
  const BrdBrandHeader(
      {super.key, required this.brand, required this.subtitle});
  final String brand, subtitle;
  @override
  Widget build(BuildContext context) => Container(
      width: double.infinity,
      padding: const EdgeInsets.all(20),
      decoration: BoxDecoration(
          color: BrdColors.teal, borderRadius: BorderRadius.circular(24)),
      child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        Text(brand,
            style: Theme.of(context)
                .textTheme
                .headlineSmall
                ?.copyWith(color: Colors.white, fontWeight: FontWeight.w800)),
        const SizedBox(height: 8),
        Text(subtitle, style: const TextStyle(color: Color(0xFFE6FFFB)))
      ]));
}

class BrdScreen extends StatelessWidget {
  const BrdScreen({super.key, required this.title, required this.children});
  final String title;
  final List<Widget> children;
  @override
  Widget build(BuildContext context) => SafeArea(
          child: ListView(padding: const EdgeInsets.all(16), children: [
        Text(title, style: Theme.of(context).textTheme.headlineSmall),
        const SizedBox(height: 16),
        ...children
      ]));
}

class BrdSection extends StatelessWidget {
  const BrdSection({super.key, required this.title, required this.child});
  final String title;
  final Widget child;
  @override
  Widget build(BuildContext context) => BrdCard(
          child:
              Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        Text(title, style: Theme.of(context).textTheme.titleMedium),
        const SizedBox(height: 12),
        child
      ]));
}

class BrdKpiCard extends StatelessWidget {
  const BrdKpiCard(
      {super.key,
      required this.label,
      required this.value,
      required this.detail,
      required this.trend});
  final String label, value, detail, trend;
  @override
  Widget build(BuildContext context) => BrdCard(
          child:
              Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        Text(label),
        Text(value, style: Theme.of(context).textTheme.headlineMedium),
        Text(detail),
        BrdStatusChip(label: trend, color: BrdColors.copper)
      ]));
}

class BrdKpiGrid extends StatelessWidget {
  const BrdKpiGrid({super.key, required this.children});
  final List<Widget> children;
  @override
  Widget build(BuildContext context) => Column(children: children);
}

class BrdErrorPanel extends StatelessWidget {
  const BrdErrorPanel(
      {super.key,
      required this.title,
      required this.message,
      required this.code,
      required this.correlationId,
      required this.onRetry});
  final String title, message, code, correlationId;
  final VoidCallback onRetry;
  @override
  Widget build(BuildContext context) => BrdCard(
          child:
              Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        Text(title),
        Text(message),
        Text('code=$code correlationId=$correlationId'),
        FilledButton(onPressed: onRetry, child: const Text('Retry'))
      ]));
}

class BrdDetailRow extends StatelessWidget {
  const BrdDetailRow({super.key, required this.label, required this.value});
  final String label, value;
  @override
  Widget build(BuildContext context) => Row(children: [
        SizedBox(width: 120, child: Text(label)),
        Expanded(child: Text(value))
      ]);
}

class BrdStageChips extends StatelessWidget {
  const BrdStageChips(
      {super.key, required this.stages, required this.currentStage});
  final List<String> stages;
  final String currentStage;
  @override
  Widget build(BuildContext context) => Wrap(spacing: 8, children: [
        for (final s in stages)
          BrdStatusChip(
              label: s,
              color: s == currentStage ? BrdColors.copper : BrdColors.teal)
      ]);
}
