import 'package:flutter/material.dart';
import 'tokens.dart';

class NotificationsScreen extends StatelessWidget {
  final Widget? child;
  final String variant;

  const NotificationsScreen({
    Key? key,
    this.child,
    this.variant = 'default',
  }) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(Tokens.spacingMd),
      decoration: BoxDecoration(
        color: Tokens.colorsSurface,
        borderRadius: BorderRadius.circular(Tokens.radiusMd),
        border: Border.all(color: Tokens.colorsBorder),
      ),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          Text(
            'NotificationsScreen Component',
            style: TextStyle(color: Tokens.colorsText, fontSize: 16.0),
          ),
          if (child != null) child!,
        ],
      ),
    );
  }
}
