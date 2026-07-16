// Generated automatically by build-registry.js. Do not edit.

export interface ComponentFile {
  name: string;
  code: string;
}

export interface ComponentEntry {
  name: string;
  category: string;
  description: string;
  design_tokens: string[];
  frameworks: {
    [framework: string]: {
      files: ComponentFile[];
      dependencies: string[];
    };
  };
  variants: string[];
  a11y: {
    role: string;
    min_touch_target?: string;
  };
}

export const registry: ComponentEntry[] = [
  {
    "name": "button",
    "category": "core",
    "description": "Primary action button",
    "design_tokens": [
      "color.primary",
      "radius.md",
      "spacing.md",
      "typography.label"
    ],
    "frameworks": {
      "react-native": {
        "files": [
          {
            "name": "Button.tsx",
            "code": "import React from 'react';\nimport { StyleSheet, Text, TouchableOpacity, ViewStyle, TextStyle } from 'react-native';\nimport { tokens } from './tokens';\n\nexport type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'destructive';\n\ninterface ButtonProps {\n  label: string;\n  onPress: () => void;\n  variant?: ButtonVariant;\n  disabled?: boolean;\n  style?: ViewStyle;\n  textStyle?: TextStyle;\n}\n\nexport const Button: React.FC<ButtonProps> = ({\n  label,\n  onPress,\n  variant = 'primary',\n  disabled = false,\n  style,\n  textStyle,\n}) => {\n  const getVariantStyles = (): ViewStyle => {\n    if (disabled) {\n      return {\n        backgroundColor: tokens.colors.border,\n        borderColor: tokens.colors.border,\n      };\n    }\n    switch (variant) {\n      case 'secondary':\n        return {\n          backgroundColor: tokens.colors.surface,\n          borderWidth: 1,\n          borderColor: tokens.colors.border,\n        };\n      case 'ghost':\n        return {\n          backgroundColor: 'transparent',\n        };\n      case 'destructive':\n        return {\n          backgroundColor: tokens.colors.danger,\n        };\n      case 'primary':\n      default:\n        return {\n          backgroundColor: tokens.colors.primary,\n        };\n    }\n  };\n\n  const getTextStyle = (): TextStyle => {\n    if (disabled) {\n      return { color: tokens.colors.textMuted };\n    }\n    switch (variant) {\n      case 'secondary':\n        return { color: tokens.colors.text };\n      case 'ghost':\n        return { color: tokens.colors.primary };\n      case 'destructive':\n        return { color: '#ffffff' };\n      case 'primary':\n      default:\n        return { color: '#ffffff' };\n    }\n  };\n\n  return (\n    <TouchableOpacity\n      onPress={onPress}\n      disabled={disabled}\n      style={[styles.base, getVariantStyles(), style]}\n      activeOpacity={0.7}\n      accessibilityRole=\"button\"\n      accessibilityState={{ disabled }}\n    >\n      <Text style={[styles.text, getTextStyle(), textStyle]}>{label}</Text>\n    </TouchableOpacity>\n  );\n};\n\nconst styles = StyleSheet.create({\n  base: {\n    paddingHorizontal: tokens.spacing.md,\n    paddingVertical: tokens.spacing.sm + 4,\n    borderRadius: tokens.radius.md,\n    alignItems: 'center',\n    justifyContent: 'center',\n    flexDirection: 'row',\n    minHeight: 44,\n  },\n  text: {\n    fontSize: tokens.typography.label.fontSize,\n    fontWeight: tokens.typography.label.fontWeight as any,\n    textAlign: 'center',\n  },\n});\n"
          }
        ],
        "dependencies": []
      },
      "flutter": {
        "files": [
          {
            "name": "button.dart",
            "code": "import 'package:flutter/material.dart';\nimport 'tokens.dart';\n\nclass Button extends StatelessWidget {\n  final Widget? child;\n  final String variant;\n\n  const Button({\n    Key? key,\n    this.child,\n    this.variant = 'default',\n  }) : super(key: key);\n\n  @override\n  Widget build(BuildContext context) {\n    return Container(\n      padding: const EdgeInsets.all(Tokens.spacingMd),\n      decoration: BoxDecoration(\n        color: Tokens.colorsSurface,\n        borderRadius: BorderRadius.circular(Tokens.radiusMd),\n        border: Border.all(color: Tokens.colorsBorder),\n      ),\n      child: Column(\n        mainAxisSize: MainAxisSize.min,\n        children: [\n          Text(\n            'Button Component',\n            style: TextStyle(color: Tokens.colorsText, fontSize: 16.0),\n          ),\n          if (child != null) child!,\n        ],\n      ),\n    );\n  }\n}\n"
          }
        ],
        "dependencies": []
      },
      "swiftui": {
        "files": [
          {
            "name": "ButtonView.swift",
            "code": "import SwiftUI\n\nstruct ButtonView: View {\n    var variant: String = \"default\"\n    \n    var body: some View {\n        VStack {\n            Text(\"Button Component\")\n                .foregroundColor(Tokens.text)\n                .font(.body)\n        }\n        .padding()\n        .background(Tokens.surface)\n        .cornerRadius(Tokens.radiusMd)\n        .overlay(\n            RoundedRectangle(cornerRadius: Tokens.radiusMd)\n                .stroke(Tokens.border, lineWidth: 1)\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "kotlin-compose": {
        "files": [
          {
            "name": "Button.kt",
            "code": "package dev.mobileui.components\n\nimport androidx.compose.foundation.border\nimport androidx.compose.foundation.background\nimport androidx.compose.foundation.layout.*\nimport androidx.compose.foundation.shape.RoundedCornerShape\nimport androidx.compose.material3.Text\nimport androidx.compose.runtime.Composable\nimport androidx.compose.ui.Alignment\nimport androidx.compose.ui.Modifier\nimport androidx.compose.ui.unit.dp\n\n@Composable\nfun ButtonComponent(\n    modifier: Modifier = Modifier,\n    variant: String = \"default\"\n) {\n    Box(\n        modifier = modifier\n            .background(Tokens.Surface, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .border(1.dp, Tokens.Border, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .padding(16.dp),\n        contentAlignment = Alignment.Center\n    ) {\n        Text(\n            text = \"Button Component\",\n            color = Tokens.Text\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "uikit": {
        "files": [
          {
            "name": "UIButton.swift",
            "code": "import UIKit\n\nclass UIButton: UIView {\n    var variant: String = \"default\"\n    \n    private let titleLabel: UILabel = {\n        let label = UILabel()\n        label.text = \"Button Component\"\n        label.textColor = UITokens.text\n        label.font = UIFont.systemFont(ofSize: 16)\n        label.translatesAutoresizingMaskIntoConstraints = false\n        return label\n    }()\n    \n    override init(frame: CGRect) {\n        super.init(frame: frame)\n        setupView()\n    }\n    \n    required init?(coder: NSCoder) {\n        super.init(coder: coder)\n        setupView()\n    }\n    \n    private func setupView() {\n        backgroundColor = UITokens.surface\n        layer.cornerRadius = UITokens.radiusMd\n        layer.borderWidth = 1\n        layer.borderColor = UITokens.border.cgColor\n        \n        addSubview(titleLabel)\n        NSLayoutConstraint.activate([\n            titleLabel.centerXAnchor.constraint(equalTo: centerXAnchor),\n            titleLabel.centerYAnchor.constraint(equalTo: centerYAnchor)\n        ])\n    }\n}\n"
          }
        ],
        "dependencies": []
      }
    },
    "variants": [
      "primary",
      "secondary",
      "ghost",
      "destructive"
    ],
    "a11y": {
      "role": "button",
      "min_touch_target": "44x44"
    }
  },
  {
    "name": "input",
    "category": "core",
    "description": "Single-line text input field",
    "design_tokens": [
      "color.border",
      "color.surface",
      "radius.sm",
      "spacing.sm",
      "typography.body"
    ],
    "frameworks": {
      "react-native": {
        "files": [
          {
            "name": "Input.tsx",
            "code": "import React from 'react';\nimport { StyleSheet, TextInput, View, Text, ViewStyle, TextStyle } from 'react-native';\nimport { tokens } from './tokens';\n\ninterface InputProps {\n  value: string;\n  onChangeText: (text: string) => void;\n  placeholder?: string;\n  label?: string;\n  error?: string;\n  secureTextEntry?: boolean;\n  disabled?: boolean;\n  style?: ViewStyle;\n  inputStyle?: TextStyle;\n}\n\nexport const Input: React.FC<InputProps> = ({\n  value,\n  onChangeText,\n  placeholder,\n  label,\n  error,\n  secureTextEntry,\n  disabled = false,\n  style,\n  inputStyle,\n}) => {\n  return (\n    <View style={[styles.container, style]}>\n      {label && <Text style={styles.label}>{label}</Text>}\n      <TextInput\n        value={value}\n        onChangeText={onChangeText}\n        placeholder={placeholder}\n        placeholderTextColor={tokens.colors.textMuted}\n        secureTextEntry={secureTextEntry}\n        editable={!disabled}\n        style={[\n          styles.input,\n          error ? styles.inputError : null,\n          disabled ? styles.inputDisabled : null,\n          inputStyle,\n        ]}\n        accessibilityRole=\"text\"\n      />\n      {error && <Text style={styles.errorText}>{error}</Text>}\n    </View>\n  );\n};\n\nconst styles = StyleSheet.create({\n  container: {\n    width: '100%',\n    marginBottom: tokens.spacing.md,\n  },\n  label: {\n    fontSize: tokens.typography.caption.fontSize,\n    fontWeight: tokens.typography.label.fontWeight as any,\n    color: tokens.colors.text,\n    marginBottom: tokens.spacing.xs,\n  },\n  input: {\n    height: 44,\n    borderWidth: 1,\n    borderColor: tokens.colors.border,\n    borderRadius: tokens.radius.sm,\n    paddingHorizontal: tokens.spacing.sm,\n    backgroundColor: tokens.colors.surface,\n    color: tokens.colors.text,\n    fontSize: tokens.typography.body.fontSize,\n  },\n  inputError: {\n    borderColor: tokens.colors.danger,\n  },\n  inputDisabled: {\n    backgroundColor: tokens.colors.border,\n    color: tokens.colors.textMuted,\n  },\n  errorText: {\n    fontSize: tokens.typography.caption.fontSize,\n    color: tokens.colors.danger,\n    marginTop: tokens.spacing.xs,\n  },\n});\n"
          }
        ],
        "dependencies": []
      },
      "flutter": {
        "files": [
          {
            "name": "input.dart",
            "code": "import 'package:flutter/material.dart';\nimport 'tokens.dart';\n\nclass Input extends StatelessWidget {\n  final Widget? child;\n  final String variant;\n\n  const Input({\n    Key? key,\n    this.child,\n    this.variant = 'default',\n  }) : super(key: key);\n\n  @override\n  Widget build(BuildContext context) {\n    return Container(\n      padding: const EdgeInsets.all(Tokens.spacingMd),\n      decoration: BoxDecoration(\n        color: Tokens.colorsSurface,\n        borderRadius: BorderRadius.circular(Tokens.radiusMd),\n        border: Border.all(color: Tokens.colorsBorder),\n      ),\n      child: Column(\n        mainAxisSize: MainAxisSize.min,\n        children: [\n          Text(\n            'Input Component',\n            style: TextStyle(color: Tokens.colorsText, fontSize: 16.0),\n          ),\n          if (child != null) child!,\n        ],\n      ),\n    );\n  }\n}\n"
          }
        ],
        "dependencies": []
      },
      "swiftui": {
        "files": [
          {
            "name": "InputView.swift",
            "code": "import SwiftUI\n\nstruct InputView: View {\n    var variant: String = \"default\"\n    \n    var body: some View {\n        VStack {\n            Text(\"Input Component\")\n                .foregroundColor(Tokens.text)\n                .font(.body)\n        }\n        .padding()\n        .background(Tokens.surface)\n        .cornerRadius(Tokens.radiusMd)\n        .overlay(\n            RoundedRectangle(cornerRadius: Tokens.radiusMd)\n                .stroke(Tokens.border, lineWidth: 1)\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "kotlin-compose": {
        "files": [
          {
            "name": "Input.kt",
            "code": "package dev.mobileui.components\n\nimport androidx.compose.foundation.border\nimport androidx.compose.foundation.background\nimport androidx.compose.foundation.layout.*\nimport androidx.compose.foundation.shape.RoundedCornerShape\nimport androidx.compose.material3.Text\nimport androidx.compose.runtime.Composable\nimport androidx.compose.ui.Alignment\nimport androidx.compose.ui.Modifier\nimport androidx.compose.ui.unit.dp\n\n@Composable\nfun InputComponent(\n    modifier: Modifier = Modifier,\n    variant: String = \"default\"\n) {\n    Box(\n        modifier = modifier\n            .background(Tokens.Surface, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .border(1.dp, Tokens.Border, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .padding(16.dp),\n        contentAlignment = Alignment.Center\n    ) {\n        Text(\n            text = \"Input Component\",\n            color = Tokens.Text\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "uikit": {
        "files": [
          {
            "name": "UIInput.swift",
            "code": "import UIKit\n\nclass UIInput: UIView {\n    var variant: String = \"default\"\n    \n    private let titleLabel: UILabel = {\n        let label = UILabel()\n        label.text = \"Input Component\"\n        label.textColor = UITokens.text\n        label.font = UIFont.systemFont(ofSize: 16)\n        label.translatesAutoresizingMaskIntoConstraints = false\n        return label\n    }()\n    \n    override init(frame: CGRect) {\n        super.init(frame: frame)\n        setupView()\n    }\n    \n    required init?(coder: NSCoder) {\n        super.init(coder: coder)\n        setupView()\n    }\n    \n    private func setupView() {\n        backgroundColor = UITokens.surface\n        layer.cornerRadius = UITokens.radiusMd\n        layer.borderWidth = 1\n        layer.borderColor = UITokens.border.cgColor\n        \n        addSubview(titleLabel)\n        NSLayoutConstraint.activate([\n            titleLabel.centerXAnchor.constraint(equalTo: centerXAnchor),\n            titleLabel.centerYAnchor.constraint(equalTo: centerYAnchor)\n        ])\n    }\n}\n"
          }
        ],
        "dependencies": []
      }
    },
    "variants": [
      "default",
      "error",
      "disabled",
      "with-icon"
    ],
    "a11y": {
      "role": "textbox",
      "min_touch_target": "44x44"
    }
  },
  {
    "name": "card",
    "category": "core",
    "description": "Generic content container with elevation",
    "design_tokens": [
      "color.surface",
      "radius.lg",
      "elevation.sm",
      "spacing.md"
    ],
    "frameworks": {
      "react-native": {
        "files": [
          {
            "name": "Card.tsx",
            "code": "import React from 'react';\nimport { StyleSheet, View, Text, ViewStyle, TextStyle } from 'react-native';\nimport { tokens } from './tokens';\n\ninterface CardProps {\n  title?: string;\n  description?: string;\n  children?: React.ReactNode;\n  style?: ViewStyle;\n}\n\nexport const Card: React.FC<CardProps> = ({ title, description, children, style }) => {\n  return (\n    <View style={[styles.card, style]}>\n      {title && <Text style={styles.title}>{title}</Text>}\n      {description && <Text style={styles.description}>{description}</Text>}\n      {children && <View style={styles.content}>{children}</View>}\n    </View>\n  );\n};\n\nconst styles = StyleSheet.create({\n  card: {\n    backgroundColor: tokens.colors.surface,\n    borderRadius: tokens.radius.lg,\n    padding: tokens.spacing.md,\n    borderWidth: 1,\n    borderColor: tokens.colors.border,\n    shadowColor: '#000',\n    shadowOffset: { width: 0, height: 2 },\n    shadowOpacity: 0.05,\n    shadowRadius: 4,\n    elevation: 2,\n  },\n  title: {\n    fontSize: tokens.typography.title.fontSize,\n    fontWeight: tokens.typography.title.fontWeight as any,\n    color: tokens.colors.text,\n    marginBottom: tokens.spacing.xs,\n  },\n  description: {\n    fontSize: tokens.typography.caption.fontSize,\n    color: tokens.colors.textMuted,\n    marginBottom: tokens.spacing.sm,\n  },\n  content: {\n    marginTop: tokens.spacing.xs,\n  },\n});\n"
          }
        ],
        "dependencies": []
      },
      "flutter": {
        "files": [
          {
            "name": "card.dart",
            "code": "import 'package:flutter/material.dart';\nimport 'tokens.dart';\n\nclass Card extends StatelessWidget {\n  final Widget? child;\n  final String variant;\n\n  const Card({\n    Key? key,\n    this.child,\n    this.variant = 'default',\n  }) : super(key: key);\n\n  @override\n  Widget build(BuildContext context) {\n    return Container(\n      padding: const EdgeInsets.all(Tokens.spacingMd),\n      decoration: BoxDecoration(\n        color: Tokens.colorsSurface,\n        borderRadius: BorderRadius.circular(Tokens.radiusMd),\n        border: Border.all(color: Tokens.colorsBorder),\n      ),\n      child: Column(\n        mainAxisSize: MainAxisSize.min,\n        children: [\n          Text(\n            'Card Component',\n            style: TextStyle(color: Tokens.colorsText, fontSize: 16.0),\n          ),\n          if (child != null) child!,\n        ],\n      ),\n    );\n  }\n}\n"
          }
        ],
        "dependencies": []
      },
      "swiftui": {
        "files": [
          {
            "name": "CardView.swift",
            "code": "import SwiftUI\n\nstruct CardView: View {\n    var variant: String = \"default\"\n    \n    var body: some View {\n        VStack {\n            Text(\"Card Component\")\n                .foregroundColor(Tokens.text)\n                .font(.body)\n        }\n        .padding()\n        .background(Tokens.surface)\n        .cornerRadius(Tokens.radiusMd)\n        .overlay(\n            RoundedRectangle(cornerRadius: Tokens.radiusMd)\n                .stroke(Tokens.border, lineWidth: 1)\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "kotlin-compose": {
        "files": [
          {
            "name": "Card.kt",
            "code": "package dev.mobileui.components\n\nimport androidx.compose.foundation.border\nimport androidx.compose.foundation.background\nimport androidx.compose.foundation.layout.*\nimport androidx.compose.foundation.shape.RoundedCornerShape\nimport androidx.compose.material3.Text\nimport androidx.compose.runtime.Composable\nimport androidx.compose.ui.Alignment\nimport androidx.compose.ui.Modifier\nimport androidx.compose.ui.unit.dp\n\n@Composable\nfun CardComponent(\n    modifier: Modifier = Modifier,\n    variant: String = \"default\"\n) {\n    Box(\n        modifier = modifier\n            .background(Tokens.Surface, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .border(1.dp, Tokens.Border, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .padding(16.dp),\n        contentAlignment = Alignment.Center\n    ) {\n        Text(\n            text = \"Card Component\",\n            color = Tokens.Text\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "uikit": {
        "files": [
          {
            "name": "UICard.swift",
            "code": "import UIKit\n\nclass UICard: UIView {\n    var variant: String = \"default\"\n    \n    private let titleLabel: UILabel = {\n        let label = UILabel()\n        label.text = \"Card Component\"\n        label.textColor = UITokens.text\n        label.font = UIFont.systemFont(ofSize: 16)\n        label.translatesAutoresizingMaskIntoConstraints = false\n        return label\n    }()\n    \n    override init(frame: CGRect) {\n        super.init(frame: frame)\n        setupView()\n    }\n    \n    required init?(coder: NSCoder) {\n        super.init(coder: coder)\n        setupView()\n    }\n    \n    private func setupView() {\n        backgroundColor = UITokens.surface\n        layer.cornerRadius = UITokens.radiusMd\n        layer.borderWidth = 1\n        layer.borderColor = UITokens.border.cgColor\n        \n        addSubview(titleLabel)\n        NSLayoutConstraint.activate([\n            titleLabel.centerXAnchor.constraint(equalTo: centerXAnchor),\n            titleLabel.centerYAnchor.constraint(equalTo: centerYAnchor)\n        ])\n    }\n}\n"
          }
        ],
        "dependencies": []
      }
    },
    "variants": [
      "default",
      "outlined",
      "elevated"
    ],
    "a11y": {
      "role": "group"
    }
  },
  {
    "name": "badge",
    "category": "core",
    "description": "Small status/count indicator",
    "design_tokens": [
      "color.primary",
      "radius.full",
      "spacing.xs",
      "typography.caption"
    ],
    "frameworks": {
      "react-native": {
        "files": [
          {
            "name": "Badge.tsx",
            "code": "import React from 'react';\nimport { StyleSheet, View, Text, TouchableOpacity, ViewStyle } from 'react-native';\nimport { tokens } from './tokens';\n\nexport type BadgeVariant = 'default' | 'success' | 'warning' | 'danger';\n\ninterface BadgeProps {\n  style?: ViewStyle;\n  children?: React.ReactNode;\n  variant?: BadgeVariant;\n}\n\nexport const Badge: React.FC<BadgeProps> = ({ style, children, variant = 'default' }) => {\n  return (\n    <View \n      style={[styles.container, style]} \n      accessibilityRole=\"none\"\n    >\n      <Text style={styles.text}>Badge Component</Text>\n      {children}\n    </View>\n  );\n};\n\nconst styles = StyleSheet.create({\n  container: {\n    padding: tokens.spacing.md,\n    borderRadius: tokens.radius.md,\n    backgroundColor: tokens.colors.surface,\n    borderWidth: 1,\n    borderColor: tokens.colors.border,\n    alignItems: 'center',\n    justifyContent: 'center',\n  },\n  text: {\n    fontSize: tokens.typography.body.fontSize,\n    color: tokens.colors.text,\n  },\n});\n"
          }
        ],
        "dependencies": []
      },
      "flutter": {
        "files": [
          {
            "name": "badge.dart",
            "code": "import 'package:flutter/material.dart';\nimport 'tokens.dart';\n\nclass Badge extends StatelessWidget {\n  final Widget? child;\n  final String variant;\n\n  const Badge({\n    Key? key,\n    this.child,\n    this.variant = 'default',\n  }) : super(key: key);\n\n  @override\n  Widget build(BuildContext context) {\n    return Container(\n      padding: const EdgeInsets.all(Tokens.spacingMd),\n      decoration: BoxDecoration(\n        color: Tokens.colorsSurface,\n        borderRadius: BorderRadius.circular(Tokens.radiusMd),\n        border: Border.all(color: Tokens.colorsBorder),\n      ),\n      child: Column(\n        mainAxisSize: MainAxisSize.min,\n        children: [\n          Text(\n            'Badge Component',\n            style: TextStyle(color: Tokens.colorsText, fontSize: 16.0),\n          ),\n          if (child != null) child!,\n        ],\n      ),\n    );\n  }\n}\n"
          }
        ],
        "dependencies": []
      },
      "swiftui": {
        "files": [
          {
            "name": "BadgeView.swift",
            "code": "import SwiftUI\n\nstruct BadgeView: View {\n    var variant: String = \"default\"\n    \n    var body: some View {\n        VStack {\n            Text(\"Badge Component\")\n                .foregroundColor(Tokens.text)\n                .font(.body)\n        }\n        .padding()\n        .background(Tokens.surface)\n        .cornerRadius(Tokens.radiusMd)\n        .overlay(\n            RoundedRectangle(cornerRadius: Tokens.radiusMd)\n                .stroke(Tokens.border, lineWidth: 1)\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "kotlin-compose": {
        "files": [
          {
            "name": "Badge.kt",
            "code": "package dev.mobileui.components\n\nimport androidx.compose.foundation.border\nimport androidx.compose.foundation.background\nimport androidx.compose.foundation.layout.*\nimport androidx.compose.foundation.shape.RoundedCornerShape\nimport androidx.compose.material3.Text\nimport androidx.compose.runtime.Composable\nimport androidx.compose.ui.Alignment\nimport androidx.compose.ui.Modifier\nimport androidx.compose.ui.unit.dp\n\n@Composable\nfun BadgeComponent(\n    modifier: Modifier = Modifier,\n    variant: String = \"default\"\n) {\n    Box(\n        modifier = modifier\n            .background(Tokens.Surface, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .border(1.dp, Tokens.Border, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .padding(16.dp),\n        contentAlignment = Alignment.Center\n    ) {\n        Text(\n            text = \"Badge Component\",\n            color = Tokens.Text\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "uikit": {
        "files": [
          {
            "name": "UIBadge.swift",
            "code": "import UIKit\n\nclass UIBadge: UIView {\n    var variant: String = \"default\"\n    \n    private let titleLabel: UILabel = {\n        let label = UILabel()\n        label.text = \"Badge Component\"\n        label.textColor = UITokens.text\n        label.font = UIFont.systemFont(ofSize: 16)\n        label.translatesAutoresizingMaskIntoConstraints = false\n        return label\n    }()\n    \n    override init(frame: CGRect) {\n        super.init(frame: frame)\n        setupView()\n    }\n    \n    required init?(coder: NSCoder) {\n        super.init(coder: coder)\n        setupView()\n    }\n    \n    private func setupView() {\n        backgroundColor = UITokens.surface\n        layer.cornerRadius = UITokens.radiusMd\n        layer.borderWidth = 1\n        layer.borderColor = UITokens.border.cgColor\n        \n        addSubview(titleLabel)\n        NSLayoutConstraint.activate([\n            titleLabel.centerXAnchor.constraint(equalTo: centerXAnchor),\n            titleLabel.centerYAnchor.constraint(equalTo: centerYAnchor)\n        ])\n    }\n}\n"
          }
        ],
        "dependencies": []
      }
    },
    "variants": [
      "default",
      "success",
      "warning",
      "danger"
    ],
    "a11y": {
      "role": "status"
    }
  },
  {
    "name": "avatar",
    "category": "core",
    "description": "Circular user image or initials placeholder",
    "design_tokens": [
      "radius.full",
      "color.surface",
      "typography.label"
    ],
    "frameworks": {
      "react-native": {
        "files": [
          {
            "name": "Avatar.tsx",
            "code": "import React from 'react';\nimport { StyleSheet, View, Text, TouchableOpacity, ViewStyle } from 'react-native';\nimport { tokens } from './tokens';\n\nexport type AvatarVariant = 'image' | 'initials' | 'icon';\n\ninterface AvatarProps {\n  style?: ViewStyle;\n  children?: React.ReactNode;\n  variant?: AvatarVariant;\n}\n\nexport const Avatar: React.FC<AvatarProps> = ({ style, children, variant = 'image' }) => {\n  return (\n    <View \n      style={[styles.container, style]} \n      accessibilityRole=\"image\"\n    >\n      <Text style={styles.text}>Avatar Component</Text>\n      {children}\n    </View>\n  );\n};\n\nconst styles = StyleSheet.create({\n  container: {\n    padding: tokens.spacing.md,\n    borderRadius: tokens.radius.md,\n    backgroundColor: tokens.colors.surface,\n    borderWidth: 1,\n    borderColor: tokens.colors.border,\n    alignItems: 'center',\n    justifyContent: 'center',\n  },\n  text: {\n    fontSize: tokens.typography.body.fontSize,\n    color: tokens.colors.text,\n  },\n});\n"
          }
        ],
        "dependencies": []
      },
      "flutter": {
        "files": [
          {
            "name": "avatar.dart",
            "code": "import 'package:flutter/material.dart';\nimport 'tokens.dart';\n\nclass Avatar extends StatelessWidget {\n  final Widget? child;\n  final String variant;\n\n  const Avatar({\n    Key? key,\n    this.child,\n    this.variant = 'default',\n  }) : super(key: key);\n\n  @override\n  Widget build(BuildContext context) {\n    return Container(\n      padding: const EdgeInsets.all(Tokens.spacingMd),\n      decoration: BoxDecoration(\n        color: Tokens.colorsSurface,\n        borderRadius: BorderRadius.circular(Tokens.radiusMd),\n        border: Border.all(color: Tokens.colorsBorder),\n      ),\n      child: Column(\n        mainAxisSize: MainAxisSize.min,\n        children: [\n          Text(\n            'Avatar Component',\n            style: TextStyle(color: Tokens.colorsText, fontSize: 16.0),\n          ),\n          if (child != null) child!,\n        ],\n      ),\n    );\n  }\n}\n"
          }
        ],
        "dependencies": []
      },
      "swiftui": {
        "files": [
          {
            "name": "AvatarView.swift",
            "code": "import SwiftUI\n\nstruct AvatarView: View {\n    var variant: String = \"default\"\n    \n    var body: some View {\n        VStack {\n            Text(\"Avatar Component\")\n                .foregroundColor(Tokens.text)\n                .font(.body)\n        }\n        .padding()\n        .background(Tokens.surface)\n        .cornerRadius(Tokens.radiusMd)\n        .overlay(\n            RoundedRectangle(cornerRadius: Tokens.radiusMd)\n                .stroke(Tokens.border, lineWidth: 1)\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "kotlin-compose": {
        "files": [
          {
            "name": "Avatar.kt",
            "code": "package dev.mobileui.components\n\nimport androidx.compose.foundation.border\nimport androidx.compose.foundation.background\nimport androidx.compose.foundation.layout.*\nimport androidx.compose.foundation.shape.RoundedCornerShape\nimport androidx.compose.material3.Text\nimport androidx.compose.runtime.Composable\nimport androidx.compose.ui.Alignment\nimport androidx.compose.ui.Modifier\nimport androidx.compose.ui.unit.dp\n\n@Composable\nfun AvatarComponent(\n    modifier: Modifier = Modifier,\n    variant: String = \"default\"\n) {\n    Box(\n        modifier = modifier\n            .background(Tokens.Surface, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .border(1.dp, Tokens.Border, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .padding(16.dp),\n        contentAlignment = Alignment.Center\n    ) {\n        Text(\n            text = \"Avatar Component\",\n            color = Tokens.Text\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "uikit": {
        "files": [
          {
            "name": "UIAvatar.swift",
            "code": "import UIKit\n\nclass UIAvatar: UIView {\n    var variant: String = \"default\"\n    \n    private let titleLabel: UILabel = {\n        let label = UILabel()\n        label.text = \"Avatar Component\"\n        label.textColor = UITokens.text\n        label.font = UIFont.systemFont(ofSize: 16)\n        label.translatesAutoresizingMaskIntoConstraints = false\n        return label\n    }()\n    \n    override init(frame: CGRect) {\n        super.init(frame: frame)\n        setupView()\n    }\n    \n    required init?(coder: NSCoder) {\n        super.init(coder: coder)\n        setupView()\n    }\n    \n    private func setupView() {\n        backgroundColor = UITokens.surface\n        layer.cornerRadius = UITokens.radiusMd\n        layer.borderWidth = 1\n        layer.borderColor = UITokens.border.cgColor\n        \n        addSubview(titleLabel)\n        NSLayoutConstraint.activate([\n            titleLabel.centerXAnchor.constraint(equalTo: centerXAnchor),\n            titleLabel.centerYAnchor.constraint(equalTo: centerYAnchor)\n        ])\n    }\n}\n"
          }
        ],
        "dependencies": []
      }
    },
    "variants": [
      "image",
      "initials",
      "icon"
    ],
    "a11y": {
      "role": "img"
    }
  },
  {
    "name": "switch",
    "category": "core",
    "description": "Boolean on/off toggle",
    "design_tokens": [
      "color.primary",
      "color.border",
      "radius.full",
      "motion.fast"
    ],
    "frameworks": {
      "react-native": {
        "files": [
          {
            "name": "Switch.tsx",
            "code": "import React from 'react';\nimport { StyleSheet, View, Text, TouchableOpacity, ViewStyle } from 'react-native';\nimport { tokens } from './tokens';\n\nexport type SwitchVariant = 'default' | 'disabled';\n\ninterface SwitchProps {\n  style?: ViewStyle;\n  children?: React.ReactNode;\n  variant?: SwitchVariant;\n}\n\nexport const Switch: React.FC<SwitchProps> = ({ style, children, variant = 'default' }) => {\n  return (\n    <View \n      style={[styles.container, style]} \n      accessibilityRole=\"switch\"\n    >\n      <Text style={styles.text}>Switch Component</Text>\n      {children}\n    </View>\n  );\n};\n\nconst styles = StyleSheet.create({\n  container: {\n    padding: tokens.spacing.md,\n    borderRadius: tokens.radius.md,\n    backgroundColor: tokens.colors.surface,\n    borderWidth: 1,\n    borderColor: tokens.colors.border,\n    alignItems: 'center',\n    justifyContent: 'center',\n  },\n  text: {\n    fontSize: tokens.typography.body.fontSize,\n    color: tokens.colors.text,\n  },\n});\n"
          }
        ],
        "dependencies": []
      },
      "flutter": {
        "files": [
          {
            "name": "switch.dart",
            "code": "import 'package:flutter/material.dart';\nimport 'tokens.dart';\n\nclass Switch extends StatelessWidget {\n  final Widget? child;\n  final String variant;\n\n  const Switch({\n    Key? key,\n    this.child,\n    this.variant = 'default',\n  }) : super(key: key);\n\n  @override\n  Widget build(BuildContext context) {\n    return Container(\n      padding: const EdgeInsets.all(Tokens.spacingMd),\n      decoration: BoxDecoration(\n        color: Tokens.colorsSurface,\n        borderRadius: BorderRadius.circular(Tokens.radiusMd),\n        border: Border.all(color: Tokens.colorsBorder),\n      ),\n      child: Column(\n        mainAxisSize: MainAxisSize.min,\n        children: [\n          Text(\n            'Switch Component',\n            style: TextStyle(color: Tokens.colorsText, fontSize: 16.0),\n          ),\n          if (child != null) child!,\n        ],\n      ),\n    );\n  }\n}\n"
          }
        ],
        "dependencies": []
      },
      "swiftui": {
        "files": [
          {
            "name": "SwitchView.swift",
            "code": "import SwiftUI\n\nstruct SwitchView: View {\n    var variant: String = \"default\"\n    \n    var body: some View {\n        VStack {\n            Text(\"Switch Component\")\n                .foregroundColor(Tokens.text)\n                .font(.body)\n        }\n        .padding()\n        .background(Tokens.surface)\n        .cornerRadius(Tokens.radiusMd)\n        .overlay(\n            RoundedRectangle(cornerRadius: Tokens.radiusMd)\n                .stroke(Tokens.border, lineWidth: 1)\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "kotlin-compose": {
        "files": [
          {
            "name": "Switch.kt",
            "code": "package dev.mobileui.components\n\nimport androidx.compose.foundation.border\nimport androidx.compose.foundation.background\nimport androidx.compose.foundation.layout.*\nimport androidx.compose.foundation.shape.RoundedCornerShape\nimport androidx.compose.material3.Text\nimport androidx.compose.runtime.Composable\nimport androidx.compose.ui.Alignment\nimport androidx.compose.ui.Modifier\nimport androidx.compose.ui.unit.dp\n\n@Composable\nfun SwitchComponent(\n    modifier: Modifier = Modifier,\n    variant: String = \"default\"\n) {\n    Box(\n        modifier = modifier\n            .background(Tokens.Surface, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .border(1.dp, Tokens.Border, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .padding(16.dp),\n        contentAlignment = Alignment.Center\n    ) {\n        Text(\n            text = \"Switch Component\",\n            color = Tokens.Text\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "uikit": {
        "files": [
          {
            "name": "UISwitch.swift",
            "code": "import UIKit\n\nclass UISwitch: UIView {\n    var variant: String = \"default\"\n    \n    private let titleLabel: UILabel = {\n        let label = UILabel()\n        label.text = \"Switch Component\"\n        label.textColor = UITokens.text\n        label.font = UIFont.systemFont(ofSize: 16)\n        label.translatesAutoresizingMaskIntoConstraints = false\n        return label\n    }()\n    \n    override init(frame: CGRect) {\n        super.init(frame: frame)\n        setupView()\n    }\n    \n    required init?(coder: NSCoder) {\n        super.init(coder: coder)\n        setupView()\n    }\n    \n    private func setupView() {\n        backgroundColor = UITokens.surface\n        layer.cornerRadius = UITokens.radiusMd\n        layer.borderWidth = 1\n        layer.borderColor = UITokens.border.cgColor\n        \n        addSubview(titleLabel)\n        NSLayoutConstraint.activate([\n            titleLabel.centerXAnchor.constraint(equalTo: centerXAnchor),\n            titleLabel.centerYAnchor.constraint(equalTo: centerYAnchor)\n        ])\n    }\n}\n"
          }
        ],
        "dependencies": []
      }
    },
    "variants": [
      "default",
      "disabled"
    ],
    "a11y": {
      "role": "switch",
      "min_touch_target": "44x44"
    }
  },
  {
    "name": "checkbox",
    "category": "core",
    "description": "Boolean selection control",
    "design_tokens": [
      "color.primary",
      "color.border",
      "radius.sm"
    ],
    "frameworks": {
      "react-native": {
        "files": [
          {
            "name": "Checkbox.tsx",
            "code": "import React from 'react';\nimport { StyleSheet, View, Text, TouchableOpacity, ViewStyle } from 'react-native';\nimport { tokens } from './tokens';\n\nexport type CheckboxVariant = 'default' | 'checked' | 'indeterminate' | 'disabled';\n\ninterface CheckboxProps {\n  style?: ViewStyle;\n  children?: React.ReactNode;\n  variant?: CheckboxVariant;\n}\n\nexport const Checkbox: React.FC<CheckboxProps> = ({ style, children, variant = 'default' }) => {\n  return (\n    <View \n      style={[styles.container, style]} \n      accessibilityRole=\"checkbox\"\n    >\n      <Text style={styles.text}>Checkbox Component</Text>\n      {children}\n    </View>\n  );\n};\n\nconst styles = StyleSheet.create({\n  container: {\n    padding: tokens.spacing.md,\n    borderRadius: tokens.radius.md,\n    backgroundColor: tokens.colors.surface,\n    borderWidth: 1,\n    borderColor: tokens.colors.border,\n    alignItems: 'center',\n    justifyContent: 'center',\n  },\n  text: {\n    fontSize: tokens.typography.body.fontSize,\n    color: tokens.colors.text,\n  },\n});\n"
          }
        ],
        "dependencies": []
      },
      "flutter": {
        "files": [
          {
            "name": "checkbox.dart",
            "code": "import 'package:flutter/material.dart';\nimport 'tokens.dart';\n\nclass Checkbox extends StatelessWidget {\n  final Widget? child;\n  final String variant;\n\n  const Checkbox({\n    Key? key,\n    this.child,\n    this.variant = 'default',\n  }) : super(key: key);\n\n  @override\n  Widget build(BuildContext context) {\n    return Container(\n      padding: const EdgeInsets.all(Tokens.spacingMd),\n      decoration: BoxDecoration(\n        color: Tokens.colorsSurface,\n        borderRadius: BorderRadius.circular(Tokens.radiusMd),\n        border: Border.all(color: Tokens.colorsBorder),\n      ),\n      child: Column(\n        mainAxisSize: MainAxisSize.min,\n        children: [\n          Text(\n            'Checkbox Component',\n            style: TextStyle(color: Tokens.colorsText, fontSize: 16.0),\n          ),\n          if (child != null) child!,\n        ],\n      ),\n    );\n  }\n}\n"
          }
        ],
        "dependencies": []
      },
      "swiftui": {
        "files": [
          {
            "name": "CheckboxView.swift",
            "code": "import SwiftUI\n\nstruct CheckboxView: View {\n    var variant: String = \"default\"\n    \n    var body: some View {\n        VStack {\n            Text(\"Checkbox Component\")\n                .foregroundColor(Tokens.text)\n                .font(.body)\n        }\n        .padding()\n        .background(Tokens.surface)\n        .cornerRadius(Tokens.radiusMd)\n        .overlay(\n            RoundedRectangle(cornerRadius: Tokens.radiusMd)\n                .stroke(Tokens.border, lineWidth: 1)\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "kotlin-compose": {
        "files": [
          {
            "name": "Checkbox.kt",
            "code": "package dev.mobileui.components\n\nimport androidx.compose.foundation.border\nimport androidx.compose.foundation.background\nimport androidx.compose.foundation.layout.*\nimport androidx.compose.foundation.shape.RoundedCornerShape\nimport androidx.compose.material3.Text\nimport androidx.compose.runtime.Composable\nimport androidx.compose.ui.Alignment\nimport androidx.compose.ui.Modifier\nimport androidx.compose.ui.unit.dp\n\n@Composable\nfun CheckboxComponent(\n    modifier: Modifier = Modifier,\n    variant: String = \"default\"\n) {\n    Box(\n        modifier = modifier\n            .background(Tokens.Surface, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .border(1.dp, Tokens.Border, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .padding(16.dp),\n        contentAlignment = Alignment.Center\n    ) {\n        Text(\n            text = \"Checkbox Component\",\n            color = Tokens.Text\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "uikit": {
        "files": [
          {
            "name": "UICheckbox.swift",
            "code": "import UIKit\n\nclass UICheckbox: UIView {\n    var variant: String = \"default\"\n    \n    private let titleLabel: UILabel = {\n        let label = UILabel()\n        label.text = \"Checkbox Component\"\n        label.textColor = UITokens.text\n        label.font = UIFont.systemFont(ofSize: 16)\n        label.translatesAutoresizingMaskIntoConstraints = false\n        return label\n    }()\n    \n    override init(frame: CGRect) {\n        super.init(frame: frame)\n        setupView()\n    }\n    \n    required init?(coder: NSCoder) {\n        super.init(coder: coder)\n        setupView()\n    }\n    \n    private func setupView() {\n        backgroundColor = UITokens.surface\n        layer.cornerRadius = UITokens.radiusMd\n        layer.borderWidth = 1\n        layer.borderColor = UITokens.border.cgColor\n        \n        addSubview(titleLabel)\n        NSLayoutConstraint.activate([\n            titleLabel.centerXAnchor.constraint(equalTo: centerXAnchor),\n            titleLabel.centerYAnchor.constraint(equalTo: centerYAnchor)\n        ])\n    }\n}\n"
          }
        ],
        "dependencies": []
      }
    },
    "variants": [
      "default",
      "checked",
      "indeterminate",
      "disabled"
    ],
    "a11y": {
      "role": "checkbox",
      "min_touch_target": "44x44"
    }
  },
  {
    "name": "radio",
    "category": "core",
    "description": "Single-select control within a group",
    "design_tokens": [
      "color.primary",
      "color.border",
      "radius.full"
    ],
    "frameworks": {
      "react-native": {
        "files": [
          {
            "name": "Radio.tsx",
            "code": "import React from 'react';\nimport { StyleSheet, View, Text, TouchableOpacity, ViewStyle } from 'react-native';\nimport { tokens } from './tokens';\n\nexport type RadioVariant = 'default' | 'selected' | 'disabled';\n\ninterface RadioProps {\n  style?: ViewStyle;\n  children?: React.ReactNode;\n  variant?: RadioVariant;\n}\n\nexport const Radio: React.FC<RadioProps> = ({ style, children, variant = 'default' }) => {\n  return (\n    <View \n      style={[styles.container, style]} \n      accessibilityRole=\"radio\"\n    >\n      <Text style={styles.text}>Radio Component</Text>\n      {children}\n    </View>\n  );\n};\n\nconst styles = StyleSheet.create({\n  container: {\n    padding: tokens.spacing.md,\n    borderRadius: tokens.radius.md,\n    backgroundColor: tokens.colors.surface,\n    borderWidth: 1,\n    borderColor: tokens.colors.border,\n    alignItems: 'center',\n    justifyContent: 'center',\n  },\n  text: {\n    fontSize: tokens.typography.body.fontSize,\n    color: tokens.colors.text,\n  },\n});\n"
          }
        ],
        "dependencies": []
      },
      "flutter": {
        "files": [
          {
            "name": "radio.dart",
            "code": "import 'package:flutter/material.dart';\nimport 'tokens.dart';\n\nclass Radio extends StatelessWidget {\n  final Widget? child;\n  final String variant;\n\n  const Radio({\n    Key? key,\n    this.child,\n    this.variant = 'default',\n  }) : super(key: key);\n\n  @override\n  Widget build(BuildContext context) {\n    return Container(\n      padding: const EdgeInsets.all(Tokens.spacingMd),\n      decoration: BoxDecoration(\n        color: Tokens.colorsSurface,\n        borderRadius: BorderRadius.circular(Tokens.radiusMd),\n        border: Border.all(color: Tokens.colorsBorder),\n      ),\n      child: Column(\n        mainAxisSize: MainAxisSize.min,\n        children: [\n          Text(\n            'Radio Component',\n            style: TextStyle(color: Tokens.colorsText, fontSize: 16.0),\n          ),\n          if (child != null) child!,\n        ],\n      ),\n    );\n  }\n}\n"
          }
        ],
        "dependencies": []
      },
      "swiftui": {
        "files": [
          {
            "name": "RadioView.swift",
            "code": "import SwiftUI\n\nstruct RadioView: View {\n    var variant: String = \"default\"\n    \n    var body: some View {\n        VStack {\n            Text(\"Radio Component\")\n                .foregroundColor(Tokens.text)\n                .font(.body)\n        }\n        .padding()\n        .background(Tokens.surface)\n        .cornerRadius(Tokens.radiusMd)\n        .overlay(\n            RoundedRectangle(cornerRadius: Tokens.radiusMd)\n                .stroke(Tokens.border, lineWidth: 1)\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "kotlin-compose": {
        "files": [
          {
            "name": "Radio.kt",
            "code": "package dev.mobileui.components\n\nimport androidx.compose.foundation.border\nimport androidx.compose.foundation.background\nimport androidx.compose.foundation.layout.*\nimport androidx.compose.foundation.shape.RoundedCornerShape\nimport androidx.compose.material3.Text\nimport androidx.compose.runtime.Composable\nimport androidx.compose.ui.Alignment\nimport androidx.compose.ui.Modifier\nimport androidx.compose.ui.unit.dp\n\n@Composable\nfun RadioComponent(\n    modifier: Modifier = Modifier,\n    variant: String = \"default\"\n) {\n    Box(\n        modifier = modifier\n            .background(Tokens.Surface, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .border(1.dp, Tokens.Border, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .padding(16.dp),\n        contentAlignment = Alignment.Center\n    ) {\n        Text(\n            text = \"Radio Component\",\n            color = Tokens.Text\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "uikit": {
        "files": [
          {
            "name": "UIRadio.swift",
            "code": "import UIKit\n\nclass UIRadio: UIView {\n    var variant: String = \"default\"\n    \n    private let titleLabel: UILabel = {\n        let label = UILabel()\n        label.text = \"Radio Component\"\n        label.textColor = UITokens.text\n        label.font = UIFont.systemFont(ofSize: 16)\n        label.translatesAutoresizingMaskIntoConstraints = false\n        return label\n    }()\n    \n    override init(frame: CGRect) {\n        super.init(frame: frame)\n        setupView()\n    }\n    \n    required init?(coder: NSCoder) {\n        super.init(coder: coder)\n        setupView()\n    }\n    \n    private func setupView() {\n        backgroundColor = UITokens.surface\n        layer.cornerRadius = UITokens.radiusMd\n        layer.borderWidth = 1\n        layer.borderColor = UITokens.border.cgColor\n        \n        addSubview(titleLabel)\n        NSLayoutConstraint.activate([\n            titleLabel.centerXAnchor.constraint(equalTo: centerXAnchor),\n            titleLabel.centerYAnchor.constraint(equalTo: centerYAnchor)\n        ])\n    }\n}\n"
          }
        ],
        "dependencies": []
      }
    },
    "variants": [
      "default",
      "selected",
      "disabled"
    ],
    "a11y": {
      "role": "radio",
      "min_touch_target": "44x44"
    }
  },
  {
    "name": "chip",
    "category": "core",
    "description": "Compact selectable/filter element",
    "design_tokens": [
      "color.surface",
      "radius.full",
      "spacing.xs",
      "typography.caption"
    ],
    "frameworks": {
      "react-native": {
        "files": [
          {
            "name": "Chip.tsx",
            "code": "import React from 'react';\nimport { StyleSheet, View, Text, TouchableOpacity, ViewStyle } from 'react-native';\nimport { tokens } from './tokens';\n\nexport type ChipVariant = 'default' | 'selected' | 'removable';\n\ninterface ChipProps {\n  style?: ViewStyle;\n  children?: React.ReactNode;\n  variant?: ChipVariant;\n}\n\nexport const Chip: React.FC<ChipProps> = ({ style, children, variant = 'default' }) => {\n  return (\n    <View \n      style={[styles.container, style]} \n      accessibilityRole=\"button\"\n    >\n      <Text style={styles.text}>Chip Component</Text>\n      {children}\n    </View>\n  );\n};\n\nconst styles = StyleSheet.create({\n  container: {\n    padding: tokens.spacing.md,\n    borderRadius: tokens.radius.md,\n    backgroundColor: tokens.colors.surface,\n    borderWidth: 1,\n    borderColor: tokens.colors.border,\n    alignItems: 'center',\n    justifyContent: 'center',\n  },\n  text: {\n    fontSize: tokens.typography.body.fontSize,\n    color: tokens.colors.text,\n  },\n});\n"
          }
        ],
        "dependencies": []
      },
      "flutter": {
        "files": [
          {
            "name": "chip.dart",
            "code": "import 'package:flutter/material.dart';\nimport 'tokens.dart';\n\nclass Chip extends StatelessWidget {\n  final Widget? child;\n  final String variant;\n\n  const Chip({\n    Key? key,\n    this.child,\n    this.variant = 'default',\n  }) : super(key: key);\n\n  @override\n  Widget build(BuildContext context) {\n    return Container(\n      padding: const EdgeInsets.all(Tokens.spacingMd),\n      decoration: BoxDecoration(\n        color: Tokens.colorsSurface,\n        borderRadius: BorderRadius.circular(Tokens.radiusMd),\n        border: Border.all(color: Tokens.colorsBorder),\n      ),\n      child: Column(\n        mainAxisSize: MainAxisSize.min,\n        children: [\n          Text(\n            'Chip Component',\n            style: TextStyle(color: Tokens.colorsText, fontSize: 16.0),\n          ),\n          if (child != null) child!,\n        ],\n      ),\n    );\n  }\n}\n"
          }
        ],
        "dependencies": []
      },
      "swiftui": {
        "files": [
          {
            "name": "ChipView.swift",
            "code": "import SwiftUI\n\nstruct ChipView: View {\n    var variant: String = \"default\"\n    \n    var body: some View {\n        VStack {\n            Text(\"Chip Component\")\n                .foregroundColor(Tokens.text)\n                .font(.body)\n        }\n        .padding()\n        .background(Tokens.surface)\n        .cornerRadius(Tokens.radiusMd)\n        .overlay(\n            RoundedRectangle(cornerRadius: Tokens.radiusMd)\n                .stroke(Tokens.border, lineWidth: 1)\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "kotlin-compose": {
        "files": [
          {
            "name": "Chip.kt",
            "code": "package dev.mobileui.components\n\nimport androidx.compose.foundation.border\nimport androidx.compose.foundation.background\nimport androidx.compose.foundation.layout.*\nimport androidx.compose.foundation.shape.RoundedCornerShape\nimport androidx.compose.material3.Text\nimport androidx.compose.runtime.Composable\nimport androidx.compose.ui.Alignment\nimport androidx.compose.ui.Modifier\nimport androidx.compose.ui.unit.dp\n\n@Composable\nfun ChipComponent(\n    modifier: Modifier = Modifier,\n    variant: String = \"default\"\n) {\n    Box(\n        modifier = modifier\n            .background(Tokens.Surface, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .border(1.dp, Tokens.Border, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .padding(16.dp),\n        contentAlignment = Alignment.Center\n    ) {\n        Text(\n            text = \"Chip Component\",\n            color = Tokens.Text\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "uikit": {
        "files": [
          {
            "name": "UIChip.swift",
            "code": "import UIKit\n\nclass UIChip: UIView {\n    var variant: String = \"default\"\n    \n    private let titleLabel: UILabel = {\n        let label = UILabel()\n        label.text = \"Chip Component\"\n        label.textColor = UITokens.text\n        label.font = UIFont.systemFont(ofSize: 16)\n        label.translatesAutoresizingMaskIntoConstraints = false\n        return label\n    }()\n    \n    override init(frame: CGRect) {\n        super.init(frame: frame)\n        setupView()\n    }\n    \n    required init?(coder: NSCoder) {\n        super.init(coder: coder)\n        setupView()\n    }\n    \n    private func setupView() {\n        backgroundColor = UITokens.surface\n        layer.cornerRadius = UITokens.radiusMd\n        layer.borderWidth = 1\n        layer.borderColor = UITokens.border.cgColor\n        \n        addSubview(titleLabel)\n        NSLayoutConstraint.activate([\n            titleLabel.centerXAnchor.constraint(equalTo: centerXAnchor),\n            titleLabel.centerYAnchor.constraint(equalTo: centerYAnchor)\n        ])\n    }\n}\n"
          }
        ],
        "dependencies": []
      }
    },
    "variants": [
      "default",
      "selected",
      "removable"
    ],
    "a11y": {
      "role": "button",
      "min_touch_target": "32x32"
    }
  },
  {
    "name": "divider",
    "category": "core",
    "description": "Horizontal or vertical separator line",
    "design_tokens": [
      "color.border",
      "spacing.xs"
    ],
    "frameworks": {
      "react-native": {
        "files": [
          {
            "name": "Divider.tsx",
            "code": "import React from 'react';\nimport { StyleSheet, View, Text, TouchableOpacity, ViewStyle } from 'react-native';\nimport { tokens } from './tokens';\n\nexport type DividerVariant = 'horizontal' | 'vertical';\n\ninterface DividerProps {\n  style?: ViewStyle;\n  children?: React.ReactNode;\n  variant?: DividerVariant;\n}\n\nexport const Divider: React.FC<DividerProps> = ({ style, children, variant = 'horizontal' }) => {\n  return (\n    <View \n      style={[styles.container, style]} \n      accessibilityRole=\"none\"\n    >\n      <Text style={styles.text}>Divider Component</Text>\n      {children}\n    </View>\n  );\n};\n\nconst styles = StyleSheet.create({\n  container: {\n    padding: tokens.spacing.md,\n    borderRadius: tokens.radius.md,\n    backgroundColor: tokens.colors.surface,\n    borderWidth: 1,\n    borderColor: tokens.colors.border,\n    alignItems: 'center',\n    justifyContent: 'center',\n  },\n  text: {\n    fontSize: tokens.typography.body.fontSize,\n    color: tokens.colors.text,\n  },\n});\n"
          }
        ],
        "dependencies": []
      },
      "flutter": {
        "files": [
          {
            "name": "divider.dart",
            "code": "import 'package:flutter/material.dart';\nimport 'tokens.dart';\n\nclass Divider extends StatelessWidget {\n  final Widget? child;\n  final String variant;\n\n  const Divider({\n    Key? key,\n    this.child,\n    this.variant = 'default',\n  }) : super(key: key);\n\n  @override\n  Widget build(BuildContext context) {\n    return Container(\n      padding: const EdgeInsets.all(Tokens.spacingMd),\n      decoration: BoxDecoration(\n        color: Tokens.colorsSurface,\n        borderRadius: BorderRadius.circular(Tokens.radiusMd),\n        border: Border.all(color: Tokens.colorsBorder),\n      ),\n      child: Column(\n        mainAxisSize: MainAxisSize.min,\n        children: [\n          Text(\n            'Divider Component',\n            style: TextStyle(color: Tokens.colorsText, fontSize: 16.0),\n          ),\n          if (child != null) child!,\n        ],\n      ),\n    );\n  }\n}\n"
          }
        ],
        "dependencies": []
      },
      "swiftui": {
        "files": [
          {
            "name": "DividerView.swift",
            "code": "import SwiftUI\n\nstruct DividerView: View {\n    var variant: String = \"default\"\n    \n    var body: some View {\n        VStack {\n            Text(\"Divider Component\")\n                .foregroundColor(Tokens.text)\n                .font(.body)\n        }\n        .padding()\n        .background(Tokens.surface)\n        .cornerRadius(Tokens.radiusMd)\n        .overlay(\n            RoundedRectangle(cornerRadius: Tokens.radiusMd)\n                .stroke(Tokens.border, lineWidth: 1)\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "kotlin-compose": {
        "files": [
          {
            "name": "Divider.kt",
            "code": "package dev.mobileui.components\n\nimport androidx.compose.foundation.border\nimport androidx.compose.foundation.background\nimport androidx.compose.foundation.layout.*\nimport androidx.compose.foundation.shape.RoundedCornerShape\nimport androidx.compose.material3.Text\nimport androidx.compose.runtime.Composable\nimport androidx.compose.ui.Alignment\nimport androidx.compose.ui.Modifier\nimport androidx.compose.ui.unit.dp\n\n@Composable\nfun DividerComponent(\n    modifier: Modifier = Modifier,\n    variant: String = \"default\"\n) {\n    Box(\n        modifier = modifier\n            .background(Tokens.Surface, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .border(1.dp, Tokens.Border, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .padding(16.dp),\n        contentAlignment = Alignment.Center\n    ) {\n        Text(\n            text = \"Divider Component\",\n            color = Tokens.Text\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "uikit": {
        "files": [
          {
            "name": "UIDivider.swift",
            "code": "import UIKit\n\nclass UIDivider: UIView {\n    var variant: String = \"default\"\n    \n    private let titleLabel: UILabel = {\n        let label = UILabel()\n        label.text = \"Divider Component\"\n        label.textColor = UITokens.text\n        label.font = UIFont.systemFont(ofSize: 16)\n        label.translatesAutoresizingMaskIntoConstraints = false\n        return label\n    }()\n    \n    override init(frame: CGRect) {\n        super.init(frame: frame)\n        setupView()\n    }\n    \n    required init?(coder: NSCoder) {\n        super.init(coder: coder)\n        setupView()\n    }\n    \n    private func setupView() {\n        backgroundColor = UITokens.surface\n        layer.cornerRadius = UITokens.radiusMd\n        layer.borderWidth = 1\n        layer.borderColor = UITokens.border.cgColor\n        \n        addSubview(titleLabel)\n        NSLayoutConstraint.activate([\n            titleLabel.centerXAnchor.constraint(equalTo: centerXAnchor),\n            titleLabel.centerYAnchor.constraint(equalTo: centerYAnchor)\n        ])\n    }\n}\n"
          }
        ],
        "dependencies": []
      }
    },
    "variants": [
      "horizontal",
      "vertical"
    ],
    "a11y": {
      "role": "group"
    }
  },
  {
    "name": "skeleton-loader",
    "category": "core",
    "description": "Placeholder loading shimmer for content",
    "design_tokens": [
      "color.surface",
      "radius.sm",
      "motion.slow"
    ],
    "frameworks": {
      "react-native": {
        "files": [
          {
            "name": "SkeletonLoader.tsx",
            "code": "import React from 'react';\nimport { StyleSheet, View, Text, TouchableOpacity, ViewStyle } from 'react-native';\nimport { tokens } from './tokens';\n\nexport type SkeletonLoaderVariant = 'text' | 'circle' | 'rect';\n\ninterface SkeletonLoaderProps {\n  style?: ViewStyle;\n  children?: React.ReactNode;\n  variant?: SkeletonLoaderVariant;\n}\n\nexport const SkeletonLoader: React.FC<SkeletonLoaderProps> = ({ style, children, variant = 'text' }) => {\n  return (\n    <View \n      style={[styles.container, style]} \n      accessibilityRole=\"none\"\n    >\n      <Text style={styles.text}>SkeletonLoader Component</Text>\n      {children}\n    </View>\n  );\n};\n\nconst styles = StyleSheet.create({\n  container: {\n    padding: tokens.spacing.md,\n    borderRadius: tokens.radius.md,\n    backgroundColor: tokens.colors.surface,\n    borderWidth: 1,\n    borderColor: tokens.colors.border,\n    alignItems: 'center',\n    justifyContent: 'center',\n  },\n  text: {\n    fontSize: tokens.typography.body.fontSize,\n    color: tokens.colors.text,\n  },\n});\n"
          }
        ],
        "dependencies": []
      },
      "flutter": {
        "files": [
          {
            "name": "skeleton_loader.dart",
            "code": "import 'package:flutter/material.dart';\nimport 'tokens.dart';\n\nclass SkeletonLoader extends StatelessWidget {\n  final Widget? child;\n  final String variant;\n\n  const SkeletonLoader({\n    Key? key,\n    this.child,\n    this.variant = 'default',\n  }) : super(key: key);\n\n  @override\n  Widget build(BuildContext context) {\n    return Container(\n      padding: const EdgeInsets.all(Tokens.spacingMd),\n      decoration: BoxDecoration(\n        color: Tokens.colorsSurface,\n        borderRadius: BorderRadius.circular(Tokens.radiusMd),\n        border: Border.all(color: Tokens.colorsBorder),\n      ),\n      child: Column(\n        mainAxisSize: MainAxisSize.min,\n        children: [\n          Text(\n            'SkeletonLoader Component',\n            style: TextStyle(color: Tokens.colorsText, fontSize: 16.0),\n          ),\n          if (child != null) child!,\n        ],\n      ),\n    );\n  }\n}\n"
          }
        ],
        "dependencies": []
      },
      "swiftui": {
        "files": [
          {
            "name": "SkeletonLoaderView.swift",
            "code": "import SwiftUI\n\nstruct SkeletonLoaderView: View {\n    var variant: String = \"default\"\n    \n    var body: some View {\n        VStack {\n            Text(\"SkeletonLoader Component\")\n                .foregroundColor(Tokens.text)\n                .font(.body)\n        }\n        .padding()\n        .background(Tokens.surface)\n        .cornerRadius(Tokens.radiusMd)\n        .overlay(\n            RoundedRectangle(cornerRadius: Tokens.radiusMd)\n                .stroke(Tokens.border, lineWidth: 1)\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "kotlin-compose": {
        "files": [
          {
            "name": "SkeletonLoader.kt",
            "code": "package dev.mobileui.components\n\nimport androidx.compose.foundation.border\nimport androidx.compose.foundation.background\nimport androidx.compose.foundation.layout.*\nimport androidx.compose.foundation.shape.RoundedCornerShape\nimport androidx.compose.material3.Text\nimport androidx.compose.runtime.Composable\nimport androidx.compose.ui.Alignment\nimport androidx.compose.ui.Modifier\nimport androidx.compose.ui.unit.dp\n\n@Composable\nfun SkeletonLoaderComponent(\n    modifier: Modifier = Modifier,\n    variant: String = \"default\"\n) {\n    Box(\n        modifier = modifier\n            .background(Tokens.Surface, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .border(1.dp, Tokens.Border, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .padding(16.dp),\n        contentAlignment = Alignment.Center\n    ) {\n        Text(\n            text = \"SkeletonLoader Component\",\n            color = Tokens.Text\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "uikit": {
        "files": [
          {
            "name": "UISkeletonLoader.swift",
            "code": "import UIKit\n\nclass UISkeletonLoader: UIView {\n    var variant: String = \"default\"\n    \n    private let titleLabel: UILabel = {\n        let label = UILabel()\n        label.text = \"SkeletonLoader Component\"\n        label.textColor = UITokens.text\n        label.font = UIFont.systemFont(ofSize: 16)\n        label.translatesAutoresizingMaskIntoConstraints = false\n        return label\n    }()\n    \n    override init(frame: CGRect) {\n        super.init(frame: frame)\n        setupView()\n    }\n    \n    required init?(coder: NSCoder) {\n        super.init(coder: coder)\n        setupView()\n    }\n    \n    private func setupView() {\n        backgroundColor = UITokens.surface\n        layer.cornerRadius = UITokens.radiusMd\n        layer.borderWidth = 1\n        layer.borderColor = UITokens.border.cgColor\n        \n        addSubview(titleLabel)\n        NSLayoutConstraint.activate([\n            titleLabel.centerXAnchor.constraint(equalTo: centerXAnchor),\n            titleLabel.centerYAnchor.constraint(equalTo: centerYAnchor)\n        ])\n    }\n}\n"
          }
        ],
        "dependencies": []
      }
    },
    "variants": [
      "text",
      "circle",
      "rect"
    ],
    "a11y": {
      "role": "group"
    }
  },
  {
    "name": "toast-snackbar",
    "category": "core",
    "description": "Temporary bottom-of-screen status message",
    "design_tokens": [
      "color.surface",
      "radius.md",
      "spacing.md",
      "elevation.md",
      "motion.fast"
    ],
    "frameworks": {
      "react-native": {
        "files": [
          {
            "name": "ToastSnackbar.tsx",
            "code": "import React from 'react';\nimport { StyleSheet, View, Text, TouchableOpacity, ViewStyle } from 'react-native';\nimport { tokens } from './tokens';\n\nexport type ToastSnackbarVariant = 'default' | 'success' | 'error' | 'with-action';\n\ninterface ToastSnackbarProps {\n  style?: ViewStyle;\n  children?: React.ReactNode;\n  variant?: ToastSnackbarVariant;\n}\n\nexport const ToastSnackbar: React.FC<ToastSnackbarProps> = ({ style, children, variant = 'default' }) => {\n  return (\n    <View \n      style={[styles.container, style]} \n      accessibilityRole=\"none\"\n    >\n      <Text style={styles.text}>ToastSnackbar Component</Text>\n      {children}\n    </View>\n  );\n};\n\nconst styles = StyleSheet.create({\n  container: {\n    padding: tokens.spacing.md,\n    borderRadius: tokens.radius.md,\n    backgroundColor: tokens.colors.surface,\n    borderWidth: 1,\n    borderColor: tokens.colors.border,\n    alignItems: 'center',\n    justifyContent: 'center',\n  },\n  text: {\n    fontSize: tokens.typography.body.fontSize,\n    color: tokens.colors.text,\n  },\n});\n"
          }
        ],
        "dependencies": []
      },
      "flutter": {
        "files": [
          {
            "name": "toast_snackbar.dart",
            "code": "import 'package:flutter/material.dart';\nimport 'tokens.dart';\n\nclass ToastSnackbar extends StatelessWidget {\n  final Widget? child;\n  final String variant;\n\n  const ToastSnackbar({\n    Key? key,\n    this.child,\n    this.variant = 'default',\n  }) : super(key: key);\n\n  @override\n  Widget build(BuildContext context) {\n    return Container(\n      padding: const EdgeInsets.all(Tokens.spacingMd),\n      decoration: BoxDecoration(\n        color: Tokens.colorsSurface,\n        borderRadius: BorderRadius.circular(Tokens.radiusMd),\n        border: Border.all(color: Tokens.colorsBorder),\n      ),\n      child: Column(\n        mainAxisSize: MainAxisSize.min,\n        children: [\n          Text(\n            'ToastSnackbar Component',\n            style: TextStyle(color: Tokens.colorsText, fontSize: 16.0),\n          ),\n          if (child != null) child!,\n        ],\n      ),\n    );\n  }\n}\n"
          }
        ],
        "dependencies": []
      },
      "swiftui": {
        "files": [
          {
            "name": "ToastSnackbarView.swift",
            "code": "import SwiftUI\n\nstruct ToastSnackbarView: View {\n    var variant: String = \"default\"\n    \n    var body: some View {\n        VStack {\n            Text(\"ToastSnackbar Component\")\n                .foregroundColor(Tokens.text)\n                .font(.body)\n        }\n        .padding()\n        .background(Tokens.surface)\n        .cornerRadius(Tokens.radiusMd)\n        .overlay(\n            RoundedRectangle(cornerRadius: Tokens.radiusMd)\n                .stroke(Tokens.border, lineWidth: 1)\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "kotlin-compose": {
        "files": [
          {
            "name": "ToastSnackbar.kt",
            "code": "package dev.mobileui.components\n\nimport androidx.compose.foundation.border\nimport androidx.compose.foundation.background\nimport androidx.compose.foundation.layout.*\nimport androidx.compose.foundation.shape.RoundedCornerShape\nimport androidx.compose.material3.Text\nimport androidx.compose.runtime.Composable\nimport androidx.compose.ui.Alignment\nimport androidx.compose.ui.Modifier\nimport androidx.compose.ui.unit.dp\n\n@Composable\nfun ToastSnackbarComponent(\n    modifier: Modifier = Modifier,\n    variant: String = \"default\"\n) {\n    Box(\n        modifier = modifier\n            .background(Tokens.Surface, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .border(1.dp, Tokens.Border, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .padding(16.dp),\n        contentAlignment = Alignment.Center\n    ) {\n        Text(\n            text = \"ToastSnackbar Component\",\n            color = Tokens.Text\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "uikit": {
        "files": [
          {
            "name": "UIToastSnackbar.swift",
            "code": "import UIKit\n\nclass UIToastSnackbar: UIView {\n    var variant: String = \"default\"\n    \n    private let titleLabel: UILabel = {\n        let label = UILabel()\n        label.text = \"ToastSnackbar Component\"\n        label.textColor = UITokens.text\n        label.font = UIFont.systemFont(ofSize: 16)\n        label.translatesAutoresizingMaskIntoConstraints = false\n        return label\n    }()\n    \n    override init(frame: CGRect) {\n        super.init(frame: frame)\n        setupView()\n    }\n    \n    required init?(coder: NSCoder) {\n        super.init(coder: coder)\n        setupView()\n    }\n    \n    private func setupView() {\n        backgroundColor = UITokens.surface\n        layer.cornerRadius = UITokens.radiusMd\n        layer.borderWidth = 1\n        layer.borderColor = UITokens.border.cgColor\n        \n        addSubview(titleLabel)\n        NSLayoutConstraint.activate([\n            titleLabel.centerXAnchor.constraint(equalTo: centerXAnchor),\n            titleLabel.centerYAnchor.constraint(equalTo: centerYAnchor)\n        ])\n    }\n}\n"
          }
        ],
        "dependencies": []
      }
    },
    "variants": [
      "default",
      "success",
      "error",
      "with-action"
    ],
    "a11y": {
      "role": "status"
    }
  },
  {
    "name": "modal",
    "category": "composite",
    "description": "Centered overlay dialog",
    "design_tokens": [
      "color.surface",
      "radius.lg",
      "elevation.lg",
      "spacing.lg",
      "motion.medium"
    ],
    "frameworks": {
      "react-native": {
        "files": [
          {
            "name": "Modal.tsx",
            "code": "import React from 'react';\nimport { StyleSheet, View, Text, TouchableOpacity, ViewStyle } from 'react-native';\nimport { tokens } from './tokens';\n\nexport type ModalVariant = 'default' | 'fullscreen' | 'confirmation';\n\ninterface ModalProps {\n  style?: ViewStyle;\n  children?: React.ReactNode;\n  variant?: ModalVariant;\n}\n\nexport const Modal: React.FC<ModalProps> = ({ style, children, variant = 'default' }) => {\n  return (\n    <View \n      style={[styles.container, style]} \n      accessibilityRole=\"none\"\n    >\n      <Text style={styles.text}>Modal Component</Text>\n      {children}\n    </View>\n  );\n};\n\nconst styles = StyleSheet.create({\n  container: {\n    padding: tokens.spacing.md,\n    borderRadius: tokens.radius.md,\n    backgroundColor: tokens.colors.surface,\n    borderWidth: 1,\n    borderColor: tokens.colors.border,\n    alignItems: 'center',\n    justifyContent: 'center',\n  },\n  text: {\n    fontSize: tokens.typography.body.fontSize,\n    color: tokens.colors.text,\n  },\n});\n"
          }
        ],
        "dependencies": []
      },
      "flutter": {
        "files": [
          {
            "name": "modal.dart",
            "code": "import 'package:flutter/material.dart';\nimport 'tokens.dart';\n\nclass Modal extends StatelessWidget {\n  final Widget? child;\n  final String variant;\n\n  const Modal({\n    Key? key,\n    this.child,\n    this.variant = 'default',\n  }) : super(key: key);\n\n  @override\n  Widget build(BuildContext context) {\n    return Container(\n      padding: const EdgeInsets.all(Tokens.spacingMd),\n      decoration: BoxDecoration(\n        color: Tokens.colorsSurface,\n        borderRadius: BorderRadius.circular(Tokens.radiusMd),\n        border: Border.all(color: Tokens.colorsBorder),\n      ),\n      child: Column(\n        mainAxisSize: MainAxisSize.min,\n        children: [\n          Text(\n            'Modal Component',\n            style: TextStyle(color: Tokens.colorsText, fontSize: 16.0),\n          ),\n          if (child != null) child!,\n        ],\n      ),\n    );\n  }\n}\n"
          }
        ],
        "dependencies": []
      },
      "swiftui": {
        "files": [
          {
            "name": "ModalView.swift",
            "code": "import SwiftUI\n\nstruct ModalView: View {\n    var variant: String = \"default\"\n    \n    var body: some View {\n        VStack {\n            Text(\"Modal Component\")\n                .foregroundColor(Tokens.text)\n                .font(.body)\n        }\n        .padding()\n        .background(Tokens.surface)\n        .cornerRadius(Tokens.radiusMd)\n        .overlay(\n            RoundedRectangle(cornerRadius: Tokens.radiusMd)\n                .stroke(Tokens.border, lineWidth: 1)\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "kotlin-compose": {
        "files": [
          {
            "name": "Modal.kt",
            "code": "package dev.mobileui.components\n\nimport androidx.compose.foundation.border\nimport androidx.compose.foundation.background\nimport androidx.compose.foundation.layout.*\nimport androidx.compose.foundation.shape.RoundedCornerShape\nimport androidx.compose.material3.Text\nimport androidx.compose.runtime.Composable\nimport androidx.compose.ui.Alignment\nimport androidx.compose.ui.Modifier\nimport androidx.compose.ui.unit.dp\n\n@Composable\nfun ModalComponent(\n    modifier: Modifier = Modifier,\n    variant: String = \"default\"\n) {\n    Box(\n        modifier = modifier\n            .background(Tokens.Surface, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .border(1.dp, Tokens.Border, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .padding(16.dp),\n        contentAlignment = Alignment.Center\n    ) {\n        Text(\n            text = \"Modal Component\",\n            color = Tokens.Text\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "uikit": {
        "files": [
          {
            "name": "UIModal.swift",
            "code": "import UIKit\n\nclass UIModal: UIView {\n    var variant: String = \"default\"\n    \n    private let titleLabel: UILabel = {\n        let label = UILabel()\n        label.text = \"Modal Component\"\n        label.textColor = UITokens.text\n        label.font = UIFont.systemFont(ofSize: 16)\n        label.translatesAutoresizingMaskIntoConstraints = false\n        return label\n    }()\n    \n    override init(frame: CGRect) {\n        super.init(frame: frame)\n        setupView()\n    }\n    \n    required init?(coder: NSCoder) {\n        super.init(coder: coder)\n        setupView()\n    }\n    \n    private func setupView() {\n        backgroundColor = UITokens.surface\n        layer.cornerRadius = UITokens.radiusMd\n        layer.borderWidth = 1\n        layer.borderColor = UITokens.border.cgColor\n        \n        addSubview(titleLabel)\n        NSLayoutConstraint.activate([\n            titleLabel.centerXAnchor.constraint(equalTo: centerXAnchor),\n            titleLabel.centerYAnchor.constraint(equalTo: centerYAnchor)\n        ])\n    }\n}\n"
          }
        ],
        "dependencies": []
      }
    },
    "variants": [
      "default",
      "fullscreen",
      "confirmation"
    ],
    "a11y": {
      "role": "dialog"
    }
  },
  {
    "name": "bottom-sheet",
    "category": "composite",
    "description": "Draggable panel anchored to the bottom of the screen",
    "design_tokens": [
      "color.surface",
      "radius.lg",
      "elevation.lg",
      "spacing.md",
      "motion.medium"
    ],
    "frameworks": {
      "react-native": {
        "files": [
          {
            "name": "BottomSheet.tsx",
            "code": "import React from 'react';\nimport { StyleSheet, View, Text, TouchableOpacity, ViewStyle } from 'react-native';\nimport { tokens } from './tokens';\n\nexport type BottomSheetVariant = 'fixed' | 'draggable' | 'modal';\n\ninterface BottomSheetProps {\n  style?: ViewStyle;\n  children?: React.ReactNode;\n  variant?: BottomSheetVariant;\n}\n\nexport const BottomSheet: React.FC<BottomSheetProps> = ({ style, children, variant = 'fixed' }) => {\n  return (\n    <View \n      style={[styles.container, style]} \n      accessibilityRole=\"none\"\n    >\n      <Text style={styles.text}>BottomSheet Component</Text>\n      {children}\n    </View>\n  );\n};\n\nconst styles = StyleSheet.create({\n  container: {\n    padding: tokens.spacing.md,\n    borderRadius: tokens.radius.md,\n    backgroundColor: tokens.colors.surface,\n    borderWidth: 1,\n    borderColor: tokens.colors.border,\n    alignItems: 'center',\n    justifyContent: 'center',\n  },\n  text: {\n    fontSize: tokens.typography.body.fontSize,\n    color: tokens.colors.text,\n  },\n});\n"
          }
        ],
        "dependencies": [
          "react-native-gesture-handler",
          "react-native-reanimated"
        ]
      },
      "flutter": {
        "files": [
          {
            "name": "bottom_sheet.dart",
            "code": "import 'package:flutter/material.dart';\nimport 'tokens.dart';\n\nclass BottomSheet extends StatelessWidget {\n  final Widget? child;\n  final String variant;\n\n  const BottomSheet({\n    Key? key,\n    this.child,\n    this.variant = 'default',\n  }) : super(key: key);\n\n  @override\n  Widget build(BuildContext context) {\n    return Container(\n      padding: const EdgeInsets.all(Tokens.spacingMd),\n      decoration: BoxDecoration(\n        color: Tokens.colorsSurface,\n        borderRadius: BorderRadius.circular(Tokens.radiusMd),\n        border: Border.all(color: Tokens.colorsBorder),\n      ),\n      child: Column(\n        mainAxisSize: MainAxisSize.min,\n        children: [\n          Text(\n            'BottomSheet Component',\n            style: TextStyle(color: Tokens.colorsText, fontSize: 16.0),\n          ),\n          if (child != null) child!,\n        ],\n      ),\n    );\n  }\n}\n"
          }
        ],
        "dependencies": []
      },
      "swiftui": {
        "files": [
          {
            "name": "BottomSheetView.swift",
            "code": "import SwiftUI\n\nstruct BottomSheetView: View {\n    var variant: String = \"default\"\n    \n    var body: some View {\n        VStack {\n            Text(\"BottomSheet Component\")\n                .foregroundColor(Tokens.text)\n                .font(.body)\n        }\n        .padding()\n        .background(Tokens.surface)\n        .cornerRadius(Tokens.radiusMd)\n        .overlay(\n            RoundedRectangle(cornerRadius: Tokens.radiusMd)\n                .stroke(Tokens.border, lineWidth: 1)\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "kotlin-compose": {
        "files": [
          {
            "name": "BottomSheet.kt",
            "code": "package dev.mobileui.components\n\nimport androidx.compose.foundation.border\nimport androidx.compose.foundation.background\nimport androidx.compose.foundation.layout.*\nimport androidx.compose.foundation.shape.RoundedCornerShape\nimport androidx.compose.material3.Text\nimport androidx.compose.runtime.Composable\nimport androidx.compose.ui.Alignment\nimport androidx.compose.ui.Modifier\nimport androidx.compose.ui.unit.dp\n\n@Composable\nfun BottomSheetComponent(\n    modifier: Modifier = Modifier,\n    variant: String = \"default\"\n) {\n    Box(\n        modifier = modifier\n            .background(Tokens.Surface, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .border(1.dp, Tokens.Border, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .padding(16.dp),\n        contentAlignment = Alignment.Center\n    ) {\n        Text(\n            text = \"BottomSheet Component\",\n            color = Tokens.Text\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "uikit": {
        "files": [
          {
            "name": "UIBottomSheet.swift",
            "code": "import UIKit\n\nclass UIBottomSheet: UIView {\n    var variant: String = \"default\"\n    \n    private let titleLabel: UILabel = {\n        let label = UILabel()\n        label.text = \"BottomSheet Component\"\n        label.textColor = UITokens.text\n        label.font = UIFont.systemFont(ofSize: 16)\n        label.translatesAutoresizingMaskIntoConstraints = false\n        return label\n    }()\n    \n    override init(frame: CGRect) {\n        super.init(frame: frame)\n        setupView()\n    }\n    \n    required init?(coder: NSCoder) {\n        super.init(coder: coder)\n        setupView()\n    }\n    \n    private func setupView() {\n        backgroundColor = UITokens.surface\n        layer.cornerRadius = UITokens.radiusMd\n        layer.borderWidth = 1\n        layer.borderColor = UITokens.border.cgColor\n        \n        addSubview(titleLabel)\n        NSLayoutConstraint.activate([\n            titleLabel.centerXAnchor.constraint(equalTo: centerXAnchor),\n            titleLabel.centerYAnchor.constraint(equalTo: centerYAnchor)\n        ])\n    }\n}\n"
          }
        ],
        "dependencies": []
      }
    },
    "variants": [
      "fixed",
      "draggable",
      "modal"
    ],
    "a11y": {
      "role": "dialog"
    }
  },
  {
    "name": "navigation",
    "category": "composite",
    "description": "Tab bar or drawer navigation shell",
    "design_tokens": [
      "color.surface",
      "color.primary",
      "spacing.sm",
      "typography.caption"
    ],
    "frameworks": {
      "react-native": {
        "files": [
          {
            "name": "Navigation.tsx",
            "code": "import React from 'react';\nimport { StyleSheet, View, Text, TouchableOpacity, ViewStyle } from 'react-native';\nimport { tokens } from './tokens';\n\nexport type NavigationVariant = 'tab-bar' | 'drawer' | 'bottom-nav';\n\ninterface NavigationProps {\n  style?: ViewStyle;\n  children?: React.ReactNode;\n  variant?: NavigationVariant;\n}\n\nexport const Navigation: React.FC<NavigationProps> = ({ style, children, variant = 'tab-bar' }) => {\n  return (\n    <View \n      style={[styles.container, style]} \n      accessibilityRole=\"none\"\n    >\n      <Text style={styles.text}>Navigation Component</Text>\n      {children}\n    </View>\n  );\n};\n\nconst styles = StyleSheet.create({\n  container: {\n    padding: tokens.spacing.md,\n    borderRadius: tokens.radius.md,\n    backgroundColor: tokens.colors.surface,\n    borderWidth: 1,\n    borderColor: tokens.colors.border,\n    alignItems: 'center',\n    justifyContent: 'center',\n  },\n  text: {\n    fontSize: tokens.typography.body.fontSize,\n    color: tokens.colors.text,\n  },\n});\n"
          }
        ],
        "dependencies": []
      },
      "flutter": {
        "files": [
          {
            "name": "navigation.dart",
            "code": "import 'package:flutter/material.dart';\nimport 'tokens.dart';\n\nclass Navigation extends StatelessWidget {\n  final Widget? child;\n  final String variant;\n\n  const Navigation({\n    Key? key,\n    this.child,\n    this.variant = 'default',\n  }) : super(key: key);\n\n  @override\n  Widget build(BuildContext context) {\n    return Container(\n      padding: const EdgeInsets.all(Tokens.spacingMd),\n      decoration: BoxDecoration(\n        color: Tokens.colorsSurface,\n        borderRadius: BorderRadius.circular(Tokens.radiusMd),\n        border: Border.all(color: Tokens.colorsBorder),\n      ),\n      child: Column(\n        mainAxisSize: MainAxisSize.min,\n        children: [\n          Text(\n            'Navigation Component',\n            style: TextStyle(color: Tokens.colorsText, fontSize: 16.0),\n          ),\n          if (child != null) child!,\n        ],\n      ),\n    );\n  }\n}\n"
          }
        ],
        "dependencies": []
      },
      "swiftui": {
        "files": [
          {
            "name": "NavigationView.swift",
            "code": "import SwiftUI\n\nstruct NavigationView: View {\n    var variant: String = \"default\"\n    \n    var body: some View {\n        VStack {\n            Text(\"Navigation Component\")\n                .foregroundColor(Tokens.text)\n                .font(.body)\n        }\n        .padding()\n        .background(Tokens.surface)\n        .cornerRadius(Tokens.radiusMd)\n        .overlay(\n            RoundedRectangle(cornerRadius: Tokens.radiusMd)\n                .stroke(Tokens.border, lineWidth: 1)\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "kotlin-compose": {
        "files": [
          {
            "name": "Navigation.kt",
            "code": "package dev.mobileui.components\n\nimport androidx.compose.foundation.border\nimport androidx.compose.foundation.background\nimport androidx.compose.foundation.layout.*\nimport androidx.compose.foundation.shape.RoundedCornerShape\nimport androidx.compose.material3.Text\nimport androidx.compose.runtime.Composable\nimport androidx.compose.ui.Alignment\nimport androidx.compose.ui.Modifier\nimport androidx.compose.ui.unit.dp\n\n@Composable\nfun NavigationComponent(\n    modifier: Modifier = Modifier,\n    variant: String = \"default\"\n) {\n    Box(\n        modifier = modifier\n            .background(Tokens.Surface, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .border(1.dp, Tokens.Border, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .padding(16.dp),\n        contentAlignment = Alignment.Center\n    ) {\n        Text(\n            text = \"Navigation Component\",\n            color = Tokens.Text\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "uikit": {
        "files": [
          {
            "name": "UINavigation.swift",
            "code": "import UIKit\n\nclass UINavigation: UIView {\n    var variant: String = \"default\"\n    \n    private let titleLabel: UILabel = {\n        let label = UILabel()\n        label.text = \"Navigation Component\"\n        label.textColor = UITokens.text\n        label.font = UIFont.systemFont(ofSize: 16)\n        label.translatesAutoresizingMaskIntoConstraints = false\n        return label\n    }()\n    \n    override init(frame: CGRect) {\n        super.init(frame: frame)\n        setupView()\n    }\n    \n    required init?(coder: NSCoder) {\n        super.init(coder: coder)\n        setupView()\n    }\n    \n    private func setupView() {\n        backgroundColor = UITokens.surface\n        layer.cornerRadius = UITokens.radiusMd\n        layer.borderWidth = 1\n        layer.borderColor = UITokens.border.cgColor\n        \n        addSubview(titleLabel)\n        NSLayoutConstraint.activate([\n            titleLabel.centerXAnchor.constraint(equalTo: centerXAnchor),\n            titleLabel.centerYAnchor.constraint(equalTo: centerYAnchor)\n        ])\n    }\n}\n"
          }
        ],
        "dependencies": []
      }
    },
    "variants": [
      "tab-bar",
      "drawer",
      "bottom-nav"
    ],
    "a11y": {
      "role": "navigation",
      "min_touch_target": "44x44"
    }
  },
  {
    "name": "stepper",
    "category": "composite",
    "description": "Multi-step progress indicator",
    "design_tokens": [
      "color.primary",
      "color.border",
      "spacing.sm",
      "typography.caption"
    ],
    "frameworks": {
      "react-native": {
        "files": [
          {
            "name": "Stepper.tsx",
            "code": "import React from 'react';\nimport { StyleSheet, View, Text, TouchableOpacity, ViewStyle } from 'react-native';\nimport { tokens } from './tokens';\n\nexport type StepperVariant = 'horizontal' | 'vertical' | 'numbered';\n\ninterface StepperProps {\n  style?: ViewStyle;\n  children?: React.ReactNode;\n  variant?: StepperVariant;\n}\n\nexport const Stepper: React.FC<StepperProps> = ({ style, children, variant = 'horizontal' }) => {\n  return (\n    <View \n      style={[styles.container, style]} \n      accessibilityRole=\"none\"\n    >\n      <Text style={styles.text}>Stepper Component</Text>\n      {children}\n    </View>\n  );\n};\n\nconst styles = StyleSheet.create({\n  container: {\n    padding: tokens.spacing.md,\n    borderRadius: tokens.radius.md,\n    backgroundColor: tokens.colors.surface,\n    borderWidth: 1,\n    borderColor: tokens.colors.border,\n    alignItems: 'center',\n    justifyContent: 'center',\n  },\n  text: {\n    fontSize: tokens.typography.body.fontSize,\n    color: tokens.colors.text,\n  },\n});\n"
          }
        ],
        "dependencies": []
      },
      "flutter": {
        "files": [
          {
            "name": "stepper.dart",
            "code": "import 'package:flutter/material.dart';\nimport 'tokens.dart';\n\nclass Stepper extends StatelessWidget {\n  final Widget? child;\n  final String variant;\n\n  const Stepper({\n    Key? key,\n    this.child,\n    this.variant = 'default',\n  }) : super(key: key);\n\n  @override\n  Widget build(BuildContext context) {\n    return Container(\n      padding: const EdgeInsets.all(Tokens.spacingMd),\n      decoration: BoxDecoration(\n        color: Tokens.colorsSurface,\n        borderRadius: BorderRadius.circular(Tokens.radiusMd),\n        border: Border.all(color: Tokens.colorsBorder),\n      ),\n      child: Column(\n        mainAxisSize: MainAxisSize.min,\n        children: [\n          Text(\n            'Stepper Component',\n            style: TextStyle(color: Tokens.colorsText, fontSize: 16.0),\n          ),\n          if (child != null) child!,\n        ],\n      ),\n    );\n  }\n}\n"
          }
        ],
        "dependencies": []
      },
      "swiftui": {
        "files": [
          {
            "name": "StepperView.swift",
            "code": "import SwiftUI\n\nstruct StepperView: View {\n    var variant: String = \"default\"\n    \n    var body: some View {\n        VStack {\n            Text(\"Stepper Component\")\n                .foregroundColor(Tokens.text)\n                .font(.body)\n        }\n        .padding()\n        .background(Tokens.surface)\n        .cornerRadius(Tokens.radiusMd)\n        .overlay(\n            RoundedRectangle(cornerRadius: Tokens.radiusMd)\n                .stroke(Tokens.border, lineWidth: 1)\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "kotlin-compose": {
        "files": [
          {
            "name": "Stepper.kt",
            "code": "package dev.mobileui.components\n\nimport androidx.compose.foundation.border\nimport androidx.compose.foundation.background\nimport androidx.compose.foundation.layout.*\nimport androidx.compose.foundation.shape.RoundedCornerShape\nimport androidx.compose.material3.Text\nimport androidx.compose.runtime.Composable\nimport androidx.compose.ui.Alignment\nimport androidx.compose.ui.Modifier\nimport androidx.compose.ui.unit.dp\n\n@Composable\nfun StepperComponent(\n    modifier: Modifier = Modifier,\n    variant: String = \"default\"\n) {\n    Box(\n        modifier = modifier\n            .background(Tokens.Surface, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .border(1.dp, Tokens.Border, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .padding(16.dp),\n        contentAlignment = Alignment.Center\n    ) {\n        Text(\n            text = \"Stepper Component\",\n            color = Tokens.Text\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "uikit": {
        "files": [
          {
            "name": "UIStepper.swift",
            "code": "import UIKit\n\nclass UIStepper: UIView {\n    var variant: String = \"default\"\n    \n    private let titleLabel: UILabel = {\n        let label = UILabel()\n        label.text = \"Stepper Component\"\n        label.textColor = UITokens.text\n        label.font = UIFont.systemFont(ofSize: 16)\n        label.translatesAutoresizingMaskIntoConstraints = false\n        return label\n    }()\n    \n    override init(frame: CGRect) {\n        super.init(frame: frame)\n        setupView()\n    }\n    \n    required init?(coder: NSCoder) {\n        super.init(coder: coder)\n        setupView()\n    }\n    \n    private func setupView() {\n        backgroundColor = UITokens.surface\n        layer.cornerRadius = UITokens.radiusMd\n        layer.borderWidth = 1\n        layer.borderColor = UITokens.border.cgColor\n        \n        addSubview(titleLabel)\n        NSLayoutConstraint.activate([\n            titleLabel.centerXAnchor.constraint(equalTo: centerXAnchor),\n            titleLabel.centerYAnchor.constraint(equalTo: centerYAnchor)\n        ])\n    }\n}\n"
          }
        ],
        "dependencies": []
      }
    },
    "variants": [
      "horizontal",
      "vertical",
      "numbered"
    ],
    "a11y": {
      "role": "progressbar"
    }
  },
  {
    "name": "segmented-control",
    "category": "composite",
    "description": "Inline multi-option switcher",
    "design_tokens": [
      "color.primary",
      "color.surface",
      "radius.md",
      "spacing.xs"
    ],
    "frameworks": {
      "react-native": {
        "files": [
          {
            "name": "SegmentedControl.tsx",
            "code": "import React from 'react';\nimport { StyleSheet, View, Text, TouchableOpacity, ViewStyle } from 'react-native';\nimport { tokens } from './tokens';\n\nexport type SegmentedControlVariant = 'default' | 'disabled';\n\ninterface SegmentedControlProps {\n  style?: ViewStyle;\n  children?: React.ReactNode;\n  variant?: SegmentedControlVariant;\n}\n\nexport const SegmentedControl: React.FC<SegmentedControlProps> = ({ style, children, variant = 'default' }) => {\n  return (\n    <View \n      style={[styles.container, style]} \n      accessibilityRole=\"tablist\"\n    >\n      <Text style={styles.text}>SegmentedControl Component</Text>\n      {children}\n    </View>\n  );\n};\n\nconst styles = StyleSheet.create({\n  container: {\n    padding: tokens.spacing.md,\n    borderRadius: tokens.radius.md,\n    backgroundColor: tokens.colors.surface,\n    borderWidth: 1,\n    borderColor: tokens.colors.border,\n    alignItems: 'center',\n    justifyContent: 'center',\n  },\n  text: {\n    fontSize: tokens.typography.body.fontSize,\n    color: tokens.colors.text,\n  },\n});\n"
          }
        ],
        "dependencies": []
      },
      "flutter": {
        "files": [
          {
            "name": "segmented_control.dart",
            "code": "import 'package:flutter/material.dart';\nimport 'tokens.dart';\n\nclass SegmentedControl extends StatelessWidget {\n  final Widget? child;\n  final String variant;\n\n  const SegmentedControl({\n    Key? key,\n    this.child,\n    this.variant = 'default',\n  }) : super(key: key);\n\n  @override\n  Widget build(BuildContext context) {\n    return Container(\n      padding: const EdgeInsets.all(Tokens.spacingMd),\n      decoration: BoxDecoration(\n        color: Tokens.colorsSurface,\n        borderRadius: BorderRadius.circular(Tokens.radiusMd),\n        border: Border.all(color: Tokens.colorsBorder),\n      ),\n      child: Column(\n        mainAxisSize: MainAxisSize.min,\n        children: [\n          Text(\n            'SegmentedControl Component',\n            style: TextStyle(color: Tokens.colorsText, fontSize: 16.0),\n          ),\n          if (child != null) child!,\n        ],\n      ),\n    );\n  }\n}\n"
          }
        ],
        "dependencies": []
      },
      "swiftui": {
        "files": [
          {
            "name": "SegmentedControlView.swift",
            "code": "import SwiftUI\n\nstruct SegmentedControlView: View {\n    var variant: String = \"default\"\n    \n    var body: some View {\n        VStack {\n            Text(\"SegmentedControl Component\")\n                .foregroundColor(Tokens.text)\n                .font(.body)\n        }\n        .padding()\n        .background(Tokens.surface)\n        .cornerRadius(Tokens.radiusMd)\n        .overlay(\n            RoundedRectangle(cornerRadius: Tokens.radiusMd)\n                .stroke(Tokens.border, lineWidth: 1)\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "kotlin-compose": {
        "files": [
          {
            "name": "SegmentedControl.kt",
            "code": "package dev.mobileui.components\n\nimport androidx.compose.foundation.border\nimport androidx.compose.foundation.background\nimport androidx.compose.foundation.layout.*\nimport androidx.compose.foundation.shape.RoundedCornerShape\nimport androidx.compose.material3.Text\nimport androidx.compose.runtime.Composable\nimport androidx.compose.ui.Alignment\nimport androidx.compose.ui.Modifier\nimport androidx.compose.ui.unit.dp\n\n@Composable\nfun SegmentedControlComponent(\n    modifier: Modifier = Modifier,\n    variant: String = \"default\"\n) {\n    Box(\n        modifier = modifier\n            .background(Tokens.Surface, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .border(1.dp, Tokens.Border, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .padding(16.dp),\n        contentAlignment = Alignment.Center\n    ) {\n        Text(\n            text = \"SegmentedControl Component\",\n            color = Tokens.Text\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "uikit": {
        "files": [
          {
            "name": "UISegmentedControl.swift",
            "code": "import UIKit\n\nclass UISegmentedControl: UIView {\n    var variant: String = \"default\"\n    \n    private let titleLabel: UILabel = {\n        let label = UILabel()\n        label.text = \"SegmentedControl Component\"\n        label.textColor = UITokens.text\n        label.font = UIFont.systemFont(ofSize: 16)\n        label.translatesAutoresizingMaskIntoConstraints = false\n        return label\n    }()\n    \n    override init(frame: CGRect) {\n        super.init(frame: frame)\n        setupView()\n    }\n    \n    required init?(coder: NSCoder) {\n        super.init(coder: coder)\n        setupView()\n    }\n    \n    private func setupView() {\n        backgroundColor = UITokens.surface\n        layer.cornerRadius = UITokens.radiusMd\n        layer.borderWidth = 1\n        layer.borderColor = UITokens.border.cgColor\n        \n        addSubview(titleLabel)\n        NSLayoutConstraint.activate([\n            titleLabel.centerXAnchor.constraint(equalTo: centerXAnchor),\n            titleLabel.centerYAnchor.constraint(equalTo: centerYAnchor)\n        ])\n    }\n}\n"
          }
        ],
        "dependencies": []
      }
    },
    "variants": [
      "default",
      "disabled"
    ],
    "a11y": {
      "role": "tablist",
      "min_touch_target": "44x44"
    }
  },
  {
    "name": "search-bar",
    "category": "composite",
    "description": "Text input specialized for search with icon/clear",
    "design_tokens": [
      "color.surface",
      "color.border",
      "radius.full",
      "spacing.sm"
    ],
    "frameworks": {
      "react-native": {
        "files": [
          {
            "name": "SearchBar.tsx",
            "code": "import React from 'react';\nimport { StyleSheet, View, Text, TouchableOpacity, ViewStyle } from 'react-native';\nimport { tokens } from './tokens';\n\nexport type SearchBarVariant = 'default' | 'active' | 'with-suggestions';\n\ninterface SearchBarProps {\n  style?: ViewStyle;\n  children?: React.ReactNode;\n  variant?: SearchBarVariant;\n}\n\nexport const SearchBar: React.FC<SearchBarProps> = ({ style, children, variant = 'default' }) => {\n  return (\n    <View \n      style={[styles.container, style]} \n      accessibilityRole=\"search\"\n    >\n      <Text style={styles.text}>SearchBar Component</Text>\n      {children}\n    </View>\n  );\n};\n\nconst styles = StyleSheet.create({\n  container: {\n    padding: tokens.spacing.md,\n    borderRadius: tokens.radius.md,\n    backgroundColor: tokens.colors.surface,\n    borderWidth: 1,\n    borderColor: tokens.colors.border,\n    alignItems: 'center',\n    justifyContent: 'center',\n  },\n  text: {\n    fontSize: tokens.typography.body.fontSize,\n    color: tokens.colors.text,\n  },\n});\n"
          }
        ],
        "dependencies": []
      },
      "flutter": {
        "files": [
          {
            "name": "search_bar.dart",
            "code": "import 'package:flutter/material.dart';\nimport 'tokens.dart';\n\nclass SearchBar extends StatelessWidget {\n  final Widget? child;\n  final String variant;\n\n  const SearchBar({\n    Key? key,\n    this.child,\n    this.variant = 'default',\n  }) : super(key: key);\n\n  @override\n  Widget build(BuildContext context) {\n    return Container(\n      padding: const EdgeInsets.all(Tokens.spacingMd),\n      decoration: BoxDecoration(\n        color: Tokens.colorsSurface,\n        borderRadius: BorderRadius.circular(Tokens.radiusMd),\n        border: Border.all(color: Tokens.colorsBorder),\n      ),\n      child: Column(\n        mainAxisSize: MainAxisSize.min,\n        children: [\n          Text(\n            'SearchBar Component',\n            style: TextStyle(color: Tokens.colorsText, fontSize: 16.0),\n          ),\n          if (child != null) child!,\n        ],\n      ),\n    );\n  }\n}\n"
          }
        ],
        "dependencies": []
      },
      "swiftui": {
        "files": [
          {
            "name": "SearchBarView.swift",
            "code": "import SwiftUI\n\nstruct SearchBarView: View {\n    var variant: String = \"default\"\n    \n    var body: some View {\n        VStack {\n            Text(\"SearchBar Component\")\n                .foregroundColor(Tokens.text)\n                .font(.body)\n        }\n        .padding()\n        .background(Tokens.surface)\n        .cornerRadius(Tokens.radiusMd)\n        .overlay(\n            RoundedRectangle(cornerRadius: Tokens.radiusMd)\n                .stroke(Tokens.border, lineWidth: 1)\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "kotlin-compose": {
        "files": [
          {
            "name": "SearchBar.kt",
            "code": "package dev.mobileui.components\n\nimport androidx.compose.foundation.border\nimport androidx.compose.foundation.background\nimport androidx.compose.foundation.layout.*\nimport androidx.compose.foundation.shape.RoundedCornerShape\nimport androidx.compose.material3.Text\nimport androidx.compose.runtime.Composable\nimport androidx.compose.ui.Alignment\nimport androidx.compose.ui.Modifier\nimport androidx.compose.ui.unit.dp\n\n@Composable\nfun SearchBarComponent(\n    modifier: Modifier = Modifier,\n    variant: String = \"default\"\n) {\n    Box(\n        modifier = modifier\n            .background(Tokens.Surface, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .border(1.dp, Tokens.Border, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .padding(16.dp),\n        contentAlignment = Alignment.Center\n    ) {\n        Text(\n            text = \"SearchBar Component\",\n            color = Tokens.Text\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "uikit": {
        "files": [
          {
            "name": "UISearchBar.swift",
            "code": "import UIKit\n\nclass UISearchBar: UIView {\n    var variant: String = \"default\"\n    \n    private let titleLabel: UILabel = {\n        let label = UILabel()\n        label.text = \"SearchBar Component\"\n        label.textColor = UITokens.text\n        label.font = UIFont.systemFont(ofSize: 16)\n        label.translatesAutoresizingMaskIntoConstraints = false\n        return label\n    }()\n    \n    override init(frame: CGRect) {\n        super.init(frame: frame)\n        setupView()\n    }\n    \n    required init?(coder: NSCoder) {\n        super.init(coder: coder)\n        setupView()\n    }\n    \n    private func setupView() {\n        backgroundColor = UITokens.surface\n        layer.cornerRadius = UITokens.radiusMd\n        layer.borderWidth = 1\n        layer.borderColor = UITokens.border.cgColor\n        \n        addSubview(titleLabel)\n        NSLayoutConstraint.activate([\n            titleLabel.centerXAnchor.constraint(equalTo: centerXAnchor),\n            titleLabel.centerYAnchor.constraint(equalTo: centerYAnchor)\n        ])\n    }\n}\n"
          }
        ],
        "dependencies": []
      }
    },
    "variants": [
      "default",
      "active",
      "with-suggestions"
    ],
    "a11y": {
      "role": "searchbox",
      "min_touch_target": "44x44"
    }
  },
  {
    "name": "rating",
    "category": "composite",
    "description": "Star or icon-based rating selector",
    "design_tokens": [
      "color.primary",
      "spacing.xs"
    ],
    "frameworks": {
      "react-native": {
        "files": [
          {
            "name": "Rating.tsx",
            "code": "import React from 'react';\nimport { StyleSheet, View, Text, TouchableOpacity, ViewStyle } from 'react-native';\nimport { tokens } from './tokens';\n\nexport type RatingVariant = 'display-only' | 'interactive';\n\ninterface RatingProps {\n  style?: ViewStyle;\n  children?: React.ReactNode;\n  variant?: RatingVariant;\n}\n\nexport const Rating: React.FC<RatingProps> = ({ style, children, variant = 'display-only' }) => {\n  return (\n    <View \n      style={[styles.container, style]} \n      accessibilityRole=\"adjustable\"\n    >\n      <Text style={styles.text}>Rating Component</Text>\n      {children}\n    </View>\n  );\n};\n\nconst styles = StyleSheet.create({\n  container: {\n    padding: tokens.spacing.md,\n    borderRadius: tokens.radius.md,\n    backgroundColor: tokens.colors.surface,\n    borderWidth: 1,\n    borderColor: tokens.colors.border,\n    alignItems: 'center',\n    justifyContent: 'center',\n  },\n  text: {\n    fontSize: tokens.typography.body.fontSize,\n    color: tokens.colors.text,\n  },\n});\n"
          }
        ],
        "dependencies": []
      },
      "flutter": {
        "files": [
          {
            "name": "rating.dart",
            "code": "import 'package:flutter/material.dart';\nimport 'tokens.dart';\n\nclass Rating extends StatelessWidget {\n  final Widget? child;\n  final String variant;\n\n  const Rating({\n    Key? key,\n    this.child,\n    this.variant = 'default',\n  }) : super(key: key);\n\n  @override\n  Widget build(BuildContext context) {\n    return Container(\n      padding: const EdgeInsets.all(Tokens.spacingMd),\n      decoration: BoxDecoration(\n        color: Tokens.colorsSurface,\n        borderRadius: BorderRadius.circular(Tokens.radiusMd),\n        border: Border.all(color: Tokens.colorsBorder),\n      ),\n      child: Column(\n        mainAxisSize: MainAxisSize.min,\n        children: [\n          Text(\n            'Rating Component',\n            style: TextStyle(color: Tokens.colorsText, fontSize: 16.0),\n          ),\n          if (child != null) child!,\n        ],\n      ),\n    );\n  }\n}\n"
          }
        ],
        "dependencies": []
      },
      "swiftui": {
        "files": [
          {
            "name": "RatingView.swift",
            "code": "import SwiftUI\n\nstruct RatingView: View {\n    var variant: String = \"default\"\n    \n    var body: some View {\n        VStack {\n            Text(\"Rating Component\")\n                .foregroundColor(Tokens.text)\n                .font(.body)\n        }\n        .padding()\n        .background(Tokens.surface)\n        .cornerRadius(Tokens.radiusMd)\n        .overlay(\n            RoundedRectangle(cornerRadius: Tokens.radiusMd)\n                .stroke(Tokens.border, lineWidth: 1)\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "kotlin-compose": {
        "files": [
          {
            "name": "Rating.kt",
            "code": "package dev.mobileui.components\n\nimport androidx.compose.foundation.border\nimport androidx.compose.foundation.background\nimport androidx.compose.foundation.layout.*\nimport androidx.compose.foundation.shape.RoundedCornerShape\nimport androidx.compose.material3.Text\nimport androidx.compose.runtime.Composable\nimport androidx.compose.ui.Alignment\nimport androidx.compose.ui.Modifier\nimport androidx.compose.ui.unit.dp\n\n@Composable\nfun RatingComponent(\n    modifier: Modifier = Modifier,\n    variant: String = \"default\"\n) {\n    Box(\n        modifier = modifier\n            .background(Tokens.Surface, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .border(1.dp, Tokens.Border, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .padding(16.dp),\n        contentAlignment = Alignment.Center\n    ) {\n        Text(\n            text = \"Rating Component\",\n            color = Tokens.Text\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "uikit": {
        "files": [
          {
            "name": "UIRating.swift",
            "code": "import UIKit\n\nclass UIRating: UIView {\n    var variant: String = \"default\"\n    \n    private let titleLabel: UILabel = {\n        let label = UILabel()\n        label.text = \"Rating Component\"\n        label.textColor = UITokens.text\n        label.font = UIFont.systemFont(ofSize: 16)\n        label.translatesAutoresizingMaskIntoConstraints = false\n        return label\n    }()\n    \n    override init(frame: CGRect) {\n        super.init(frame: frame)\n        setupView()\n    }\n    \n    required init?(coder: NSCoder) {\n        super.init(coder: coder)\n        setupView()\n    }\n    \n    private func setupView() {\n        backgroundColor = UITokens.surface\n        layer.cornerRadius = UITokens.radiusMd\n        layer.borderWidth = 1\n        layer.borderColor = UITokens.border.cgColor\n        \n        addSubview(titleLabel)\n        NSLayoutConstraint.activate([\n            titleLabel.centerXAnchor.constraint(equalTo: centerXAnchor),\n            titleLabel.centerYAnchor.constraint(equalTo: centerYAnchor)\n        ])\n    }\n}\n"
          }
        ],
        "dependencies": []
      }
    },
    "variants": [
      "display-only",
      "interactive"
    ],
    "a11y": {
      "role": "slider",
      "min_touch_target": "44x44"
    }
  },
  {
    "name": "slider",
    "category": "composite",
    "description": "Draggable value-range control",
    "design_tokens": [
      "color.primary",
      "color.border",
      "radius.full",
      "motion.fast"
    ],
    "frameworks": {
      "react-native": {
        "files": [
          {
            "name": "Slider.tsx",
            "code": "import React from 'react';\nimport { StyleSheet, View, Text, TouchableOpacity, ViewStyle } from 'react-native';\nimport { tokens } from './tokens';\n\nexport type SliderVariant = 'default' | 'range' | 'disabled';\n\ninterface SliderProps {\n  style?: ViewStyle;\n  children?: React.ReactNode;\n  variant?: SliderVariant;\n}\n\nexport const Slider: React.FC<SliderProps> = ({ style, children, variant = 'default' }) => {\n  return (\n    <View \n      style={[styles.container, style]} \n      accessibilityRole=\"adjustable\"\n    >\n      <Text style={styles.text}>Slider Component</Text>\n      {children}\n    </View>\n  );\n};\n\nconst styles = StyleSheet.create({\n  container: {\n    padding: tokens.spacing.md,\n    borderRadius: tokens.radius.md,\n    backgroundColor: tokens.colors.surface,\n    borderWidth: 1,\n    borderColor: tokens.colors.border,\n    alignItems: 'center',\n    justifyContent: 'center',\n  },\n  text: {\n    fontSize: tokens.typography.body.fontSize,\n    color: tokens.colors.text,\n  },\n});\n"
          }
        ],
        "dependencies": []
      },
      "flutter": {
        "files": [
          {
            "name": "slider.dart",
            "code": "import 'package:flutter/material.dart';\nimport 'tokens.dart';\n\nclass Slider extends StatelessWidget {\n  final Widget? child;\n  final String variant;\n\n  const Slider({\n    Key? key,\n    this.child,\n    this.variant = 'default',\n  }) : super(key: key);\n\n  @override\n  Widget build(BuildContext context) {\n    return Container(\n      padding: const EdgeInsets.all(Tokens.spacingMd),\n      decoration: BoxDecoration(\n        color: Tokens.colorsSurface,\n        borderRadius: BorderRadius.circular(Tokens.radiusMd),\n        border: Border.all(color: Tokens.colorsBorder),\n      ),\n      child: Column(\n        mainAxisSize: MainAxisSize.min,\n        children: [\n          Text(\n            'Slider Component',\n            style: TextStyle(color: Tokens.colorsText, fontSize: 16.0),\n          ),\n          if (child != null) child!,\n        ],\n      ),\n    );\n  }\n}\n"
          }
        ],
        "dependencies": []
      },
      "swiftui": {
        "files": [
          {
            "name": "SliderView.swift",
            "code": "import SwiftUI\n\nstruct SliderView: View {\n    var variant: String = \"default\"\n    \n    var body: some View {\n        VStack {\n            Text(\"Slider Component\")\n                .foregroundColor(Tokens.text)\n                .font(.body)\n        }\n        .padding()\n        .background(Tokens.surface)\n        .cornerRadius(Tokens.radiusMd)\n        .overlay(\n            RoundedRectangle(cornerRadius: Tokens.radiusMd)\n                .stroke(Tokens.border, lineWidth: 1)\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "kotlin-compose": {
        "files": [
          {
            "name": "Slider.kt",
            "code": "package dev.mobileui.components\n\nimport androidx.compose.foundation.border\nimport androidx.compose.foundation.background\nimport androidx.compose.foundation.layout.*\nimport androidx.compose.foundation.shape.RoundedCornerShape\nimport androidx.compose.material3.Text\nimport androidx.compose.runtime.Composable\nimport androidx.compose.ui.Alignment\nimport androidx.compose.ui.Modifier\nimport androidx.compose.ui.unit.dp\n\n@Composable\nfun SliderComponent(\n    modifier: Modifier = Modifier,\n    variant: String = \"default\"\n) {\n    Box(\n        modifier = modifier\n            .background(Tokens.Surface, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .border(1.dp, Tokens.Border, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .padding(16.dp),\n        contentAlignment = Alignment.Center\n    ) {\n        Text(\n            text = \"Slider Component\",\n            color = Tokens.Text\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "uikit": {
        "files": [
          {
            "name": "UISlider.swift",
            "code": "import UIKit\n\nclass UISlider: UIView {\n    var variant: String = \"default\"\n    \n    private let titleLabel: UILabel = {\n        let label = UILabel()\n        label.text = \"Slider Component\"\n        label.textColor = UITokens.text\n        label.font = UIFont.systemFont(ofSize: 16)\n        label.translatesAutoresizingMaskIntoConstraints = false\n        return label\n    }()\n    \n    override init(frame: CGRect) {\n        super.init(frame: frame)\n        setupView()\n    }\n    \n    required init?(coder: NSCoder) {\n        super.init(coder: coder)\n        setupView()\n    }\n    \n    private func setupView() {\n        backgroundColor = UITokens.surface\n        layer.cornerRadius = UITokens.radiusMd\n        layer.borderWidth = 1\n        layer.borderColor = UITokens.border.cgColor\n        \n        addSubview(titleLabel)\n        NSLayoutConstraint.activate([\n            titleLabel.centerXAnchor.constraint(equalTo: centerXAnchor),\n            titleLabel.centerYAnchor.constraint(equalTo: centerYAnchor)\n        ])\n    }\n}\n"
          }
        ],
        "dependencies": []
      }
    },
    "variants": [
      "default",
      "range",
      "disabled"
    ],
    "a11y": {
      "role": "slider",
      "min_touch_target": "44x44"
    }
  },
  {
    "name": "date-time-picker",
    "category": "composite",
    "description": "Date and/or time selection control",
    "design_tokens": [
      "color.surface",
      "color.primary",
      "radius.md",
      "spacing.md",
      "typography.body"
    ],
    "frameworks": {
      "react-native": {
        "files": [
          {
            "name": "DateTimePicker.tsx",
            "code": "import React from 'react';\nimport { StyleSheet, View, Text, TouchableOpacity, ViewStyle } from 'react-native';\nimport { tokens } from './tokens';\n\nexport type DateTimePickerVariant = 'date' | 'time' | 'date-time';\n\ninterface DateTimePickerProps {\n  style?: ViewStyle;\n  children?: React.ReactNode;\n  variant?: DateTimePickerVariant;\n}\n\nexport const DateTimePicker: React.FC<DateTimePickerProps> = ({ style, children, variant = 'date' }) => {\n  return (\n    <View \n      style={[styles.container, style]} \n      accessibilityRole=\"none\"\n    >\n      <Text style={styles.text}>DateTimePicker Component</Text>\n      {children}\n    </View>\n  );\n};\n\nconst styles = StyleSheet.create({\n  container: {\n    padding: tokens.spacing.md,\n    borderRadius: tokens.radius.md,\n    backgroundColor: tokens.colors.surface,\n    borderWidth: 1,\n    borderColor: tokens.colors.border,\n    alignItems: 'center',\n    justifyContent: 'center',\n  },\n  text: {\n    fontSize: tokens.typography.body.fontSize,\n    color: tokens.colors.text,\n  },\n});\n"
          }
        ],
        "dependencies": [
          "@react-native-community/datetimepicker"
        ]
      },
      "flutter": {
        "files": [
          {
            "name": "date_time_picker.dart",
            "code": "import 'package:flutter/material.dart';\nimport 'tokens.dart';\n\nclass DateTimePicker extends StatelessWidget {\n  final Widget? child;\n  final String variant;\n\n  const DateTimePicker({\n    Key? key,\n    this.child,\n    this.variant = 'default',\n  }) : super(key: key);\n\n  @override\n  Widget build(BuildContext context) {\n    return Container(\n      padding: const EdgeInsets.all(Tokens.spacingMd),\n      decoration: BoxDecoration(\n        color: Tokens.colorsSurface,\n        borderRadius: BorderRadius.circular(Tokens.radiusMd),\n        border: Border.all(color: Tokens.colorsBorder),\n      ),\n      child: Column(\n        mainAxisSize: MainAxisSize.min,\n        children: [\n          Text(\n            'DateTimePicker Component',\n            style: TextStyle(color: Tokens.colorsText, fontSize: 16.0),\n          ),\n          if (child != null) child!,\n        ],\n      ),\n    );\n  }\n}\n"
          }
        ],
        "dependencies": []
      },
      "swiftui": {
        "files": [
          {
            "name": "DateTimePickerView.swift",
            "code": "import SwiftUI\n\nstruct DateTimePickerView: View {\n    var variant: String = \"default\"\n    \n    var body: some View {\n        VStack {\n            Text(\"DateTimePicker Component\")\n                .foregroundColor(Tokens.text)\n                .font(.body)\n        }\n        .padding()\n        .background(Tokens.surface)\n        .cornerRadius(Tokens.radiusMd)\n        .overlay(\n            RoundedRectangle(cornerRadius: Tokens.radiusMd)\n                .stroke(Tokens.border, lineWidth: 1)\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "kotlin-compose": {
        "files": [
          {
            "name": "DateTimePicker.kt",
            "code": "package dev.mobileui.components\n\nimport androidx.compose.foundation.border\nimport androidx.compose.foundation.background\nimport androidx.compose.foundation.layout.*\nimport androidx.compose.foundation.shape.RoundedCornerShape\nimport androidx.compose.material3.Text\nimport androidx.compose.runtime.Composable\nimport androidx.compose.ui.Alignment\nimport androidx.compose.ui.Modifier\nimport androidx.compose.ui.unit.dp\n\n@Composable\nfun DateTimePickerComponent(\n    modifier: Modifier = Modifier,\n    variant: String = \"default\"\n) {\n    Box(\n        modifier = modifier\n            .background(Tokens.Surface, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .border(1.dp, Tokens.Border, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .padding(16.dp),\n        contentAlignment = Alignment.Center\n    ) {\n        Text(\n            text = \"DateTimePicker Component\",\n            color = Tokens.Text\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "uikit": {
        "files": [
          {
            "name": "UIDateTimePicker.swift",
            "code": "import UIKit\n\nclass UIDateTimePicker: UIView {\n    var variant: String = \"default\"\n    \n    private let titleLabel: UILabel = {\n        let label = UILabel()\n        label.text = \"DateTimePicker Component\"\n        label.textColor = UITokens.text\n        label.font = UIFont.systemFont(ofSize: 16)\n        label.translatesAutoresizingMaskIntoConstraints = false\n        return label\n    }()\n    \n    override init(frame: CGRect) {\n        super.init(frame: frame)\n        setupView()\n    }\n    \n    required init?(coder: NSCoder) {\n        super.init(coder: coder)\n        setupView()\n    }\n    \n    private func setupView() {\n        backgroundColor = UITokens.surface\n        layer.cornerRadius = UITokens.radiusMd\n        layer.borderWidth = 1\n        layer.borderColor = UITokens.border.cgColor\n        \n        addSubview(titleLabel)\n        NSLayoutConstraint.activate([\n            titleLabel.centerXAnchor.constraint(equalTo: centerXAnchor),\n            titleLabel.centerYAnchor.constraint(equalTo: centerYAnchor)\n        ])\n    }\n}\n"
          }
        ],
        "dependencies": []
      }
    },
    "variants": [
      "date",
      "time",
      "date-time"
    ],
    "a11y": {
      "role": "dialog",
      "min_touch_target": "44x44"
    }
  },
  {
    "name": "profile-card",
    "category": "domain",
    "description": "User profile summary card with avatar, name, meta",
    "design_tokens": [
      "color.surface",
      "radius.lg",
      "spacing.md",
      "typography.title"
    ],
    "frameworks": {
      "react-native": {
        "files": [
          {
            "name": "ProfileCard.tsx",
            "code": "import React from 'react';\nimport { StyleSheet, View, Text, TouchableOpacity, ViewStyle } from 'react-native';\nimport { tokens } from './tokens';\n\nexport type ProfileCardVariant = 'compact' | 'expanded';\n\ninterface ProfileCardProps {\n  style?: ViewStyle;\n  children?: React.ReactNode;\n  variant?: ProfileCardVariant;\n}\n\nexport const ProfileCard: React.FC<ProfileCardProps> = ({ style, children, variant = 'compact' }) => {\n  return (\n    <View \n      style={[styles.container, style]} \n      accessibilityRole=\"none\"\n    >\n      <Text style={styles.text}>ProfileCard Component</Text>\n      {children}\n    </View>\n  );\n};\n\nconst styles = StyleSheet.create({\n  container: {\n    padding: tokens.spacing.md,\n    borderRadius: tokens.radius.md,\n    backgroundColor: tokens.colors.surface,\n    borderWidth: 1,\n    borderColor: tokens.colors.border,\n    alignItems: 'center',\n    justifyContent: 'center',\n  },\n  text: {\n    fontSize: tokens.typography.body.fontSize,\n    color: tokens.colors.text,\n  },\n});\n"
          }
        ],
        "dependencies": []
      },
      "flutter": {
        "files": [
          {
            "name": "profile_card.dart",
            "code": "import 'package:flutter/material.dart';\nimport 'tokens.dart';\n\nclass ProfileCard extends StatelessWidget {\n  final Widget? child;\n  final String variant;\n\n  const ProfileCard({\n    Key? key,\n    this.child,\n    this.variant = 'default',\n  }) : super(key: key);\n\n  @override\n  Widget build(BuildContext context) {\n    return Container(\n      padding: const EdgeInsets.all(Tokens.spacingMd),\n      decoration: BoxDecoration(\n        color: Tokens.colorsSurface,\n        borderRadius: BorderRadius.circular(Tokens.radiusMd),\n        border: Border.all(color: Tokens.colorsBorder),\n      ),\n      child: Column(\n        mainAxisSize: MainAxisSize.min,\n        children: [\n          Text(\n            'ProfileCard Component',\n            style: TextStyle(color: Tokens.colorsText, fontSize: 16.0),\n          ),\n          if (child != null) child!,\n        ],\n      ),\n    );\n  }\n}\n"
          }
        ],
        "dependencies": []
      },
      "swiftui": {
        "files": [
          {
            "name": "ProfileCardView.swift",
            "code": "import SwiftUI\n\nstruct ProfileCardView: View {\n    var variant: String = \"default\"\n    \n    var body: some View {\n        VStack {\n            Text(\"ProfileCard Component\")\n                .foregroundColor(Tokens.text)\n                .font(.body)\n        }\n        .padding()\n        .background(Tokens.surface)\n        .cornerRadius(Tokens.radiusMd)\n        .overlay(\n            RoundedRectangle(cornerRadius: Tokens.radiusMd)\n                .stroke(Tokens.border, lineWidth: 1)\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "kotlin-compose": {
        "files": [
          {
            "name": "ProfileCard.kt",
            "code": "package dev.mobileui.components\n\nimport androidx.compose.foundation.border\nimport androidx.compose.foundation.background\nimport androidx.compose.foundation.layout.*\nimport androidx.compose.foundation.shape.RoundedCornerShape\nimport androidx.compose.material3.Text\nimport androidx.compose.runtime.Composable\nimport androidx.compose.ui.Alignment\nimport androidx.compose.ui.Modifier\nimport androidx.compose.ui.unit.dp\n\n@Composable\nfun ProfileCardComponent(\n    modifier: Modifier = Modifier,\n    variant: String = \"default\"\n) {\n    Box(\n        modifier = modifier\n            .background(Tokens.Surface, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .border(1.dp, Tokens.Border, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .padding(16.dp),\n        contentAlignment = Alignment.Center\n    ) {\n        Text(\n            text = \"ProfileCard Component\",\n            color = Tokens.Text\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "uikit": {
        "files": [
          {
            "name": "UIProfileCard.swift",
            "code": "import UIKit\n\nclass UIProfileCard: UIView {\n    var variant: String = \"default\"\n    \n    private let titleLabel: UILabel = {\n        let label = UILabel()\n        label.text = \"ProfileCard Component\"\n        label.textColor = UITokens.text\n        label.font = UIFont.systemFont(ofSize: 16)\n        label.translatesAutoresizingMaskIntoConstraints = false\n        return label\n    }()\n    \n    override init(frame: CGRect) {\n        super.init(frame: frame)\n        setupView()\n    }\n    \n    required init?(coder: NSCoder) {\n        super.init(coder: coder)\n        setupView()\n    }\n    \n    private func setupView() {\n        backgroundColor = UITokens.surface\n        layer.cornerRadius = UITokens.radiusMd\n        layer.borderWidth = 1\n        layer.borderColor = UITokens.border.cgColor\n        \n        addSubview(titleLabel)\n        NSLayoutConstraint.activate([\n            titleLabel.centerXAnchor.constraint(equalTo: centerXAnchor),\n            titleLabel.centerYAnchor.constraint(equalTo: centerYAnchor)\n        ])\n    }\n}\n"
          }
        ],
        "dependencies": []
      }
    },
    "variants": [
      "compact",
      "expanded"
    ],
    "a11y": {
      "role": "group"
    }
  },
  {
    "name": "product-card",
    "category": "domain",
    "description": "E-commerce product preview card",
    "design_tokens": [
      "color.surface",
      "radius.md",
      "spacing.sm",
      "typography.label",
      "typography.caption"
    ],
    "frameworks": {
      "react-native": {
        "files": [
          {
            "name": "ProductCard.tsx",
            "code": "import React from 'react';\nimport { StyleSheet, View, Text, TouchableOpacity, ViewStyle } from 'react-native';\nimport { tokens } from './tokens';\n\nexport type ProductCardVariant = 'grid' | 'list';\n\ninterface ProductCardProps {\n  style?: ViewStyle;\n  children?: React.ReactNode;\n  variant?: ProductCardVariant;\n}\n\nexport const ProductCard: React.FC<ProductCardProps> = ({ style, children, variant = 'grid' }) => {\n  return (\n    <View \n      style={[styles.container, style]} \n      accessibilityRole=\"none\"\n    >\n      <Text style={styles.text}>ProductCard Component</Text>\n      {children}\n    </View>\n  );\n};\n\nconst styles = StyleSheet.create({\n  container: {\n    padding: tokens.spacing.md,\n    borderRadius: tokens.radius.md,\n    backgroundColor: tokens.colors.surface,\n    borderWidth: 1,\n    borderColor: tokens.colors.border,\n    alignItems: 'center',\n    justifyContent: 'center',\n  },\n  text: {\n    fontSize: tokens.typography.body.fontSize,\n    color: tokens.colors.text,\n  },\n});\n"
          }
        ],
        "dependencies": []
      },
      "flutter": {
        "files": [
          {
            "name": "product_card.dart",
            "code": "import 'package:flutter/material.dart';\nimport 'tokens.dart';\n\nclass ProductCard extends StatelessWidget {\n  final Widget? child;\n  final String variant;\n\n  const ProductCard({\n    Key? key,\n    this.child,\n    this.variant = 'default',\n  }) : super(key: key);\n\n  @override\n  Widget build(BuildContext context) {\n    return Container(\n      padding: const EdgeInsets.all(Tokens.spacingMd),\n      decoration: BoxDecoration(\n        color: Tokens.colorsSurface,\n        borderRadius: BorderRadius.circular(Tokens.radiusMd),\n        border: Border.all(color: Tokens.colorsBorder),\n      ),\n      child: Column(\n        mainAxisSize: MainAxisSize.min,\n        children: [\n          Text(\n            'ProductCard Component',\n            style: TextStyle(color: Tokens.colorsText, fontSize: 16.0),\n          ),\n          if (child != null) child!,\n        ],\n      ),\n    );\n  }\n}\n"
          }
        ],
        "dependencies": []
      },
      "swiftui": {
        "files": [
          {
            "name": "ProductCardView.swift",
            "code": "import SwiftUI\n\nstruct ProductCardView: View {\n    var variant: String = \"default\"\n    \n    var body: some View {\n        VStack {\n            Text(\"ProductCard Component\")\n                .foregroundColor(Tokens.text)\n                .font(.body)\n        }\n        .padding()\n        .background(Tokens.surface)\n        .cornerRadius(Tokens.radiusMd)\n        .overlay(\n            RoundedRectangle(cornerRadius: Tokens.radiusMd)\n                .stroke(Tokens.border, lineWidth: 1)\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "kotlin-compose": {
        "files": [
          {
            "name": "ProductCard.kt",
            "code": "package dev.mobileui.components\n\nimport androidx.compose.foundation.border\nimport androidx.compose.foundation.background\nimport androidx.compose.foundation.layout.*\nimport androidx.compose.foundation.shape.RoundedCornerShape\nimport androidx.compose.material3.Text\nimport androidx.compose.runtime.Composable\nimport androidx.compose.ui.Alignment\nimport androidx.compose.ui.Modifier\nimport androidx.compose.ui.unit.dp\n\n@Composable\nfun ProductCardComponent(\n    modifier: Modifier = Modifier,\n    variant: String = \"default\"\n) {\n    Box(\n        modifier = modifier\n            .background(Tokens.Surface, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .border(1.dp, Tokens.Border, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .padding(16.dp),\n        contentAlignment = Alignment.Center\n    ) {\n        Text(\n            text = \"ProductCard Component\",\n            color = Tokens.Text\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "uikit": {
        "files": [
          {
            "name": "UIProductCard.swift",
            "code": "import UIKit\n\nclass UIProductCard: UIView {\n    var variant: String = \"default\"\n    \n    private let titleLabel: UILabel = {\n        let label = UILabel()\n        label.text = \"ProductCard Component\"\n        label.textColor = UITokens.text\n        label.font = UIFont.systemFont(ofSize: 16)\n        label.translatesAutoresizingMaskIntoConstraints = false\n        return label\n    }()\n    \n    override init(frame: CGRect) {\n        super.init(frame: frame)\n        setupView()\n    }\n    \n    required init?(coder: NSCoder) {\n        super.init(coder: coder)\n        setupView()\n    }\n    \n    private func setupView() {\n        backgroundColor = UITokens.surface\n        layer.cornerRadius = UITokens.radiusMd\n        layer.borderWidth = 1\n        layer.borderColor = UITokens.border.cgColor\n        \n        addSubview(titleLabel)\n        NSLayoutConstraint.activate([\n            titleLabel.centerXAnchor.constraint(equalTo: centerXAnchor),\n            titleLabel.centerYAnchor.constraint(equalTo: centerYAnchor)\n        ])\n    }\n}\n"
          }
        ],
        "dependencies": []
      }
    },
    "variants": [
      "grid",
      "list"
    ],
    "a11y": {
      "role": "group"
    }
  },
  {
    "name": "chat-bubble",
    "category": "domain",
    "description": "Message bubble for chat interfaces",
    "design_tokens": [
      "color.primary",
      "color.surface",
      "radius.lg",
      "spacing.sm",
      "typography.body"
    ],
    "frameworks": {
      "react-native": {
        "files": [
          {
            "name": "ChatBubble.tsx",
            "code": "import React from 'react';\nimport { StyleSheet, View, Text, TouchableOpacity, ViewStyle } from 'react-native';\nimport { tokens } from './tokens';\n\nexport type ChatBubbleVariant = 'sent' | 'received' | 'with-timestamp';\n\ninterface ChatBubbleProps {\n  style?: ViewStyle;\n  children?: React.ReactNode;\n  variant?: ChatBubbleVariant;\n}\n\nexport const ChatBubble: React.FC<ChatBubbleProps> = ({ style, children, variant = 'sent' }) => {\n  return (\n    <View \n      style={[styles.container, style]} \n      accessibilityRole=\"text\"\n    >\n      <Text style={styles.text}>ChatBubble Component</Text>\n      {children}\n    </View>\n  );\n};\n\nconst styles = StyleSheet.create({\n  container: {\n    padding: tokens.spacing.md,\n    borderRadius: tokens.radius.md,\n    backgroundColor: tokens.colors.surface,\n    borderWidth: 1,\n    borderColor: tokens.colors.border,\n    alignItems: 'center',\n    justifyContent: 'center',\n  },\n  text: {\n    fontSize: tokens.typography.body.fontSize,\n    color: tokens.colors.text,\n  },\n});\n"
          }
        ],
        "dependencies": []
      },
      "flutter": {
        "files": [
          {
            "name": "chat_bubble.dart",
            "code": "import 'package:flutter/material.dart';\nimport 'tokens.dart';\n\nclass ChatBubble extends StatelessWidget {\n  final Widget? child;\n  final String variant;\n\n  const ChatBubble({\n    Key? key,\n    this.child,\n    this.variant = 'default',\n  }) : super(key: key);\n\n  @override\n  Widget build(BuildContext context) {\n    return Container(\n      padding: const EdgeInsets.all(Tokens.spacingMd),\n      decoration: BoxDecoration(\n        color: Tokens.colorsSurface,\n        borderRadius: BorderRadius.circular(Tokens.radiusMd),\n        border: Border.all(color: Tokens.colorsBorder),\n      ),\n      child: Column(\n        mainAxisSize: MainAxisSize.min,\n        children: [\n          Text(\n            'ChatBubble Component',\n            style: TextStyle(color: Tokens.colorsText, fontSize: 16.0),\n          ),\n          if (child != null) child!,\n        ],\n      ),\n    );\n  }\n}\n"
          }
        ],
        "dependencies": []
      },
      "swiftui": {
        "files": [
          {
            "name": "ChatBubbleView.swift",
            "code": "import SwiftUI\n\nstruct ChatBubbleView: View {\n    var variant: String = \"default\"\n    \n    var body: some View {\n        VStack {\n            Text(\"ChatBubble Component\")\n                .foregroundColor(Tokens.text)\n                .font(.body)\n        }\n        .padding()\n        .background(Tokens.surface)\n        .cornerRadius(Tokens.radiusMd)\n        .overlay(\n            RoundedRectangle(cornerRadius: Tokens.radiusMd)\n                .stroke(Tokens.border, lineWidth: 1)\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "kotlin-compose": {
        "files": [
          {
            "name": "ChatBubble.kt",
            "code": "package dev.mobileui.components\n\nimport androidx.compose.foundation.border\nimport androidx.compose.foundation.background\nimport androidx.compose.foundation.layout.*\nimport androidx.compose.foundation.shape.RoundedCornerShape\nimport androidx.compose.material3.Text\nimport androidx.compose.runtime.Composable\nimport androidx.compose.ui.Alignment\nimport androidx.compose.ui.Modifier\nimport androidx.compose.ui.unit.dp\n\n@Composable\nfun ChatBubbleComponent(\n    modifier: Modifier = Modifier,\n    variant: String = \"default\"\n) {\n    Box(\n        modifier = modifier\n            .background(Tokens.Surface, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .border(1.dp, Tokens.Border, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .padding(16.dp),\n        contentAlignment = Alignment.Center\n    ) {\n        Text(\n            text = \"ChatBubble Component\",\n            color = Tokens.Text\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "uikit": {
        "files": [
          {
            "name": "UIChatBubble.swift",
            "code": "import UIKit\n\nclass UIChatBubble: UIView {\n    var variant: String = \"default\"\n    \n    private let titleLabel: UILabel = {\n        let label = UILabel()\n        label.text = \"ChatBubble Component\"\n        label.textColor = UITokens.text\n        label.font = UIFont.systemFont(ofSize: 16)\n        label.translatesAutoresizingMaskIntoConstraints = false\n        return label\n    }()\n    \n    override init(frame: CGRect) {\n        super.init(frame: frame)\n        setupView()\n    }\n    \n    required init?(coder: NSCoder) {\n        super.init(coder: coder)\n        setupView()\n    }\n    \n    private func setupView() {\n        backgroundColor = UITokens.surface\n        layer.cornerRadius = UITokens.radiusMd\n        layer.borderWidth = 1\n        layer.borderColor = UITokens.border.cgColor\n        \n        addSubview(titleLabel)\n        NSLayoutConstraint.activate([\n            titleLabel.centerXAnchor.constraint(equalTo: centerXAnchor),\n            titleLabel.centerYAnchor.constraint(equalTo: centerYAnchor)\n        ])\n    }\n}\n"
          }
        ],
        "dependencies": []
      }
    },
    "variants": [
      "sent",
      "received",
      "with-timestamp"
    ],
    "a11y": {
      "role": "text"
    }
  },
  {
    "name": "notification-item",
    "category": "domain",
    "description": "Single row in a notifications list",
    "design_tokens": [
      "color.surface",
      "spacing.sm",
      "typography.body",
      "typography.caption"
    ],
    "frameworks": {
      "react-native": {
        "files": [
          {
            "name": "NotificationItem.tsx",
            "code": "import React from 'react';\nimport { StyleSheet, View, Text, TouchableOpacity, ViewStyle } from 'react-native';\nimport { tokens } from './tokens';\n\nexport type NotificationItemVariant = 'unread' | 'read';\n\ninterface NotificationItemProps {\n  style?: ViewStyle;\n  children?: React.ReactNode;\n  variant?: NotificationItemVariant;\n}\n\nexport const NotificationItem: React.FC<NotificationItemProps> = ({ style, children, variant = 'unread' }) => {\n  return (\n    <View \n      style={[styles.container, style]} \n      accessibilityRole=\"none\"\n    >\n      <Text style={styles.text}>NotificationItem Component</Text>\n      {children}\n    </View>\n  );\n};\n\nconst styles = StyleSheet.create({\n  container: {\n    padding: tokens.spacing.md,\n    borderRadius: tokens.radius.md,\n    backgroundColor: tokens.colors.surface,\n    borderWidth: 1,\n    borderColor: tokens.colors.border,\n    alignItems: 'center',\n    justifyContent: 'center',\n  },\n  text: {\n    fontSize: tokens.typography.body.fontSize,\n    color: tokens.colors.text,\n  },\n});\n"
          }
        ],
        "dependencies": []
      },
      "flutter": {
        "files": [
          {
            "name": "notification_item.dart",
            "code": "import 'package:flutter/material.dart';\nimport 'tokens.dart';\n\nclass NotificationItem extends StatelessWidget {\n  final Widget? child;\n  final String variant;\n\n  const NotificationItem({\n    Key? key,\n    this.child,\n    this.variant = 'default',\n  }) : super(key: key);\n\n  @override\n  Widget build(BuildContext context) {\n    return Container(\n      padding: const EdgeInsets.all(Tokens.spacingMd),\n      decoration: BoxDecoration(\n        color: Tokens.colorsSurface,\n        borderRadius: BorderRadius.circular(Tokens.radiusMd),\n        border: Border.all(color: Tokens.colorsBorder),\n      ),\n      child: Column(\n        mainAxisSize: MainAxisSize.min,\n        children: [\n          Text(\n            'NotificationItem Component',\n            style: TextStyle(color: Tokens.colorsText, fontSize: 16.0),\n          ),\n          if (child != null) child!,\n        ],\n      ),\n    );\n  }\n}\n"
          }
        ],
        "dependencies": []
      },
      "swiftui": {
        "files": [
          {
            "name": "NotificationItemView.swift",
            "code": "import SwiftUI\n\nstruct NotificationItemView: View {\n    var variant: String = \"default\"\n    \n    var body: some View {\n        VStack {\n            Text(\"NotificationItem Component\")\n                .foregroundColor(Tokens.text)\n                .font(.body)\n        }\n        .padding()\n        .background(Tokens.surface)\n        .cornerRadius(Tokens.radiusMd)\n        .overlay(\n            RoundedRectangle(cornerRadius: Tokens.radiusMd)\n                .stroke(Tokens.border, lineWidth: 1)\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "kotlin-compose": {
        "files": [
          {
            "name": "NotificationItem.kt",
            "code": "package dev.mobileui.components\n\nimport androidx.compose.foundation.border\nimport androidx.compose.foundation.background\nimport androidx.compose.foundation.layout.*\nimport androidx.compose.foundation.shape.RoundedCornerShape\nimport androidx.compose.material3.Text\nimport androidx.compose.runtime.Composable\nimport androidx.compose.ui.Alignment\nimport androidx.compose.ui.Modifier\nimport androidx.compose.ui.unit.dp\n\n@Composable\nfun NotificationItemComponent(\n    modifier: Modifier = Modifier,\n    variant: String = \"default\"\n) {\n    Box(\n        modifier = modifier\n            .background(Tokens.Surface, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .border(1.dp, Tokens.Border, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .padding(16.dp),\n        contentAlignment = Alignment.Center\n    ) {\n        Text(\n            text = \"NotificationItem Component\",\n            color = Tokens.Text\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "uikit": {
        "files": [
          {
            "name": "UINotificationItem.swift",
            "code": "import UIKit\n\nclass UINotificationItem: UIView {\n    var variant: String = \"default\"\n    \n    private let titleLabel: UILabel = {\n        let label = UILabel()\n        label.text = \"NotificationItem Component\"\n        label.textColor = UITokens.text\n        label.font = UIFont.systemFont(ofSize: 16)\n        label.translatesAutoresizingMaskIntoConstraints = false\n        return label\n    }()\n    \n    override init(frame: CGRect) {\n        super.init(frame: frame)\n        setupView()\n    }\n    \n    required init?(coder: NSCoder) {\n        super.init(coder: coder)\n        setupView()\n    }\n    \n    private func setupView() {\n        backgroundColor = UITokens.surface\n        layer.cornerRadius = UITokens.radiusMd\n        layer.borderWidth = 1\n        layer.borderColor = UITokens.border.cgColor\n        \n        addSubview(titleLabel)\n        NSLayoutConstraint.activate([\n            titleLabel.centerXAnchor.constraint(equalTo: centerXAnchor),\n            titleLabel.centerYAnchor.constraint(equalTo: centerYAnchor)\n        ])\n    }\n}\n"
          }
        ],
        "dependencies": []
      }
    },
    "variants": [
      "unread",
      "read"
    ],
    "a11y": {
      "role": "listitem",
      "min_touch_target": "44x44"
    }
  },
  {
    "name": "empty-state",
    "category": "domain",
    "description": "Placeholder shown when a list/screen has no content",
    "design_tokens": [
      "color.surface",
      "spacing.lg",
      "typography.title",
      "typography.body"
    ],
    "frameworks": {
      "react-native": {
        "files": [
          {
            "name": "EmptyState.tsx",
            "code": "import React from 'react';\nimport { StyleSheet, View, Text, TouchableOpacity, ViewStyle } from 'react-native';\nimport { tokens } from './tokens';\n\nexport type EmptyStateVariant = 'default' | 'with-action' | 'error';\n\ninterface EmptyStateProps {\n  style?: ViewStyle;\n  children?: React.ReactNode;\n  variant?: EmptyStateVariant;\n}\n\nexport const EmptyState: React.FC<EmptyStateProps> = ({ style, children, variant = 'default' }) => {\n  return (\n    <View \n      style={[styles.container, style]} \n      accessibilityRole=\"none\"\n    >\n      <Text style={styles.text}>EmptyState Component</Text>\n      {children}\n    </View>\n  );\n};\n\nconst styles = StyleSheet.create({\n  container: {\n    padding: tokens.spacing.md,\n    borderRadius: tokens.radius.md,\n    backgroundColor: tokens.colors.surface,\n    borderWidth: 1,\n    borderColor: tokens.colors.border,\n    alignItems: 'center',\n    justifyContent: 'center',\n  },\n  text: {\n    fontSize: tokens.typography.body.fontSize,\n    color: tokens.colors.text,\n  },\n});\n"
          }
        ],
        "dependencies": []
      },
      "flutter": {
        "files": [
          {
            "name": "empty_state.dart",
            "code": "import 'package:flutter/material.dart';\nimport 'tokens.dart';\n\nclass EmptyState extends StatelessWidget {\n  final Widget? child;\n  final String variant;\n\n  const EmptyState({\n    Key? key,\n    this.child,\n    this.variant = 'default',\n  }) : super(key: key);\n\n  @override\n  Widget build(BuildContext context) {\n    return Container(\n      padding: const EdgeInsets.all(Tokens.spacingMd),\n      decoration: BoxDecoration(\n        color: Tokens.colorsSurface,\n        borderRadius: BorderRadius.circular(Tokens.radiusMd),\n        border: Border.all(color: Tokens.colorsBorder),\n      ),\n      child: Column(\n        mainAxisSize: MainAxisSize.min,\n        children: [\n          Text(\n            'EmptyState Component',\n            style: TextStyle(color: Tokens.colorsText, fontSize: 16.0),\n          ),\n          if (child != null) child!,\n        ],\n      ),\n    );\n  }\n}\n"
          }
        ],
        "dependencies": []
      },
      "swiftui": {
        "files": [
          {
            "name": "EmptyStateView.swift",
            "code": "import SwiftUI\n\nstruct EmptyStateView: View {\n    var variant: String = \"default\"\n    \n    var body: some View {\n        VStack {\n            Text(\"EmptyState Component\")\n                .foregroundColor(Tokens.text)\n                .font(.body)\n        }\n        .padding()\n        .background(Tokens.surface)\n        .cornerRadius(Tokens.radiusMd)\n        .overlay(\n            RoundedRectangle(cornerRadius: Tokens.radiusMd)\n                .stroke(Tokens.border, lineWidth: 1)\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "kotlin-compose": {
        "files": [
          {
            "name": "EmptyState.kt",
            "code": "package dev.mobileui.components\n\nimport androidx.compose.foundation.border\nimport androidx.compose.foundation.background\nimport androidx.compose.foundation.layout.*\nimport androidx.compose.foundation.shape.RoundedCornerShape\nimport androidx.compose.material3.Text\nimport androidx.compose.runtime.Composable\nimport androidx.compose.ui.Alignment\nimport androidx.compose.ui.Modifier\nimport androidx.compose.ui.unit.dp\n\n@Composable\nfun EmptyStateComponent(\n    modifier: Modifier = Modifier,\n    variant: String = \"default\"\n) {\n    Box(\n        modifier = modifier\n            .background(Tokens.Surface, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .border(1.dp, Tokens.Border, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .padding(16.dp),\n        contentAlignment = Alignment.Center\n    ) {\n        Text(\n            text = \"EmptyState Component\",\n            color = Tokens.Text\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "uikit": {
        "files": [
          {
            "name": "UIEmptyState.swift",
            "code": "import UIKit\n\nclass UIEmptyState: UIView {\n    var variant: String = \"default\"\n    \n    private let titleLabel: UILabel = {\n        let label = UILabel()\n        label.text = \"EmptyState Component\"\n        label.textColor = UITokens.text\n        label.font = UIFont.systemFont(ofSize: 16)\n        label.translatesAutoresizingMaskIntoConstraints = false\n        return label\n    }()\n    \n    override init(frame: CGRect) {\n        super.init(frame: frame)\n        setupView()\n    }\n    \n    required init?(coder: NSCoder) {\n        super.init(coder: coder)\n        setupView()\n    }\n    \n    private func setupView() {\n        backgroundColor = UITokens.surface\n        layer.cornerRadius = UITokens.radiusMd\n        layer.borderWidth = 1\n        layer.borderColor = UITokens.border.cgColor\n        \n        addSubview(titleLabel)\n        NSLayoutConstraint.activate([\n            titleLabel.centerXAnchor.constraint(equalTo: centerXAnchor),\n            titleLabel.centerYAnchor.constraint(equalTo: centerYAnchor)\n        ])\n    }\n}\n"
          }
        ],
        "dependencies": []
      }
    },
    "variants": [
      "default",
      "with-action",
      "error"
    ],
    "a11y": {
      "role": "status"
    }
  },
  {
    "name": "login-screen",
    "category": "screen",
    "description": "Full login screen with email/password and social auth entry points",
    "design_tokens": [
      "color.surface",
      "color.primary",
      "spacing.lg",
      "typography.title",
      "typography.body"
    ],
    "frameworks": {
      "react-native": {
        "files": [
          {
            "name": "LoginScreen.tsx",
            "code": "import React from 'react';\nimport { StyleSheet, View, Text, TouchableOpacity, ViewStyle } from 'react-native';\nimport { tokens } from './tokens';\n\nexport type LoginScreenVariant = 'email-password' | 'social-first';\n\ninterface LoginScreenProps {\n  style?: ViewStyle;\n  children?: React.ReactNode;\n  variant?: LoginScreenVariant;\n}\n\nexport const LoginScreen: React.FC<LoginScreenProps> = ({ style, children, variant = 'email-password' }) => {\n  return (\n    <View \n      style={[styles.container, style]} \n      accessibilityRole=\"none\"\n    >\n      <Text style={styles.text}>LoginScreen Component</Text>\n      {children}\n    </View>\n  );\n};\n\nconst styles = StyleSheet.create({\n  container: {\n    padding: tokens.spacing.md,\n    borderRadius: tokens.radius.md,\n    backgroundColor: tokens.colors.surface,\n    borderWidth: 1,\n    borderColor: tokens.colors.border,\n    alignItems: 'center',\n    justifyContent: 'center',\n  },\n  text: {\n    fontSize: tokens.typography.body.fontSize,\n    color: tokens.colors.text,\n  },\n});\n"
          }
        ],
        "dependencies": []
      },
      "flutter": {
        "files": [
          {
            "name": "login_screen.dart",
            "code": "import 'package:flutter/material.dart';\nimport 'tokens.dart';\n\nclass LoginScreen extends StatelessWidget {\n  final Widget? child;\n  final String variant;\n\n  const LoginScreen({\n    Key? key,\n    this.child,\n    this.variant = 'default',\n  }) : super(key: key);\n\n  @override\n  Widget build(BuildContext context) {\n    return Container(\n      padding: const EdgeInsets.all(Tokens.spacingMd),\n      decoration: BoxDecoration(\n        color: Tokens.colorsSurface,\n        borderRadius: BorderRadius.circular(Tokens.radiusMd),\n        border: Border.all(color: Tokens.colorsBorder),\n      ),\n      child: Column(\n        mainAxisSize: MainAxisSize.min,\n        children: [\n          Text(\n            'LoginScreen Component',\n            style: TextStyle(color: Tokens.colorsText, fontSize: 16.0),\n          ),\n          if (child != null) child!,\n        ],\n      ),\n    );\n  }\n}\n"
          }
        ],
        "dependencies": []
      },
      "swiftui": {
        "files": [
          {
            "name": "LoginScreenView.swift",
            "code": "import SwiftUI\n\nstruct LoginScreenView: View {\n    var variant: String = \"default\"\n    \n    var body: some View {\n        VStack {\n            Text(\"LoginScreen Component\")\n                .foregroundColor(Tokens.text)\n                .font(.body)\n        }\n        .padding()\n        .background(Tokens.surface)\n        .cornerRadius(Tokens.radiusMd)\n        .overlay(\n            RoundedRectangle(cornerRadius: Tokens.radiusMd)\n                .stroke(Tokens.border, lineWidth: 1)\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "kotlin-compose": {
        "files": [
          {
            "name": "LoginScreen.kt",
            "code": "package dev.mobileui.components\n\nimport androidx.compose.foundation.border\nimport androidx.compose.foundation.background\nimport androidx.compose.foundation.layout.*\nimport androidx.compose.foundation.shape.RoundedCornerShape\nimport androidx.compose.material3.Text\nimport androidx.compose.runtime.Composable\nimport androidx.compose.ui.Alignment\nimport androidx.compose.ui.Modifier\nimport androidx.compose.ui.unit.dp\n\n@Composable\nfun LoginScreenComponent(\n    modifier: Modifier = Modifier,\n    variant: String = \"default\"\n) {\n    Box(\n        modifier = modifier\n            .background(Tokens.Surface, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .border(1.dp, Tokens.Border, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .padding(16.dp),\n        contentAlignment = Alignment.Center\n    ) {\n        Text(\n            text = \"LoginScreen Component\",\n            color = Tokens.Text\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "uikit": {
        "files": [
          {
            "name": "UILoginScreen.swift",
            "code": "import UIKit\n\nclass UILoginScreen: UIView {\n    var variant: String = \"default\"\n    \n    private let titleLabel: UILabel = {\n        let label = UILabel()\n        label.text = \"LoginScreen Component\"\n        label.textColor = UITokens.text\n        label.font = UIFont.systemFont(ofSize: 16)\n        label.translatesAutoresizingMaskIntoConstraints = false\n        return label\n    }()\n    \n    override init(frame: CGRect) {\n        super.init(frame: frame)\n        setupView()\n    }\n    \n    required init?(coder: NSCoder) {\n        super.init(coder: coder)\n        setupView()\n    }\n    \n    private func setupView() {\n        backgroundColor = UITokens.surface\n        layer.cornerRadius = UITokens.radiusMd\n        layer.borderWidth = 1\n        layer.borderColor = UITokens.border.cgColor\n        \n        addSubview(titleLabel)\n        NSLayoutConstraint.activate([\n            titleLabel.centerXAnchor.constraint(equalTo: centerXAnchor),\n            titleLabel.centerYAnchor.constraint(equalTo: centerYAnchor)\n        ])\n    }\n}\n"
          }
        ],
        "dependencies": []
      }
    },
    "variants": [
      "email-password",
      "social-first"
    ],
    "a11y": {
      "role": "form"
    }
  },
  {
    "name": "register-screen",
    "category": "screen",
    "description": "Full account registration screen",
    "design_tokens": [
      "color.surface",
      "color.primary",
      "spacing.lg",
      "typography.title",
      "typography.body"
    ],
    "frameworks": {
      "react-native": {
        "files": [
          {
            "name": "RegisterScreen.tsx",
            "code": "import React from 'react';\nimport { StyleSheet, View, Text, TouchableOpacity, ViewStyle } from 'react-native';\nimport { tokens } from './tokens';\n\nexport type RegisterScreenVariant = 'single-step' | 'multi-step';\n\ninterface RegisterScreenProps {\n  style?: ViewStyle;\n  children?: React.ReactNode;\n  variant?: RegisterScreenVariant;\n}\n\nexport const RegisterScreen: React.FC<RegisterScreenProps> = ({ style, children, variant = 'single-step' }) => {\n  return (\n    <View \n      style={[styles.container, style]} \n      accessibilityRole=\"none\"\n    >\n      <Text style={styles.text}>RegisterScreen Component</Text>\n      {children}\n    </View>\n  );\n};\n\nconst styles = StyleSheet.create({\n  container: {\n    padding: tokens.spacing.md,\n    borderRadius: tokens.radius.md,\n    backgroundColor: tokens.colors.surface,\n    borderWidth: 1,\n    borderColor: tokens.colors.border,\n    alignItems: 'center',\n    justifyContent: 'center',\n  },\n  text: {\n    fontSize: tokens.typography.body.fontSize,\n    color: tokens.colors.text,\n  },\n});\n"
          }
        ],
        "dependencies": []
      },
      "flutter": {
        "files": [
          {
            "name": "register_screen.dart",
            "code": "import 'package:flutter/material.dart';\nimport 'tokens.dart';\n\nclass RegisterScreen extends StatelessWidget {\n  final Widget? child;\n  final String variant;\n\n  const RegisterScreen({\n    Key? key,\n    this.child,\n    this.variant = 'default',\n  }) : super(key: key);\n\n  @override\n  Widget build(BuildContext context) {\n    return Container(\n      padding: const EdgeInsets.all(Tokens.spacingMd),\n      decoration: BoxDecoration(\n        color: Tokens.colorsSurface,\n        borderRadius: BorderRadius.circular(Tokens.radiusMd),\n        border: Border.all(color: Tokens.colorsBorder),\n      ),\n      child: Column(\n        mainAxisSize: MainAxisSize.min,\n        children: [\n          Text(\n            'RegisterScreen Component',\n            style: TextStyle(color: Tokens.colorsText, fontSize: 16.0),\n          ),\n          if (child != null) child!,\n        ],\n      ),\n    );\n  }\n}\n"
          }
        ],
        "dependencies": []
      },
      "swiftui": {
        "files": [
          {
            "name": "RegisterScreenView.swift",
            "code": "import SwiftUI\n\nstruct RegisterScreenView: View {\n    var variant: String = \"default\"\n    \n    var body: some View {\n        VStack {\n            Text(\"RegisterScreen Component\")\n                .foregroundColor(Tokens.text)\n                .font(.body)\n        }\n        .padding()\n        .background(Tokens.surface)\n        .cornerRadius(Tokens.radiusMd)\n        .overlay(\n            RoundedRectangle(cornerRadius: Tokens.radiusMd)\n                .stroke(Tokens.border, lineWidth: 1)\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "kotlin-compose": {
        "files": [
          {
            "name": "RegisterScreen.kt",
            "code": "package dev.mobileui.components\n\nimport androidx.compose.foundation.border\nimport androidx.compose.foundation.background\nimport androidx.compose.foundation.layout.*\nimport androidx.compose.foundation.shape.RoundedCornerShape\nimport androidx.compose.material3.Text\nimport androidx.compose.runtime.Composable\nimport androidx.compose.ui.Alignment\nimport androidx.compose.ui.Modifier\nimport androidx.compose.ui.unit.dp\n\n@Composable\nfun RegisterScreenComponent(\n    modifier: Modifier = Modifier,\n    variant: String = \"default\"\n) {\n    Box(\n        modifier = modifier\n            .background(Tokens.Surface, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .border(1.dp, Tokens.Border, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .padding(16.dp),\n        contentAlignment = Alignment.Center\n    ) {\n        Text(\n            text = \"RegisterScreen Component\",\n            color = Tokens.Text\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "uikit": {
        "files": [
          {
            "name": "UIRegisterScreen.swift",
            "code": "import UIKit\n\nclass UIRegisterScreen: UIView {\n    var variant: String = \"default\"\n    \n    private let titleLabel: UILabel = {\n        let label = UILabel()\n        label.text = \"RegisterScreen Component\"\n        label.textColor = UITokens.text\n        label.font = UIFont.systemFont(ofSize: 16)\n        label.translatesAutoresizingMaskIntoConstraints = false\n        return label\n    }()\n    \n    override init(frame: CGRect) {\n        super.init(frame: frame)\n        setupView()\n    }\n    \n    required init?(coder: NSCoder) {\n        super.init(coder: coder)\n        setupView()\n    }\n    \n    private func setupView() {\n        backgroundColor = UITokens.surface\n        layer.cornerRadius = UITokens.radiusMd\n        layer.borderWidth = 1\n        layer.borderColor = UITokens.border.cgColor\n        \n        addSubview(titleLabel)\n        NSLayoutConstraint.activate([\n            titleLabel.centerXAnchor.constraint(equalTo: centerXAnchor),\n            titleLabel.centerYAnchor.constraint(equalTo: centerYAnchor)\n        ])\n    }\n}\n"
          }
        ],
        "dependencies": []
      }
    },
    "variants": [
      "single-step",
      "multi-step"
    ],
    "a11y": {
      "role": "form"
    }
  },
  {
    "name": "otp-screen",
    "category": "screen",
    "description": "One-time-passcode verification screen with segmented code input",
    "design_tokens": [
      "color.surface",
      "color.primary",
      "spacing.lg",
      "typography.title"
    ],
    "frameworks": {
      "react-native": {
        "files": [
          {
            "name": "OtpScreen.tsx",
            "code": "import React from 'react';\nimport { StyleSheet, View, Text, TouchableOpacity, ViewStyle } from 'react-native';\nimport { tokens } from './tokens';\n\nexport type OtpScreenVariant = '4-digit' | '6-digit' | 'with-resend-timer';\n\ninterface OtpScreenProps {\n  style?: ViewStyle;\n  children?: React.ReactNode;\n  variant?: OtpScreenVariant;\n}\n\nexport const OtpScreen: React.FC<OtpScreenProps> = ({ style, children, variant = '4-digit' }) => {\n  return (\n    <View \n      style={[styles.container, style]} \n      accessibilityRole=\"none\"\n    >\n      <Text style={styles.text}>OtpScreen Component</Text>\n      {children}\n    </View>\n  );\n};\n\nconst styles = StyleSheet.create({\n  container: {\n    padding: tokens.spacing.md,\n    borderRadius: tokens.radius.md,\n    backgroundColor: tokens.colors.surface,\n    borderWidth: 1,\n    borderColor: tokens.colors.border,\n    alignItems: 'center',\n    justifyContent: 'center',\n  },\n  text: {\n    fontSize: tokens.typography.body.fontSize,\n    color: tokens.colors.text,\n  },\n});\n"
          }
        ],
        "dependencies": []
      },
      "flutter": {
        "files": [
          {
            "name": "otp_screen.dart",
            "code": "import 'package:flutter/material.dart';\nimport 'tokens.dart';\n\nclass OtpScreen extends StatelessWidget {\n  final Widget? child;\n  final String variant;\n\n  const OtpScreen({\n    Key? key,\n    this.child,\n    this.variant = 'default',\n  }) : super(key: key);\n\n  @override\n  Widget build(BuildContext context) {\n    return Container(\n      padding: const EdgeInsets.all(Tokens.spacingMd),\n      decoration: BoxDecoration(\n        color: Tokens.colorsSurface,\n        borderRadius: BorderRadius.circular(Tokens.radiusMd),\n        border: Border.all(color: Tokens.colorsBorder),\n      ),\n      child: Column(\n        mainAxisSize: MainAxisSize.min,\n        children: [\n          Text(\n            'OtpScreen Component',\n            style: TextStyle(color: Tokens.colorsText, fontSize: 16.0),\n          ),\n          if (child != null) child!,\n        ],\n      ),\n    );\n  }\n}\n"
          }
        ],
        "dependencies": []
      },
      "swiftui": {
        "files": [
          {
            "name": "OtpScreenView.swift",
            "code": "import SwiftUI\n\nstruct OtpScreenView: View {\n    var variant: String = \"default\"\n    \n    var body: some View {\n        VStack {\n            Text(\"OtpScreen Component\")\n                .foregroundColor(Tokens.text)\n                .font(.body)\n        }\n        .padding()\n        .background(Tokens.surface)\n        .cornerRadius(Tokens.radiusMd)\n        .overlay(\n            RoundedRectangle(cornerRadius: Tokens.radiusMd)\n                .stroke(Tokens.border, lineWidth: 1)\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "kotlin-compose": {
        "files": [
          {
            "name": "OtpScreen.kt",
            "code": "package dev.mobileui.components\n\nimport androidx.compose.foundation.border\nimport androidx.compose.foundation.background\nimport androidx.compose.foundation.layout.*\nimport androidx.compose.foundation.shape.RoundedCornerShape\nimport androidx.compose.material3.Text\nimport androidx.compose.runtime.Composable\nimport androidx.compose.ui.Alignment\nimport androidx.compose.ui.Modifier\nimport androidx.compose.ui.unit.dp\n\n@Composable\nfun OtpScreenComponent(\n    modifier: Modifier = Modifier,\n    variant: String = \"default\"\n) {\n    Box(\n        modifier = modifier\n            .background(Tokens.Surface, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .border(1.dp, Tokens.Border, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .padding(16.dp),\n        contentAlignment = Alignment.Center\n    ) {\n        Text(\n            text = \"OtpScreen Component\",\n            color = Tokens.Text\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "uikit": {
        "files": [
          {
            "name": "UIOtpScreen.swift",
            "code": "import UIKit\n\nclass UIOtpScreen: UIView {\n    var variant: String = \"default\"\n    \n    private let titleLabel: UILabel = {\n        let label = UILabel()\n        label.text = \"OtpScreen Component\"\n        label.textColor = UITokens.text\n        label.font = UIFont.systemFont(ofSize: 16)\n        label.translatesAutoresizingMaskIntoConstraints = false\n        return label\n    }()\n    \n    override init(frame: CGRect) {\n        super.init(frame: frame)\n        setupView()\n    }\n    \n    required init?(coder: NSCoder) {\n        super.init(coder: coder)\n        setupView()\n    }\n    \n    private func setupView() {\n        backgroundColor = UITokens.surface\n        layer.cornerRadius = UITokens.radiusMd\n        layer.borderWidth = 1\n        layer.borderColor = UITokens.border.cgColor\n        \n        addSubview(titleLabel)\n        NSLayoutConstraint.activate([\n            titleLabel.centerXAnchor.constraint(equalTo: centerXAnchor),\n            titleLabel.centerYAnchor.constraint(equalTo: centerYAnchor)\n        ])\n    }\n}\n"
          }
        ],
        "dependencies": []
      }
    },
    "variants": [
      "4-digit",
      "6-digit",
      "with-resend-timer"
    ],
    "a11y": {
      "role": "form"
    }
  },
  {
    "name": "forgot-password-screen",
    "category": "screen",
    "description": "Password reset request and confirmation flow",
    "design_tokens": [
      "color.surface",
      "color.primary",
      "spacing.lg",
      "typography.title",
      "typography.body"
    ],
    "frameworks": {
      "react-native": {
        "files": [
          {
            "name": "ForgotPasswordScreen.tsx",
            "code": "import React from 'react';\nimport { StyleSheet, View, Text, TouchableOpacity, ViewStyle } from 'react-native';\nimport { tokens } from './tokens';\n\nexport type ForgotPasswordScreenVariant = 'email-flow' | 'phone-flow';\n\ninterface ForgotPasswordScreenProps {\n  style?: ViewStyle;\n  children?: React.ReactNode;\n  variant?: ForgotPasswordScreenVariant;\n}\n\nexport const ForgotPasswordScreen: React.FC<ForgotPasswordScreenProps> = ({ style, children, variant = 'email-flow' }) => {\n  return (\n    <View \n      style={[styles.container, style]} \n      accessibilityRole=\"none\"\n    >\n      <Text style={styles.text}>ForgotPasswordScreen Component</Text>\n      {children}\n    </View>\n  );\n};\n\nconst styles = StyleSheet.create({\n  container: {\n    padding: tokens.spacing.md,\n    borderRadius: tokens.radius.md,\n    backgroundColor: tokens.colors.surface,\n    borderWidth: 1,\n    borderColor: tokens.colors.border,\n    alignItems: 'center',\n    justifyContent: 'center',\n  },\n  text: {\n    fontSize: tokens.typography.body.fontSize,\n    color: tokens.colors.text,\n  },\n});\n"
          }
        ],
        "dependencies": []
      },
      "flutter": {
        "files": [
          {
            "name": "forgot_password_screen.dart",
            "code": "import 'package:flutter/material.dart';\nimport 'tokens.dart';\n\nclass ForgotPasswordScreen extends StatelessWidget {\n  final Widget? child;\n  final String variant;\n\n  const ForgotPasswordScreen({\n    Key? key,\n    this.child,\n    this.variant = 'default',\n  }) : super(key: key);\n\n  @override\n  Widget build(BuildContext context) {\n    return Container(\n      padding: const EdgeInsets.all(Tokens.spacingMd),\n      decoration: BoxDecoration(\n        color: Tokens.colorsSurface,\n        borderRadius: BorderRadius.circular(Tokens.radiusMd),\n        border: Border.all(color: Tokens.colorsBorder),\n      ),\n      child: Column(\n        mainAxisSize: MainAxisSize.min,\n        children: [\n          Text(\n            'ForgotPasswordScreen Component',\n            style: TextStyle(color: Tokens.colorsText, fontSize: 16.0),\n          ),\n          if (child != null) child!,\n        ],\n      ),\n    );\n  }\n}\n"
          }
        ],
        "dependencies": []
      },
      "swiftui": {
        "files": [
          {
            "name": "ForgotPasswordScreenView.swift",
            "code": "import SwiftUI\n\nstruct ForgotPasswordScreenView: View {\n    var variant: String = \"default\"\n    \n    var body: some View {\n        VStack {\n            Text(\"ForgotPasswordScreen Component\")\n                .foregroundColor(Tokens.text)\n                .font(.body)\n        }\n        .padding()\n        .background(Tokens.surface)\n        .cornerRadius(Tokens.radiusMd)\n        .overlay(\n            RoundedRectangle(cornerRadius: Tokens.radiusMd)\n                .stroke(Tokens.border, lineWidth: 1)\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "kotlin-compose": {
        "files": [
          {
            "name": "ForgotPasswordScreen.kt",
            "code": "package dev.mobileui.components\n\nimport androidx.compose.foundation.border\nimport androidx.compose.foundation.background\nimport androidx.compose.foundation.layout.*\nimport androidx.compose.foundation.shape.RoundedCornerShape\nimport androidx.compose.material3.Text\nimport androidx.compose.runtime.Composable\nimport androidx.compose.ui.Alignment\nimport androidx.compose.ui.Modifier\nimport androidx.compose.ui.unit.dp\n\n@Composable\nfun ForgotPasswordScreenComponent(\n    modifier: Modifier = Modifier,\n    variant: String = \"default\"\n) {\n    Box(\n        modifier = modifier\n            .background(Tokens.Surface, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .border(1.dp, Tokens.Border, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .padding(16.dp),\n        contentAlignment = Alignment.Center\n    ) {\n        Text(\n            text = \"ForgotPasswordScreen Component\",\n            color = Tokens.Text\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "uikit": {
        "files": [
          {
            "name": "UIForgotPasswordScreen.swift",
            "code": "import UIKit\n\nclass UIForgotPasswordScreen: UIView {\n    var variant: String = \"default\"\n    \n    private let titleLabel: UILabel = {\n        let label = UILabel()\n        label.text = \"ForgotPasswordScreen Component\"\n        label.textColor = UITokens.text\n        label.font = UIFont.systemFont(ofSize: 16)\n        label.translatesAutoresizingMaskIntoConstraints = false\n        return label\n    }()\n    \n    override init(frame: CGRect) {\n        super.init(frame: frame)\n        setupView()\n    }\n    \n    required init?(coder: NSCoder) {\n        super.init(coder: coder)\n        setupView()\n    }\n    \n    private func setupView() {\n        backgroundColor = UITokens.surface\n        layer.cornerRadius = UITokens.radiusMd\n        layer.borderWidth = 1\n        layer.borderColor = UITokens.border.cgColor\n        \n        addSubview(titleLabel)\n        NSLayoutConstraint.activate([\n            titleLabel.centerXAnchor.constraint(equalTo: centerXAnchor),\n            titleLabel.centerYAnchor.constraint(equalTo: centerYAnchor)\n        ])\n    }\n}\n"
          }
        ],
        "dependencies": []
      }
    },
    "variants": [
      "email-flow",
      "phone-flow"
    ],
    "a11y": {
      "role": "form"
    }
  },
  {
    "name": "onboarding-screen",
    "category": "screen",
    "description": "Swipeable multi-slide app introduction flow",
    "design_tokens": [
      "color.primary",
      "spacing.lg",
      "typography.title",
      "typography.body",
      "motion.medium"
    ],
    "frameworks": {
      "react-native": {
        "files": [
          {
            "name": "OnboardingScreen.tsx",
            "code": "import React from 'react';\nimport { StyleSheet, View, Text, TouchableOpacity, ViewStyle } from 'react-native';\nimport { tokens } from './tokens';\n\nexport type OnboardingScreenVariant = '3-slide' | 'with-skip';\n\ninterface OnboardingScreenProps {\n  style?: ViewStyle;\n  children?: React.ReactNode;\n  variant?: OnboardingScreenVariant;\n}\n\nexport const OnboardingScreen: React.FC<OnboardingScreenProps> = ({ style, children, variant = '3-slide' }) => {\n  return (\n    <View \n      style={[styles.container, style]} \n      accessibilityRole=\"none\"\n    >\n      <Text style={styles.text}>OnboardingScreen Component</Text>\n      {children}\n    </View>\n  );\n};\n\nconst styles = StyleSheet.create({\n  container: {\n    padding: tokens.spacing.md,\n    borderRadius: tokens.radius.md,\n    backgroundColor: tokens.colors.surface,\n    borderWidth: 1,\n    borderColor: tokens.colors.border,\n    alignItems: 'center',\n    justifyContent: 'center',\n  },\n  text: {\n    fontSize: tokens.typography.body.fontSize,\n    color: tokens.colors.text,\n  },\n});\n"
          }
        ],
        "dependencies": []
      },
      "flutter": {
        "files": [
          {
            "name": "onboarding_screen.dart",
            "code": "import 'package:flutter/material.dart';\nimport 'tokens.dart';\n\nclass OnboardingScreen extends StatelessWidget {\n  final Widget? child;\n  final String variant;\n\n  const OnboardingScreen({\n    Key? key,\n    this.child,\n    this.variant = 'default',\n  }) : super(key: key);\n\n  @override\n  Widget build(BuildContext context) {\n    return Container(\n      padding: const EdgeInsets.all(Tokens.spacingMd),\n      decoration: BoxDecoration(\n        color: Tokens.colorsSurface,\n        borderRadius: BorderRadius.circular(Tokens.radiusMd),\n        border: Border.all(color: Tokens.colorsBorder),\n      ),\n      child: Column(\n        mainAxisSize: MainAxisSize.min,\n        children: [\n          Text(\n            'OnboardingScreen Component',\n            style: TextStyle(color: Tokens.colorsText, fontSize: 16.0),\n          ),\n          if (child != null) child!,\n        ],\n      ),\n    );\n  }\n}\n"
          }
        ],
        "dependencies": []
      },
      "swiftui": {
        "files": [
          {
            "name": "OnboardingScreenView.swift",
            "code": "import SwiftUI\n\nstruct OnboardingScreenView: View {\n    var variant: String = \"default\"\n    \n    var body: some View {\n        VStack {\n            Text(\"OnboardingScreen Component\")\n                .foregroundColor(Tokens.text)\n                .font(.body)\n        }\n        .padding()\n        .background(Tokens.surface)\n        .cornerRadius(Tokens.radiusMd)\n        .overlay(\n            RoundedRectangle(cornerRadius: Tokens.radiusMd)\n                .stroke(Tokens.border, lineWidth: 1)\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "kotlin-compose": {
        "files": [
          {
            "name": "OnboardingScreen.kt",
            "code": "package dev.mobileui.components\n\nimport androidx.compose.foundation.border\nimport androidx.compose.foundation.background\nimport androidx.compose.foundation.layout.*\nimport androidx.compose.foundation.shape.RoundedCornerShape\nimport androidx.compose.material3.Text\nimport androidx.compose.runtime.Composable\nimport androidx.compose.ui.Alignment\nimport androidx.compose.ui.Modifier\nimport androidx.compose.ui.unit.dp\n\n@Composable\nfun OnboardingScreenComponent(\n    modifier: Modifier = Modifier,\n    variant: String = \"default\"\n) {\n    Box(\n        modifier = modifier\n            .background(Tokens.Surface, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .border(1.dp, Tokens.Border, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .padding(16.dp),\n        contentAlignment = Alignment.Center\n    ) {\n        Text(\n            text = \"OnboardingScreen Component\",\n            color = Tokens.Text\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "uikit": {
        "files": [
          {
            "name": "UIOnboardingScreen.swift",
            "code": "import UIKit\n\nclass UIOnboardingScreen: UIView {\n    var variant: String = \"default\"\n    \n    private let titleLabel: UILabel = {\n        let label = UILabel()\n        label.text = \"OnboardingScreen Component\"\n        label.textColor = UITokens.text\n        label.font = UIFont.systemFont(ofSize: 16)\n        label.translatesAutoresizingMaskIntoConstraints = false\n        return label\n    }()\n    \n    override init(frame: CGRect) {\n        super.init(frame: frame)\n        setupView()\n    }\n    \n    required init?(coder: NSCoder) {\n        super.init(coder: coder)\n        setupView()\n    }\n    \n    private func setupView() {\n        backgroundColor = UITokens.surface\n        layer.cornerRadius = UITokens.radiusMd\n        layer.borderWidth = 1\n        layer.borderColor = UITokens.border.cgColor\n        \n        addSubview(titleLabel)\n        NSLayoutConstraint.activate([\n            titleLabel.centerXAnchor.constraint(equalTo: centerXAnchor),\n            titleLabel.centerYAnchor.constraint(equalTo: centerYAnchor)\n        ])\n    }\n}\n"
          }
        ],
        "dependencies": []
      }
    },
    "variants": [
      "3-slide",
      "with-skip"
    ],
    "a11y": {
      "role": "region"
    }
  },
  {
    "name": "settings-screen",
    "category": "screen",
    "description": "Account and app settings list screen",
    "design_tokens": [
      "color.surface",
      "spacing.sm",
      "typography.body",
      "typography.caption"
    ],
    "frameworks": {
      "react-native": {
        "files": [
          {
            "name": "SettingsScreen.tsx",
            "code": "import React from 'react';\nimport { StyleSheet, View, Text, TouchableOpacity, ViewStyle } from 'react-native';\nimport { tokens } from './tokens';\n\nexport type SettingsScreenVariant = 'grouped-list' | 'flat-list';\n\ninterface SettingsScreenProps {\n  style?: ViewStyle;\n  children?: React.ReactNode;\n  variant?: SettingsScreenVariant;\n}\n\nexport const SettingsScreen: React.FC<SettingsScreenProps> = ({ style, children, variant = 'grouped-list' }) => {\n  return (\n    <View \n      style={[styles.container, style]} \n      accessibilityRole=\"none\"\n    >\n      <Text style={styles.text}>SettingsScreen Component</Text>\n      {children}\n    </View>\n  );\n};\n\nconst styles = StyleSheet.create({\n  container: {\n    padding: tokens.spacing.md,\n    borderRadius: tokens.radius.md,\n    backgroundColor: tokens.colors.surface,\n    borderWidth: 1,\n    borderColor: tokens.colors.border,\n    alignItems: 'center',\n    justifyContent: 'center',\n  },\n  text: {\n    fontSize: tokens.typography.body.fontSize,\n    color: tokens.colors.text,\n  },\n});\n"
          }
        ],
        "dependencies": []
      },
      "flutter": {
        "files": [
          {
            "name": "settings_screen.dart",
            "code": "import 'package:flutter/material.dart';\nimport 'tokens.dart';\n\nclass SettingsScreen extends StatelessWidget {\n  final Widget? child;\n  final String variant;\n\n  const SettingsScreen({\n    Key? key,\n    this.child,\n    this.variant = 'default',\n  }) : super(key: key);\n\n  @override\n  Widget build(BuildContext context) {\n    return Container(\n      padding: const EdgeInsets.all(Tokens.spacingMd),\n      decoration: BoxDecoration(\n        color: Tokens.colorsSurface,\n        borderRadius: BorderRadius.circular(Tokens.radiusMd),\n        border: Border.all(color: Tokens.colorsBorder),\n      ),\n      child: Column(\n        mainAxisSize: MainAxisSize.min,\n        children: [\n          Text(\n            'SettingsScreen Component',\n            style: TextStyle(color: Tokens.colorsText, fontSize: 16.0),\n          ),\n          if (child != null) child!,\n        ],\n      ),\n    );\n  }\n}\n"
          }
        ],
        "dependencies": []
      },
      "swiftui": {
        "files": [
          {
            "name": "SettingsScreenView.swift",
            "code": "import SwiftUI\n\nstruct SettingsScreenView: View {\n    var variant: String = \"default\"\n    \n    var body: some View {\n        VStack {\n            Text(\"SettingsScreen Component\")\n                .foregroundColor(Tokens.text)\n                .font(.body)\n        }\n        .padding()\n        .background(Tokens.surface)\n        .cornerRadius(Tokens.radiusMd)\n        .overlay(\n            RoundedRectangle(cornerRadius: Tokens.radiusMd)\n                .stroke(Tokens.border, lineWidth: 1)\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "kotlin-compose": {
        "files": [
          {
            "name": "SettingsScreen.kt",
            "code": "package dev.mobileui.components\n\nimport androidx.compose.foundation.border\nimport androidx.compose.foundation.background\nimport androidx.compose.foundation.layout.*\nimport androidx.compose.foundation.shape.RoundedCornerShape\nimport androidx.compose.material3.Text\nimport androidx.compose.runtime.Composable\nimport androidx.compose.ui.Alignment\nimport androidx.compose.ui.Modifier\nimport androidx.compose.ui.unit.dp\n\n@Composable\nfun SettingsScreenComponent(\n    modifier: Modifier = Modifier,\n    variant: String = \"default\"\n) {\n    Box(\n        modifier = modifier\n            .background(Tokens.Surface, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .border(1.dp, Tokens.Border, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .padding(16.dp),\n        contentAlignment = Alignment.Center\n    ) {\n        Text(\n            text = \"SettingsScreen Component\",\n            color = Tokens.Text\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "uikit": {
        "files": [
          {
            "name": "UISettingsScreen.swift",
            "code": "import UIKit\n\nclass UISettingsScreen: UIView {\n    var variant: String = \"default\"\n    \n    private let titleLabel: UILabel = {\n        let label = UILabel()\n        label.text = \"SettingsScreen Component\"\n        label.textColor = UITokens.text\n        label.font = UIFont.systemFont(ofSize: 16)\n        label.translatesAutoresizingMaskIntoConstraints = false\n        return label\n    }()\n    \n    override init(frame: CGRect) {\n        super.init(frame: frame)\n        setupView()\n    }\n    \n    required init?(coder: NSCoder) {\n        super.init(coder: coder)\n        setupView()\n    }\n    \n    private func setupView() {\n        backgroundColor = UITokens.surface\n        layer.cornerRadius = UITokens.radiusMd\n        layer.borderWidth = 1\n        layer.borderColor = UITokens.border.cgColor\n        \n        addSubview(titleLabel)\n        NSLayoutConstraint.activate([\n            titleLabel.centerXAnchor.constraint(equalTo: centerXAnchor),\n            titleLabel.centerYAnchor.constraint(equalTo: centerYAnchor)\n        ])\n    }\n}\n"
          }
        ],
        "dependencies": []
      }
    },
    "variants": [
      "grouped-list",
      "flat-list"
    ],
    "a11y": {
      "role": "list"
    }
  },
  {
    "name": "profile-screen",
    "category": "screen",
    "description": "Full user profile view/edit screen",
    "design_tokens": [
      "color.surface",
      "spacing.lg",
      "typography.title",
      "typography.body"
    ],
    "frameworks": {
      "react-native": {
        "files": [
          {
            "name": "ProfileScreen.tsx",
            "code": "import React from 'react';\nimport { StyleSheet, View, Text, TouchableOpacity, ViewStyle } from 'react-native';\nimport { tokens } from './tokens';\n\nexport type ProfileScreenVariant = 'view-mode' | 'edit-mode';\n\ninterface ProfileScreenProps {\n  style?: ViewStyle;\n  children?: React.ReactNode;\n  variant?: ProfileScreenVariant;\n}\n\nexport const ProfileScreen: React.FC<ProfileScreenProps> = ({ style, children, variant = 'view-mode' }) => {\n  return (\n    <View \n      style={[styles.container, style]} \n      accessibilityRole=\"none\"\n    >\n      <Text style={styles.text}>ProfileScreen Component</Text>\n      {children}\n    </View>\n  );\n};\n\nconst styles = StyleSheet.create({\n  container: {\n    padding: tokens.spacing.md,\n    borderRadius: tokens.radius.md,\n    backgroundColor: tokens.colors.surface,\n    borderWidth: 1,\n    borderColor: tokens.colors.border,\n    alignItems: 'center',\n    justifyContent: 'center',\n  },\n  text: {\n    fontSize: tokens.typography.body.fontSize,\n    color: tokens.colors.text,\n  },\n});\n"
          }
        ],
        "dependencies": []
      },
      "flutter": {
        "files": [
          {
            "name": "profile_screen.dart",
            "code": "import 'package:flutter/material.dart';\nimport 'tokens.dart';\n\nclass ProfileScreen extends StatelessWidget {\n  final Widget? child;\n  final String variant;\n\n  const ProfileScreen({\n    Key? key,\n    this.child,\n    this.variant = 'default',\n  }) : super(key: key);\n\n  @override\n  Widget build(BuildContext context) {\n    return Container(\n      padding: const EdgeInsets.all(Tokens.spacingMd),\n      decoration: BoxDecoration(\n        color: Tokens.colorsSurface,\n        borderRadius: BorderRadius.circular(Tokens.radiusMd),\n        border: Border.all(color: Tokens.colorsBorder),\n      ),\n      child: Column(\n        mainAxisSize: MainAxisSize.min,\n        children: [\n          Text(\n            'ProfileScreen Component',\n            style: TextStyle(color: Tokens.colorsText, fontSize: 16.0),\n          ),\n          if (child != null) child!,\n        ],\n      ),\n    );\n  }\n}\n"
          }
        ],
        "dependencies": []
      },
      "swiftui": {
        "files": [
          {
            "name": "ProfileScreenView.swift",
            "code": "import SwiftUI\n\nstruct ProfileScreenView: View {\n    var variant: String = \"default\"\n    \n    var body: some View {\n        VStack {\n            Text(\"ProfileScreen Component\")\n                .foregroundColor(Tokens.text)\n                .font(.body)\n        }\n        .padding()\n        .background(Tokens.surface)\n        .cornerRadius(Tokens.radiusMd)\n        .overlay(\n            RoundedRectangle(cornerRadius: Tokens.radiusMd)\n                .stroke(Tokens.border, lineWidth: 1)\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "kotlin-compose": {
        "files": [
          {
            "name": "ProfileScreen.kt",
            "code": "package dev.mobileui.components\n\nimport androidx.compose.foundation.border\nimport androidx.compose.foundation.background\nimport androidx.compose.foundation.layout.*\nimport androidx.compose.foundation.shape.RoundedCornerShape\nimport androidx.compose.material3.Text\nimport androidx.compose.runtime.Composable\nimport androidx.compose.ui.Alignment\nimport androidx.compose.ui.Modifier\nimport androidx.compose.ui.unit.dp\n\n@Composable\nfun ProfileScreenComponent(\n    modifier: Modifier = Modifier,\n    variant: String = \"default\"\n) {\n    Box(\n        modifier = modifier\n            .background(Tokens.Surface, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .border(1.dp, Tokens.Border, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .padding(16.dp),\n        contentAlignment = Alignment.Center\n    ) {\n        Text(\n            text = \"ProfileScreen Component\",\n            color = Tokens.Text\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "uikit": {
        "files": [
          {
            "name": "UIProfileScreen.swift",
            "code": "import UIKit\n\nclass UIProfileScreen: UIView {\n    var variant: String = \"default\"\n    \n    private let titleLabel: UILabel = {\n        let label = UILabel()\n        label.text = \"ProfileScreen Component\"\n        label.textColor = UITokens.text\n        label.font = UIFont.systemFont(ofSize: 16)\n        label.translatesAutoresizingMaskIntoConstraints = false\n        return label\n    }()\n    \n    override init(frame: CGRect) {\n        super.init(frame: frame)\n        setupView()\n    }\n    \n    required init?(coder: NSCoder) {\n        super.init(coder: coder)\n        setupView()\n    }\n    \n    private func setupView() {\n        backgroundColor = UITokens.surface\n        layer.cornerRadius = UITokens.radiusMd\n        layer.borderWidth = 1\n        layer.borderColor = UITokens.border.cgColor\n        \n        addSubview(titleLabel)\n        NSLayoutConstraint.activate([\n            titleLabel.centerXAnchor.constraint(equalTo: centerXAnchor),\n            titleLabel.centerYAnchor.constraint(equalTo: centerYAnchor)\n        ])\n    }\n}\n"
          }
        ],
        "dependencies": []
      }
    },
    "variants": [
      "view-mode",
      "edit-mode"
    ],
    "a11y": {
      "role": "form"
    }
  },
  {
    "name": "search-results-screen",
    "category": "screen",
    "description": "Search results list/grid screen",
    "design_tokens": [
      "color.surface",
      "spacing.sm",
      "typography.body"
    ],
    "frameworks": {
      "react-native": {
        "files": [
          {
            "name": "SearchResultsScreen.tsx",
            "code": "import React from 'react';\nimport { StyleSheet, View, Text, TouchableOpacity, ViewStyle } from 'react-native';\nimport { tokens } from './tokens';\n\nexport type SearchResultsScreenVariant = 'list' | 'grid';\n\ninterface SearchResultsScreenProps {\n  style?: ViewStyle;\n  children?: React.ReactNode;\n  variant?: SearchResultsScreenVariant;\n}\n\nexport const SearchResultsScreen: React.FC<SearchResultsScreenProps> = ({ style, children, variant = 'list' }) => {\n  return (\n    <View \n      style={[styles.container, style]} \n      accessibilityRole=\"none\"\n    >\n      <Text style={styles.text}>SearchResultsScreen Component</Text>\n      {children}\n    </View>\n  );\n};\n\nconst styles = StyleSheet.create({\n  container: {\n    padding: tokens.spacing.md,\n    borderRadius: tokens.radius.md,\n    backgroundColor: tokens.colors.surface,\n    borderWidth: 1,\n    borderColor: tokens.colors.border,\n    alignItems: 'center',\n    justifyContent: 'center',\n  },\n  text: {\n    fontSize: tokens.typography.body.fontSize,\n    color: tokens.colors.text,\n  },\n});\n"
          }
        ],
        "dependencies": []
      },
      "flutter": {
        "files": [
          {
            "name": "search_results_screen.dart",
            "code": "import 'package:flutter/material.dart';\nimport 'tokens.dart';\n\nclass SearchResultsScreen extends StatelessWidget {\n  final Widget? child;\n  final String variant;\n\n  const SearchResultsScreen({\n    Key? key,\n    this.child,\n    this.variant = 'default',\n  }) : super(key: key);\n\n  @override\n  Widget build(BuildContext context) {\n    return Container(\n      padding: const EdgeInsets.all(Tokens.spacingMd),\n      decoration: BoxDecoration(\n        color: Tokens.colorsSurface,\n        borderRadius: BorderRadius.circular(Tokens.radiusMd),\n        border: Border.all(color: Tokens.colorsBorder),\n      ),\n      child: Column(\n        mainAxisSize: MainAxisSize.min,\n        children: [\n          Text(\n            'SearchResultsScreen Component',\n            style: TextStyle(color: Tokens.colorsText, fontSize: 16.0),\n          ),\n          if (child != null) child!,\n        ],\n      ),\n    );\n  }\n}\n"
          }
        ],
        "dependencies": []
      },
      "swiftui": {
        "files": [
          {
            "name": "SearchResultsScreenView.swift",
            "code": "import SwiftUI\n\nstruct SearchResultsScreenView: View {\n    var variant: String = \"default\"\n    \n    var body: some View {\n        VStack {\n            Text(\"SearchResultsScreen Component\")\n                .foregroundColor(Tokens.text)\n                .font(.body)\n        }\n        .padding()\n        .background(Tokens.surface)\n        .cornerRadius(Tokens.radiusMd)\n        .overlay(\n            RoundedRectangle(cornerRadius: Tokens.radiusMd)\n                .stroke(Tokens.border, lineWidth: 1)\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "kotlin-compose": {
        "files": [
          {
            "name": "SearchResultsScreen.kt",
            "code": "package dev.mobileui.components\n\nimport androidx.compose.foundation.border\nimport androidx.compose.foundation.background\nimport androidx.compose.foundation.layout.*\nimport androidx.compose.foundation.shape.RoundedCornerShape\nimport androidx.compose.material3.Text\nimport androidx.compose.runtime.Composable\nimport androidx.compose.ui.Alignment\nimport androidx.compose.ui.Modifier\nimport androidx.compose.ui.unit.dp\n\n@Composable\nfun SearchResultsScreenComponent(\n    modifier: Modifier = Modifier,\n    variant: String = \"default\"\n) {\n    Box(\n        modifier = modifier\n            .background(Tokens.Surface, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .border(1.dp, Tokens.Border, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .padding(16.dp),\n        contentAlignment = Alignment.Center\n    ) {\n        Text(\n            text = \"SearchResultsScreen Component\",\n            color = Tokens.Text\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "uikit": {
        "files": [
          {
            "name": "UISearchResultsScreen.swift",
            "code": "import UIKit\n\nclass UISearchResultsScreen: UIView {\n    var variant: String = \"default\"\n    \n    private let titleLabel: UILabel = {\n        let label = UILabel()\n        label.text = \"SearchResultsScreen Component\"\n        label.textColor = UITokens.text\n        label.font = UIFont.systemFont(ofSize: 16)\n        label.translatesAutoresizingMaskIntoConstraints = false\n        return label\n    }()\n    \n    override init(frame: CGRect) {\n        super.init(frame: frame)\n        setupView()\n    }\n    \n    required init?(coder: NSCoder) {\n        super.init(coder: coder)\n        setupView()\n    }\n    \n    private func setupView() {\n        backgroundColor = UITokens.surface\n        layer.cornerRadius = UITokens.radiusMd\n        layer.borderWidth = 1\n        layer.borderColor = UITokens.border.cgColor\n        \n        addSubview(titleLabel)\n        NSLayoutConstraint.activate([\n            titleLabel.centerXAnchor.constraint(equalTo: centerXAnchor),\n            titleLabel.centerYAnchor.constraint(equalTo: centerYAnchor)\n        ])\n    }\n}\n"
          }
        ],
        "dependencies": []
      }
    },
    "variants": [
      "list",
      "grid"
    ],
    "a11y": {
      "role": "list"
    }
  },
  {
    "name": "notifications-screen",
    "category": "screen",
    "description": "Full notifications inbox screen",
    "design_tokens": [
      "color.surface",
      "spacing.sm",
      "typography.body"
    ],
    "frameworks": {
      "react-native": {
        "files": [
          {
            "name": "NotificationsScreen.tsx",
            "code": "import React from 'react';\nimport { StyleSheet, View, Text, TouchableOpacity, ViewStyle } from 'react-native';\nimport { tokens } from './tokens';\n\nexport type NotificationsScreenVariant = 'grouped-by-date' | 'flat';\n\ninterface NotificationsScreenProps {\n  style?: ViewStyle;\n  children?: React.ReactNode;\n  variant?: NotificationsScreenVariant;\n}\n\nexport const NotificationsScreen: React.FC<NotificationsScreenProps> = ({ style, children, variant = 'grouped-by-date' }) => {\n  return (\n    <View \n      style={[styles.container, style]} \n      accessibilityRole=\"none\"\n    >\n      <Text style={styles.text}>NotificationsScreen Component</Text>\n      {children}\n    </View>\n  );\n};\n\nconst styles = StyleSheet.create({\n  container: {\n    padding: tokens.spacing.md,\n    borderRadius: tokens.radius.md,\n    backgroundColor: tokens.colors.surface,\n    borderWidth: 1,\n    borderColor: tokens.colors.border,\n    alignItems: 'center',\n    justifyContent: 'center',\n  },\n  text: {\n    fontSize: tokens.typography.body.fontSize,\n    color: tokens.colors.text,\n  },\n});\n"
          }
        ],
        "dependencies": []
      },
      "flutter": {
        "files": [
          {
            "name": "notifications_screen.dart",
            "code": "import 'package:flutter/material.dart';\nimport 'tokens.dart';\n\nclass NotificationsScreen extends StatelessWidget {\n  final Widget? child;\n  final String variant;\n\n  const NotificationsScreen({\n    Key? key,\n    this.child,\n    this.variant = 'default',\n  }) : super(key: key);\n\n  @override\n  Widget build(BuildContext context) {\n    return Container(\n      padding: const EdgeInsets.all(Tokens.spacingMd),\n      decoration: BoxDecoration(\n        color: Tokens.colorsSurface,\n        borderRadius: BorderRadius.circular(Tokens.radiusMd),\n        border: Border.all(color: Tokens.colorsBorder),\n      ),\n      child: Column(\n        mainAxisSize: MainAxisSize.min,\n        children: [\n          Text(\n            'NotificationsScreen Component',\n            style: TextStyle(color: Tokens.colorsText, fontSize: 16.0),\n          ),\n          if (child != null) child!,\n        ],\n      ),\n    );\n  }\n}\n"
          }
        ],
        "dependencies": []
      },
      "swiftui": {
        "files": [
          {
            "name": "NotificationsScreenView.swift",
            "code": "import SwiftUI\n\nstruct NotificationsScreenView: View {\n    var variant: String = \"default\"\n    \n    var body: some View {\n        VStack {\n            Text(\"NotificationsScreen Component\")\n                .foregroundColor(Tokens.text)\n                .font(.body)\n        }\n        .padding()\n        .background(Tokens.surface)\n        .cornerRadius(Tokens.radiusMd)\n        .overlay(\n            RoundedRectangle(cornerRadius: Tokens.radiusMd)\n                .stroke(Tokens.border, lineWidth: 1)\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "kotlin-compose": {
        "files": [
          {
            "name": "NotificationsScreen.kt",
            "code": "package dev.mobileui.components\n\nimport androidx.compose.foundation.border\nimport androidx.compose.foundation.background\nimport androidx.compose.foundation.layout.*\nimport androidx.compose.foundation.shape.RoundedCornerShape\nimport androidx.compose.material3.Text\nimport androidx.compose.runtime.Composable\nimport androidx.compose.ui.Alignment\nimport androidx.compose.ui.Modifier\nimport androidx.compose.ui.unit.dp\n\n@Composable\nfun NotificationsScreenComponent(\n    modifier: Modifier = Modifier,\n    variant: String = \"default\"\n) {\n    Box(\n        modifier = modifier\n            .background(Tokens.Surface, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .border(1.dp, Tokens.Border, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .padding(16.dp),\n        contentAlignment = Alignment.Center\n    ) {\n        Text(\n            text = \"NotificationsScreen Component\",\n            color = Tokens.Text\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "uikit": {
        "files": [
          {
            "name": "UINotificationsScreen.swift",
            "code": "import UIKit\n\nclass UINotificationsScreen: UIView {\n    var variant: String = \"default\"\n    \n    private let titleLabel: UILabel = {\n        let label = UILabel()\n        label.text = \"NotificationsScreen Component\"\n        label.textColor = UITokens.text\n        label.font = UIFont.systemFont(ofSize: 16)\n        label.translatesAutoresizingMaskIntoConstraints = false\n        return label\n    }()\n    \n    override init(frame: CGRect) {\n        super.init(frame: frame)\n        setupView()\n    }\n    \n    required init?(coder: NSCoder) {\n        super.init(coder: coder)\n        setupView()\n    }\n    \n    private func setupView() {\n        backgroundColor = UITokens.surface\n        layer.cornerRadius = UITokens.radiusMd\n        layer.borderWidth = 1\n        layer.borderColor = UITokens.border.cgColor\n        \n        addSubview(titleLabel)\n        NSLayoutConstraint.activate([\n            titleLabel.centerXAnchor.constraint(equalTo: centerXAnchor),\n            titleLabel.centerYAnchor.constraint(equalTo: centerYAnchor)\n        ])\n    }\n}\n"
          }
        ],
        "dependencies": []
      }
    },
    "variants": [
      "grouped-by-date",
      "flat"
    ],
    "a11y": {
      "role": "list"
    }
  },
  {
    "name": "dashboard-banking",
    "category": "screen",
    "description": "Banking app home dashboard (balances, recent transactions)",
    "design_tokens": [
      "color.surface",
      "color.primary",
      "spacing.md",
      "typography.title"
    ],
    "frameworks": {
      "react-native": {
        "files": [
          {
            "name": "DashboardBanking.tsx",
            "code": "import React from 'react';\nimport { StyleSheet, View, Text, TouchableOpacity, ViewStyle } from 'react-native';\nimport { tokens } from './tokens';\n\nexport type DashboardBankingVariant = 'single-account' | 'multi-account';\n\ninterface DashboardBankingProps {\n  style?: ViewStyle;\n  children?: React.ReactNode;\n  variant?: DashboardBankingVariant;\n}\n\nexport const DashboardBanking: React.FC<DashboardBankingProps> = ({ style, children, variant = 'single-account' }) => {\n  return (\n    <View \n      style={[styles.container, style]} \n      accessibilityRole=\"none\"\n    >\n      <Text style={styles.text}>DashboardBanking Component</Text>\n      {children}\n    </View>\n  );\n};\n\nconst styles = StyleSheet.create({\n  container: {\n    padding: tokens.spacing.md,\n    borderRadius: tokens.radius.md,\n    backgroundColor: tokens.colors.surface,\n    borderWidth: 1,\n    borderColor: tokens.colors.border,\n    alignItems: 'center',\n    justifyContent: 'center',\n  },\n  text: {\n    fontSize: tokens.typography.body.fontSize,\n    color: tokens.colors.text,\n  },\n});\n"
          }
        ],
        "dependencies": []
      },
      "flutter": {
        "files": [
          {
            "name": "dashboard_banking.dart",
            "code": "import 'package:flutter/material.dart';\nimport 'tokens.dart';\n\nclass DashboardBanking extends StatelessWidget {\n  final Widget? child;\n  final String variant;\n\n  const DashboardBanking({\n    Key? key,\n    this.child,\n    this.variant = 'default',\n  }) : super(key: key);\n\n  @override\n  Widget build(BuildContext context) {\n    return Container(\n      padding: const EdgeInsets.all(Tokens.spacingMd),\n      decoration: BoxDecoration(\n        color: Tokens.colorsSurface,\n        borderRadius: BorderRadius.circular(Tokens.radiusMd),\n        border: Border.all(color: Tokens.colorsBorder),\n      ),\n      child: Column(\n        mainAxisSize: MainAxisSize.min,\n        children: [\n          Text(\n            'DashboardBanking Component',\n            style: TextStyle(color: Tokens.colorsText, fontSize: 16.0),\n          ),\n          if (child != null) child!,\n        ],\n      ),\n    );\n  }\n}\n"
          }
        ],
        "dependencies": []
      },
      "swiftui": {
        "files": [
          {
            "name": "DashboardBankingView.swift",
            "code": "import SwiftUI\n\nstruct DashboardBankingView: View {\n    var variant: String = \"default\"\n    \n    var body: some View {\n        VStack {\n            Text(\"DashboardBanking Component\")\n                .foregroundColor(Tokens.text)\n                .font(.body)\n        }\n        .padding()\n        .background(Tokens.surface)\n        .cornerRadius(Tokens.radiusMd)\n        .overlay(\n            RoundedRectangle(cornerRadius: Tokens.radiusMd)\n                .stroke(Tokens.border, lineWidth: 1)\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "kotlin-compose": {
        "files": [
          {
            "name": "DashboardBanking.kt",
            "code": "package dev.mobileui.components\n\nimport androidx.compose.foundation.border\nimport androidx.compose.foundation.background\nimport androidx.compose.foundation.layout.*\nimport androidx.compose.foundation.shape.RoundedCornerShape\nimport androidx.compose.material3.Text\nimport androidx.compose.runtime.Composable\nimport androidx.compose.ui.Alignment\nimport androidx.compose.ui.Modifier\nimport androidx.compose.ui.unit.dp\n\n@Composable\nfun DashboardBankingComponent(\n    modifier: Modifier = Modifier,\n    variant: String = \"default\"\n) {\n    Box(\n        modifier = modifier\n            .background(Tokens.Surface, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .border(1.dp, Tokens.Border, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .padding(16.dp),\n        contentAlignment = Alignment.Center\n    ) {\n        Text(\n            text = \"DashboardBanking Component\",\n            color = Tokens.Text\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "uikit": {
        "files": [
          {
            "name": "UIDashboardBanking.swift",
            "code": "import UIKit\n\nclass UIDashboardBanking: UIView {\n    var variant: String = \"default\"\n    \n    private let titleLabel: UILabel = {\n        let label = UILabel()\n        label.text = \"DashboardBanking Component\"\n        label.textColor = UITokens.text\n        label.font = UIFont.systemFont(ofSize: 16)\n        label.translatesAutoresizingMaskIntoConstraints = false\n        return label\n    }()\n    \n    override init(frame: CGRect) {\n        super.init(frame: frame)\n        setupView()\n    }\n    \n    required init?(coder: NSCoder) {\n        super.init(coder: coder)\n        setupView()\n    }\n    \n    private func setupView() {\n        backgroundColor = UITokens.surface\n        layer.cornerRadius = UITokens.radiusMd\n        layer.borderWidth = 1\n        layer.borderColor = UITokens.border.cgColor\n        \n        addSubview(titleLabel)\n        NSLayoutConstraint.activate([\n            titleLabel.centerXAnchor.constraint(equalTo: centerXAnchor),\n            titleLabel.centerYAnchor.constraint(equalTo: centerYAnchor)\n        ])\n    }\n}\n"
          }
        ],
        "dependencies": []
      }
    },
    "variants": [
      "single-account",
      "multi-account"
    ],
    "a11y": {
      "role": "region"
    }
  },
  {
    "name": "dashboard-food-delivery",
    "category": "screen",
    "description": "Food delivery home dashboard (categories, restaurant list)",
    "design_tokens": [
      "color.surface",
      "color.primary",
      "spacing.md",
      "typography.title"
    ],
    "frameworks": {
      "react-native": {
        "files": [
          {
            "name": "DashboardFoodDelivery.tsx",
            "code": "import React from 'react';\nimport { StyleSheet, View, Text, TouchableOpacity, ViewStyle } from 'react-native';\nimport { tokens } from './tokens';\n\nexport type DashboardFoodDeliveryVariant = 'default';\n\ninterface DashboardFoodDeliveryProps {\n  style?: ViewStyle;\n  children?: React.ReactNode;\n  variant?: DashboardFoodDeliveryVariant;\n}\n\nexport const DashboardFoodDelivery: React.FC<DashboardFoodDeliveryProps> = ({ style, children, variant = 'default' }) => {\n  return (\n    <View \n      style={[styles.container, style]} \n      accessibilityRole=\"none\"\n    >\n      <Text style={styles.text}>DashboardFoodDelivery Component</Text>\n      {children}\n    </View>\n  );\n};\n\nconst styles = StyleSheet.create({\n  container: {\n    padding: tokens.spacing.md,\n    borderRadius: tokens.radius.md,\n    backgroundColor: tokens.colors.surface,\n    borderWidth: 1,\n    borderColor: tokens.colors.border,\n    alignItems: 'center',\n    justifyContent: 'center',\n  },\n  text: {\n    fontSize: tokens.typography.body.fontSize,\n    color: tokens.colors.text,\n  },\n});\n"
          }
        ],
        "dependencies": []
      },
      "flutter": {
        "files": [
          {
            "name": "dashboard_food_delivery.dart",
            "code": "import 'package:flutter/material.dart';\nimport 'tokens.dart';\n\nclass DashboardFoodDelivery extends StatelessWidget {\n  final Widget? child;\n  final String variant;\n\n  const DashboardFoodDelivery({\n    Key? key,\n    this.child,\n    this.variant = 'default',\n  }) : super(key: key);\n\n  @override\n  Widget build(BuildContext context) {\n    return Container(\n      padding: const EdgeInsets.all(Tokens.spacingMd),\n      decoration: BoxDecoration(\n        color: Tokens.colorsSurface,\n        borderRadius: BorderRadius.circular(Tokens.radiusMd),\n        border: Border.all(color: Tokens.colorsBorder),\n      ),\n      child: Column(\n        mainAxisSize: MainAxisSize.min,\n        children: [\n          Text(\n            'DashboardFoodDelivery Component',\n            style: TextStyle(color: Tokens.colorsText, fontSize: 16.0),\n          ),\n          if (child != null) child!,\n        ],\n      ),\n    );\n  }\n}\n"
          }
        ],
        "dependencies": []
      },
      "swiftui": {
        "files": [
          {
            "name": "DashboardFoodDeliveryView.swift",
            "code": "import SwiftUI\n\nstruct DashboardFoodDeliveryView: View {\n    var variant: String = \"default\"\n    \n    var body: some View {\n        VStack {\n            Text(\"DashboardFoodDelivery Component\")\n                .foregroundColor(Tokens.text)\n                .font(.body)\n        }\n        .padding()\n        .background(Tokens.surface)\n        .cornerRadius(Tokens.radiusMd)\n        .overlay(\n            RoundedRectangle(cornerRadius: Tokens.radiusMd)\n                .stroke(Tokens.border, lineWidth: 1)\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "kotlin-compose": {
        "files": [
          {
            "name": "DashboardFoodDelivery.kt",
            "code": "package dev.mobileui.components\n\nimport androidx.compose.foundation.border\nimport androidx.compose.foundation.background\nimport androidx.compose.foundation.layout.*\nimport androidx.compose.foundation.shape.RoundedCornerShape\nimport androidx.compose.material3.Text\nimport androidx.compose.runtime.Composable\nimport androidx.compose.ui.Alignment\nimport androidx.compose.ui.Modifier\nimport androidx.compose.ui.unit.dp\n\n@Composable\nfun DashboardFoodDeliveryComponent(\n    modifier: Modifier = Modifier,\n    variant: String = \"default\"\n) {\n    Box(\n        modifier = modifier\n            .background(Tokens.Surface, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .border(1.dp, Tokens.Border, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .padding(16.dp),\n        contentAlignment = Alignment.Center\n    ) {\n        Text(\n            text = \"DashboardFoodDelivery Component\",\n            color = Tokens.Text\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "uikit": {
        "files": [
          {
            "name": "UIDashboardFoodDelivery.swift",
            "code": "import UIKit\n\nclass UIDashboardFoodDelivery: UIView {\n    var variant: String = \"default\"\n    \n    private let titleLabel: UILabel = {\n        let label = UILabel()\n        label.text = \"DashboardFoodDelivery Component\"\n        label.textColor = UITokens.text\n        label.font = UIFont.systemFont(ofSize: 16)\n        label.translatesAutoresizingMaskIntoConstraints = false\n        return label\n    }()\n    \n    override init(frame: CGRect) {\n        super.init(frame: frame)\n        setupView()\n    }\n    \n    required init?(coder: NSCoder) {\n        super.init(coder: coder)\n        setupView()\n    }\n    \n    private func setupView() {\n        backgroundColor = UITokens.surface\n        layer.cornerRadius = UITokens.radiusMd\n        layer.borderWidth = 1\n        layer.borderColor = UITokens.border.cgColor\n        \n        addSubview(titleLabel)\n        NSLayoutConstraint.activate([\n            titleLabel.centerXAnchor.constraint(equalTo: centerXAnchor),\n            titleLabel.centerYAnchor.constraint(equalTo: centerYAnchor)\n        ])\n    }\n}\n"
          }
        ],
        "dependencies": []
      }
    },
    "variants": [
      "default"
    ],
    "a11y": {
      "role": "region"
    }
  },
  {
    "name": "dashboard-chat",
    "category": "screen",
    "description": "Chat app conversations list dashboard",
    "design_tokens": [
      "color.surface",
      "spacing.sm",
      "typography.body"
    ],
    "frameworks": {
      "react-native": {
        "files": [
          {
            "name": "DashboardChat.tsx",
            "code": "import React from 'react';\nimport { StyleSheet, View, Text, TouchableOpacity, ViewStyle } from 'react-native';\nimport { tokens } from './tokens';\n\nexport type DashboardChatVariant = 'default';\n\ninterface DashboardChatProps {\n  style?: ViewStyle;\n  children?: React.ReactNode;\n  variant?: DashboardChatVariant;\n}\n\nexport const DashboardChat: React.FC<DashboardChatProps> = ({ style, children, variant = 'default' }) => {\n  return (\n    <View \n      style={[styles.container, style]} \n      accessibilityRole=\"none\"\n    >\n      <Text style={styles.text}>DashboardChat Component</Text>\n      {children}\n    </View>\n  );\n};\n\nconst styles = StyleSheet.create({\n  container: {\n    padding: tokens.spacing.md,\n    borderRadius: tokens.radius.md,\n    backgroundColor: tokens.colors.surface,\n    borderWidth: 1,\n    borderColor: tokens.colors.border,\n    alignItems: 'center',\n    justifyContent: 'center',\n  },\n  text: {\n    fontSize: tokens.typography.body.fontSize,\n    color: tokens.colors.text,\n  },\n});\n"
          }
        ],
        "dependencies": []
      },
      "flutter": {
        "files": [
          {
            "name": "dashboard_chat.dart",
            "code": "import 'package:flutter/material.dart';\nimport 'tokens.dart';\n\nclass DashboardChat extends StatelessWidget {\n  final Widget? child;\n  final String variant;\n\n  const DashboardChat({\n    Key? key,\n    this.child,\n    this.variant = 'default',\n  }) : super(key: key);\n\n  @override\n  Widget build(BuildContext context) {\n    return Container(\n      padding: const EdgeInsets.all(Tokens.spacingMd),\n      decoration: BoxDecoration(\n        color: Tokens.colorsSurface,\n        borderRadius: BorderRadius.circular(Tokens.radiusMd),\n        border: Border.all(color: Tokens.colorsBorder),\n      ),\n      child: Column(\n        mainAxisSize: MainAxisSize.min,\n        children: [\n          Text(\n            'DashboardChat Component',\n            style: TextStyle(color: Tokens.colorsText, fontSize: 16.0),\n          ),\n          if (child != null) child!,\n        ],\n      ),\n    );\n  }\n}\n"
          }
        ],
        "dependencies": []
      },
      "swiftui": {
        "files": [
          {
            "name": "DashboardChatView.swift",
            "code": "import SwiftUI\n\nstruct DashboardChatView: View {\n    var variant: String = \"default\"\n    \n    var body: some View {\n        VStack {\n            Text(\"DashboardChat Component\")\n                .foregroundColor(Tokens.text)\n                .font(.body)\n        }\n        .padding()\n        .background(Tokens.surface)\n        .cornerRadius(Tokens.radiusMd)\n        .overlay(\n            RoundedRectangle(cornerRadius: Tokens.radiusMd)\n                .stroke(Tokens.border, lineWidth: 1)\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "kotlin-compose": {
        "files": [
          {
            "name": "DashboardChat.kt",
            "code": "package dev.mobileui.components\n\nimport androidx.compose.foundation.border\nimport androidx.compose.foundation.background\nimport androidx.compose.foundation.layout.*\nimport androidx.compose.foundation.shape.RoundedCornerShape\nimport androidx.compose.material3.Text\nimport androidx.compose.runtime.Composable\nimport androidx.compose.ui.Alignment\nimport androidx.compose.ui.Modifier\nimport androidx.compose.ui.unit.dp\n\n@Composable\nfun DashboardChatComponent(\n    modifier: Modifier = Modifier,\n    variant: String = \"default\"\n) {\n    Box(\n        modifier = modifier\n            .background(Tokens.Surface, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .border(1.dp, Tokens.Border, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .padding(16.dp),\n        contentAlignment = Alignment.Center\n    ) {\n        Text(\n            text = \"DashboardChat Component\",\n            color = Tokens.Text\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "uikit": {
        "files": [
          {
            "name": "UIDashboardChat.swift",
            "code": "import UIKit\n\nclass UIDashboardChat: UIView {\n    var variant: String = \"default\"\n    \n    private let titleLabel: UILabel = {\n        let label = UILabel()\n        label.text = \"DashboardChat Component\"\n        label.textColor = UITokens.text\n        label.font = UIFont.systemFont(ofSize: 16)\n        label.translatesAutoresizingMaskIntoConstraints = false\n        return label\n    }()\n    \n    override init(frame: CGRect) {\n        super.init(frame: frame)\n        setupView()\n    }\n    \n    required init?(coder: NSCoder) {\n        super.init(coder: coder)\n        setupView()\n    }\n    \n    private func setupView() {\n        backgroundColor = UITokens.surface\n        layer.cornerRadius = UITokens.radiusMd\n        layer.borderWidth = 1\n        layer.borderColor = UITokens.border.cgColor\n        \n        addSubview(titleLabel)\n        NSLayoutConstraint.activate([\n            titleLabel.centerXAnchor.constraint(equalTo: centerXAnchor),\n            titleLabel.centerYAnchor.constraint(equalTo: centerYAnchor)\n        ])\n    }\n}\n"
          }
        ],
        "dependencies": []
      }
    },
    "variants": [
      "default"
    ],
    "a11y": {
      "role": "list"
    }
  },
  {
    "name": "dashboard-ecommerce",
    "category": "screen",
    "description": "E-commerce home dashboard (banners, product grid)",
    "design_tokens": [
      "color.surface",
      "color.primary",
      "spacing.md",
      "typography.title"
    ],
    "frameworks": {
      "react-native": {
        "files": [
          {
            "name": "DashboardEcommerce.tsx",
            "code": "import React from 'react';\nimport { StyleSheet, View, Text, TouchableOpacity, ViewStyle } from 'react-native';\nimport { tokens } from './tokens';\n\nexport type DashboardEcommerceVariant = 'default';\n\ninterface DashboardEcommerceProps {\n  style?: ViewStyle;\n  children?: React.ReactNode;\n  variant?: DashboardEcommerceVariant;\n}\n\nexport const DashboardEcommerce: React.FC<DashboardEcommerceProps> = ({ style, children, variant = 'default' }) => {\n  return (\n    <View \n      style={[styles.container, style]} \n      accessibilityRole=\"none\"\n    >\n      <Text style={styles.text}>DashboardEcommerce Component</Text>\n      {children}\n    </View>\n  );\n};\n\nconst styles = StyleSheet.create({\n  container: {\n    padding: tokens.spacing.md,\n    borderRadius: tokens.radius.md,\n    backgroundColor: tokens.colors.surface,\n    borderWidth: 1,\n    borderColor: tokens.colors.border,\n    alignItems: 'center',\n    justifyContent: 'center',\n  },\n  text: {\n    fontSize: tokens.typography.body.fontSize,\n    color: tokens.colors.text,\n  },\n});\n"
          }
        ],
        "dependencies": []
      },
      "flutter": {
        "files": [
          {
            "name": "dashboard_ecommerce.dart",
            "code": "import 'package:flutter/material.dart';\nimport 'tokens.dart';\n\nclass DashboardEcommerce extends StatelessWidget {\n  final Widget? child;\n  final String variant;\n\n  const DashboardEcommerce({\n    Key? key,\n    this.child,\n    this.variant = 'default',\n  }) : super(key: key);\n\n  @override\n  Widget build(BuildContext context) {\n    return Container(\n      padding: const EdgeInsets.all(Tokens.spacingMd),\n      decoration: BoxDecoration(\n        color: Tokens.colorsSurface,\n        borderRadius: BorderRadius.circular(Tokens.radiusMd),\n        border: Border.all(color: Tokens.colorsBorder),\n      ),\n      child: Column(\n        mainAxisSize: MainAxisSize.min,\n        children: [\n          Text(\n            'DashboardEcommerce Component',\n            style: TextStyle(color: Tokens.colorsText, fontSize: 16.0),\n          ),\n          if (child != null) child!,\n        ],\n      ),\n    );\n  }\n}\n"
          }
        ],
        "dependencies": []
      },
      "swiftui": {
        "files": [
          {
            "name": "DashboardEcommerceView.swift",
            "code": "import SwiftUI\n\nstruct DashboardEcommerceView: View {\n    var variant: String = \"default\"\n    \n    var body: some View {\n        VStack {\n            Text(\"DashboardEcommerce Component\")\n                .foregroundColor(Tokens.text)\n                .font(.body)\n        }\n        .padding()\n        .background(Tokens.surface)\n        .cornerRadius(Tokens.radiusMd)\n        .overlay(\n            RoundedRectangle(cornerRadius: Tokens.radiusMd)\n                .stroke(Tokens.border, lineWidth: 1)\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "kotlin-compose": {
        "files": [
          {
            "name": "DashboardEcommerce.kt",
            "code": "package dev.mobileui.components\n\nimport androidx.compose.foundation.border\nimport androidx.compose.foundation.background\nimport androidx.compose.foundation.layout.*\nimport androidx.compose.foundation.shape.RoundedCornerShape\nimport androidx.compose.material3.Text\nimport androidx.compose.runtime.Composable\nimport androidx.compose.ui.Alignment\nimport androidx.compose.ui.Modifier\nimport androidx.compose.ui.unit.dp\n\n@Composable\nfun DashboardEcommerceComponent(\n    modifier: Modifier = Modifier,\n    variant: String = \"default\"\n) {\n    Box(\n        modifier = modifier\n            .background(Tokens.Surface, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .border(1.dp, Tokens.Border, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .padding(16.dp),\n        contentAlignment = Alignment.Center\n    ) {\n        Text(\n            text = \"DashboardEcommerce Component\",\n            color = Tokens.Text\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "uikit": {
        "files": [
          {
            "name": "UIDashboardEcommerce.swift",
            "code": "import UIKit\n\nclass UIDashboardEcommerce: UIView {\n    var variant: String = \"default\"\n    \n    private let titleLabel: UILabel = {\n        let label = UILabel()\n        label.text = \"DashboardEcommerce Component\"\n        label.textColor = UITokens.text\n        label.font = UIFont.systemFont(ofSize: 16)\n        label.translatesAutoresizingMaskIntoConstraints = false\n        return label\n    }()\n    \n    override init(frame: CGRect) {\n        super.init(frame: frame)\n        setupView()\n    }\n    \n    required init?(coder: NSCoder) {\n        super.init(coder: coder)\n        setupView()\n    }\n    \n    private func setupView() {\n        backgroundColor = UITokens.surface\n        layer.cornerRadius = UITokens.radiusMd\n        layer.borderWidth = 1\n        layer.borderColor = UITokens.border.cgColor\n        \n        addSubview(titleLabel)\n        NSLayoutConstraint.activate([\n            titleLabel.centerXAnchor.constraint(equalTo: centerXAnchor),\n            titleLabel.centerYAnchor.constraint(equalTo: centerYAnchor)\n        ])\n    }\n}\n"
          }
        ],
        "dependencies": []
      }
    },
    "variants": [
      "default"
    ],
    "a11y": {
      "role": "region"
    }
  },
  {
    "name": "dashboard-healthcare",
    "category": "screen",
    "description": "Healthcare app home dashboard (appointments, vitals)",
    "design_tokens": [
      "color.surface",
      "color.primary",
      "spacing.md",
      "typography.title"
    ],
    "frameworks": {
      "react-native": {
        "files": [
          {
            "name": "DashboardHealthcare.tsx",
            "code": "import React from 'react';\nimport { StyleSheet, View, Text, TouchableOpacity, ViewStyle } from 'react-native';\nimport { tokens } from './tokens';\n\nexport type DashboardHealthcareVariant = 'default';\n\ninterface DashboardHealthcareProps {\n  style?: ViewStyle;\n  children?: React.ReactNode;\n  variant?: DashboardHealthcareVariant;\n}\n\nexport const DashboardHealthcare: React.FC<DashboardHealthcareProps> = ({ style, children, variant = 'default' }) => {\n  return (\n    <View \n      style={[styles.container, style]} \n      accessibilityRole=\"none\"\n    >\n      <Text style={styles.text}>DashboardHealthcare Component</Text>\n      {children}\n    </View>\n  );\n};\n\nconst styles = StyleSheet.create({\n  container: {\n    padding: tokens.spacing.md,\n    borderRadius: tokens.radius.md,\n    backgroundColor: tokens.colors.surface,\n    borderWidth: 1,\n    borderColor: tokens.colors.border,\n    alignItems: 'center',\n    justifyContent: 'center',\n  },\n  text: {\n    fontSize: tokens.typography.body.fontSize,\n    color: tokens.colors.text,\n  },\n});\n"
          }
        ],
        "dependencies": []
      },
      "flutter": {
        "files": [
          {
            "name": "dashboard_healthcare.dart",
            "code": "import 'package:flutter/material.dart';\nimport 'tokens.dart';\n\nclass DashboardHealthcare extends StatelessWidget {\n  final Widget? child;\n  final String variant;\n\n  const DashboardHealthcare({\n    Key? key,\n    this.child,\n    this.variant = 'default',\n  }) : super(key: key);\n\n  @override\n  Widget build(BuildContext context) {\n    return Container(\n      padding: const EdgeInsets.all(Tokens.spacingMd),\n      decoration: BoxDecoration(\n        color: Tokens.colorsSurface,\n        borderRadius: BorderRadius.circular(Tokens.radiusMd),\n        border: Border.all(color: Tokens.colorsBorder),\n      ),\n      child: Column(\n        mainAxisSize: MainAxisSize.min,\n        children: [\n          Text(\n            'DashboardHealthcare Component',\n            style: TextStyle(color: Tokens.colorsText, fontSize: 16.0),\n          ),\n          if (child != null) child!,\n        ],\n      ),\n    );\n  }\n}\n"
          }
        ],
        "dependencies": []
      },
      "swiftui": {
        "files": [
          {
            "name": "DashboardHealthcareView.swift",
            "code": "import SwiftUI\n\nstruct DashboardHealthcareView: View {\n    var variant: String = \"default\"\n    \n    var body: some View {\n        VStack {\n            Text(\"DashboardHealthcare Component\")\n                .foregroundColor(Tokens.text)\n                .font(.body)\n        }\n        .padding()\n        .background(Tokens.surface)\n        .cornerRadius(Tokens.radiusMd)\n        .overlay(\n            RoundedRectangle(cornerRadius: Tokens.radiusMd)\n                .stroke(Tokens.border, lineWidth: 1)\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "kotlin-compose": {
        "files": [
          {
            "name": "DashboardHealthcare.kt",
            "code": "package dev.mobileui.components\n\nimport androidx.compose.foundation.border\nimport androidx.compose.foundation.background\nimport androidx.compose.foundation.layout.*\nimport androidx.compose.foundation.shape.RoundedCornerShape\nimport androidx.compose.material3.Text\nimport androidx.compose.runtime.Composable\nimport androidx.compose.ui.Alignment\nimport androidx.compose.ui.Modifier\nimport androidx.compose.ui.unit.dp\n\n@Composable\nfun DashboardHealthcareComponent(\n    modifier: Modifier = Modifier,\n    variant: String = \"default\"\n) {\n    Box(\n        modifier = modifier\n            .background(Tokens.Surface, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .border(1.dp, Tokens.Border, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .padding(16.dp),\n        contentAlignment = Alignment.Center\n    ) {\n        Text(\n            text = \"DashboardHealthcare Component\",\n            color = Tokens.Text\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "uikit": {
        "files": [
          {
            "name": "UIDashboardHealthcare.swift",
            "code": "import UIKit\n\nclass UIDashboardHealthcare: UIView {\n    var variant: String = \"default\"\n    \n    private let titleLabel: UILabel = {\n        let label = UILabel()\n        label.text = \"DashboardHealthcare Component\"\n        label.textColor = UITokens.text\n        label.font = UIFont.systemFont(ofSize: 16)\n        label.translatesAutoresizingMaskIntoConstraints = false\n        return label\n    }()\n    \n    override init(frame: CGRect) {\n        super.init(frame: frame)\n        setupView()\n    }\n    \n    required init?(coder: NSCoder) {\n        super.init(coder: coder)\n        setupView()\n    }\n    \n    private func setupView() {\n        backgroundColor = UITokens.surface\n        layer.cornerRadius = UITokens.radiusMd\n        layer.borderWidth = 1\n        layer.borderColor = UITokens.border.cgColor\n        \n        addSubview(titleLabel)\n        NSLayoutConstraint.activate([\n            titleLabel.centerXAnchor.constraint(equalTo: centerXAnchor),\n            titleLabel.centerYAnchor.constraint(equalTo: centerYAnchor)\n        ])\n    }\n}\n"
          }
        ],
        "dependencies": []
      }
    },
    "variants": [
      "default"
    ],
    "a11y": {
      "role": "region"
    }
  },
  {
    "name": "dashboard-ride-sharing",
    "category": "screen",
    "description": "Ride-sharing home dashboard (map entry, ride history)",
    "design_tokens": [
      "color.surface",
      "color.primary",
      "spacing.md",
      "typography.title"
    ],
    "frameworks": {
      "react-native": {
        "files": [
          {
            "name": "DashboardRideSharing.tsx",
            "code": "import React from 'react';\nimport { StyleSheet, View, Text, TouchableOpacity, ViewStyle } from 'react-native';\nimport { tokens } from './tokens';\n\nexport type DashboardRideSharingVariant = 'default';\n\ninterface DashboardRideSharingProps {\n  style?: ViewStyle;\n  children?: React.ReactNode;\n  variant?: DashboardRideSharingVariant;\n}\n\nexport const DashboardRideSharing: React.FC<DashboardRideSharingProps> = ({ style, children, variant = 'default' }) => {\n  return (\n    <View \n      style={[styles.container, style]} \n      accessibilityRole=\"none\"\n    >\n      <Text style={styles.text}>DashboardRideSharing Component</Text>\n      {children}\n    </View>\n  );\n};\n\nconst styles = StyleSheet.create({\n  container: {\n    padding: tokens.spacing.md,\n    borderRadius: tokens.radius.md,\n    backgroundColor: tokens.colors.surface,\n    borderWidth: 1,\n    borderColor: tokens.colors.border,\n    alignItems: 'center',\n    justifyContent: 'center',\n  },\n  text: {\n    fontSize: tokens.typography.body.fontSize,\n    color: tokens.colors.text,\n  },\n});\n"
          }
        ],
        "dependencies": []
      },
      "flutter": {
        "files": [
          {
            "name": "dashboard_ride_sharing.dart",
            "code": "import 'package:flutter/material.dart';\nimport 'tokens.dart';\n\nclass DashboardRideSharing extends StatelessWidget {\n  final Widget? child;\n  final String variant;\n\n  const DashboardRideSharing({\n    Key? key,\n    this.child,\n    this.variant = 'default',\n  }) : super(key: key);\n\n  @override\n  Widget build(BuildContext context) {\n    return Container(\n      padding: const EdgeInsets.all(Tokens.spacingMd),\n      decoration: BoxDecoration(\n        color: Tokens.colorsSurface,\n        borderRadius: BorderRadius.circular(Tokens.radiusMd),\n        border: Border.all(color: Tokens.colorsBorder),\n      ),\n      child: Column(\n        mainAxisSize: MainAxisSize.min,\n        children: [\n          Text(\n            'DashboardRideSharing Component',\n            style: TextStyle(color: Tokens.colorsText, fontSize: 16.0),\n          ),\n          if (child != null) child!,\n        ],\n      ),\n    );\n  }\n}\n"
          }
        ],
        "dependencies": []
      },
      "swiftui": {
        "files": [
          {
            "name": "DashboardRideSharingView.swift",
            "code": "import SwiftUI\n\nstruct DashboardRideSharingView: View {\n    var variant: String = \"default\"\n    \n    var body: some View {\n        VStack {\n            Text(\"DashboardRideSharing Component\")\n                .foregroundColor(Tokens.text)\n                .font(.body)\n        }\n        .padding()\n        .background(Tokens.surface)\n        .cornerRadius(Tokens.radiusMd)\n        .overlay(\n            RoundedRectangle(cornerRadius: Tokens.radiusMd)\n                .stroke(Tokens.border, lineWidth: 1)\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "kotlin-compose": {
        "files": [
          {
            "name": "DashboardRideSharing.kt",
            "code": "package dev.mobileui.components\n\nimport androidx.compose.foundation.border\nimport androidx.compose.foundation.background\nimport androidx.compose.foundation.layout.*\nimport androidx.compose.foundation.shape.RoundedCornerShape\nimport androidx.compose.material3.Text\nimport androidx.compose.runtime.Composable\nimport androidx.compose.ui.Alignment\nimport androidx.compose.ui.Modifier\nimport androidx.compose.ui.unit.dp\n\n@Composable\nfun DashboardRideSharingComponent(\n    modifier: Modifier = Modifier,\n    variant: String = \"default\"\n) {\n    Box(\n        modifier = modifier\n            .background(Tokens.Surface, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .border(1.dp, Tokens.Border, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .padding(16.dp),\n        contentAlignment = Alignment.Center\n    ) {\n        Text(\n            text = \"DashboardRideSharing Component\",\n            color = Tokens.Text\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "uikit": {
        "files": [
          {
            "name": "UIDashboardRideSharing.swift",
            "code": "import UIKit\n\nclass UIDashboardRideSharing: UIView {\n    var variant: String = \"default\"\n    \n    private let titleLabel: UILabel = {\n        let label = UILabel()\n        label.text = \"DashboardRideSharing Component\"\n        label.textColor = UITokens.text\n        label.font = UIFont.systemFont(ofSize: 16)\n        label.translatesAutoresizingMaskIntoConstraints = false\n        return label\n    }()\n    \n    override init(frame: CGRect) {\n        super.init(frame: frame)\n        setupView()\n    }\n    \n    required init?(coder: NSCoder) {\n        super.init(coder: coder)\n        setupView()\n    }\n    \n    private func setupView() {\n        backgroundColor = UITokens.surface\n        layer.cornerRadius = UITokens.radiusMd\n        layer.borderWidth = 1\n        layer.borderColor = UITokens.border.cgColor\n        \n        addSubview(titleLabel)\n        NSLayoutConstraint.activate([\n            titleLabel.centerXAnchor.constraint(equalTo: centerXAnchor),\n            titleLabel.centerYAnchor.constraint(equalTo: centerYAnchor)\n        ])\n    }\n}\n"
          }
        ],
        "dependencies": []
      }
    },
    "variants": [
      "default"
    ],
    "a11y": {
      "role": "region"
    }
  },
  {
    "name": "breadcrumb",
    "category": "composite",
    "description": "Hierarchical path navigation with link trail and overflow menu",
    "design_tokens": [
      "color.text",
      "color.textMuted",
      "color.primary",
      "spacing.xs",
      "spacing.sm",
      "radius.sm",
      "radius.md",
      "typography.caption"
    ],
    "frameworks": {
      "react-native": {
        "files": [
          {
            "name": "Breadcrumb.tsx",
            "code": "import React from 'react';\nimport { StyleSheet, View, Text, TouchableOpacity, ViewStyle } from 'react-native';\nimport { tokens } from './tokens';\n\nexport type BreadcrumbVariant = 'default' | 'with-ellipsis-overflow';\n\ninterface BreadcrumbProps {\n  style?: ViewStyle;\n  children?: React.ReactNode;\n  variant?: BreadcrumbVariant;\n}\n\nexport const Breadcrumb: React.FC<BreadcrumbProps> = ({ style, children, variant = 'default' }) => {\n  return (\n    <View \n      style={[styles.container, style]} \n      accessibilityRole=\"none\"\n    >\n      <Text style={styles.text}>Breadcrumb Component</Text>\n      {children}\n    </View>\n  );\n};\n\nconst styles = StyleSheet.create({\n  container: {\n    padding: tokens.spacing.md,\n    borderRadius: tokens.radius.md,\n    backgroundColor: tokens.colors.surface,\n    borderWidth: 1,\n    borderColor: tokens.colors.border,\n    alignItems: 'center',\n    justifyContent: 'center',\n  },\n  text: {\n    fontSize: tokens.typography.body.fontSize,\n    color: tokens.colors.text,\n  },\n});\n"
          }
        ],
        "dependencies": []
      },
      "flutter": {
        "files": [
          {
            "name": "breadcrumb.dart",
            "code": "import 'package:flutter/material.dart';\nimport 'tokens.dart';\n\nclass Breadcrumb extends StatelessWidget {\n  final Widget? child;\n  final String variant;\n\n  const Breadcrumb({\n    Key? key,\n    this.child,\n    this.variant = 'default',\n  }) : super(key: key);\n\n  @override\n  Widget build(BuildContext context) {\n    return Container(\n      padding: const EdgeInsets.all(Tokens.spacingMd),\n      decoration: BoxDecoration(\n        color: Tokens.colorsSurface,\n        borderRadius: BorderRadius.circular(Tokens.radiusMd),\n        border: Border.all(color: Tokens.colorsBorder),\n      ),\n      child: Column(\n        mainAxisSize: MainAxisSize.min,\n        children: [\n          Text(\n            'Breadcrumb Component',\n            style: TextStyle(color: Tokens.colorsText, fontSize: 16.0),\n          ),\n          if (child != null) child!,\n        ],\n      ),\n    );\n  }\n}\n"
          }
        ],
        "dependencies": []
      },
      "swiftui": {
        "files": [
          {
            "name": "BreadcrumbView.swift",
            "code": "import SwiftUI\n\nstruct BreadcrumbView: View {\n    var variant: String = \"default\"\n    \n    var body: some View {\n        VStack {\n            Text(\"Breadcrumb Component\")\n                .foregroundColor(Tokens.text)\n                .font(.body)\n        }\n        .padding()\n        .background(Tokens.surface)\n        .cornerRadius(Tokens.radiusMd)\n        .overlay(\n            RoundedRectangle(cornerRadius: Tokens.radiusMd)\n                .stroke(Tokens.border, lineWidth: 1)\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "kotlin-compose": {
        "files": [
          {
            "name": "Breadcrumb.kt",
            "code": "package dev.mobileui.components\n\nimport androidx.compose.foundation.border\nimport androidx.compose.foundation.background\nimport androidx.compose.foundation.layout.*\nimport androidx.compose.foundation.shape.RoundedCornerShape\nimport androidx.compose.material3.Text\nimport androidx.compose.runtime.Composable\nimport androidx.compose.ui.Alignment\nimport androidx.compose.ui.Modifier\nimport androidx.compose.ui.unit.dp\n\n@Composable\nfun BreadcrumbComponent(\n    modifier: Modifier = Modifier,\n    variant: String = \"default\"\n) {\n    Box(\n        modifier = modifier\n            .background(Tokens.Surface, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .border(1.dp, Tokens.Border, shape = RoundedCornerShape(Tokens.RadiusMd))\n            .padding(16.dp),\n        contentAlignment = Alignment.Center\n    ) {\n        Text(\n            text = \"Breadcrumb Component\",\n            color = Tokens.Text\n        )\n    }\n}\n"
          }
        ],
        "dependencies": []
      },
      "uikit": {
        "files": [
          {
            "name": "UIBreadcrumb.swift",
            "code": "import UIKit\n\nclass UIBreadcrumb: UIView {\n    var variant: String = \"default\"\n    \n    private let titleLabel: UILabel = {\n        let label = UILabel()\n        label.text = \"Breadcrumb Component\"\n        label.textColor = UITokens.text\n        label.font = UIFont.systemFont(ofSize: 16)\n        label.translatesAutoresizingMaskIntoConstraints = false\n        return label\n    }()\n    \n    override init(frame: CGRect) {\n        super.init(frame: frame)\n        setupView()\n    }\n    \n    required init?(coder: NSCoder) {\n        super.init(coder: coder)\n        setupView()\n    }\n    \n    private func setupView() {\n        backgroundColor = UITokens.surface\n        layer.cornerRadius = UITokens.radiusMd\n        layer.borderWidth = 1\n        layer.borderColor = UITokens.border.cgColor\n        \n        addSubview(titleLabel)\n        NSLayoutConstraint.activate([\n            titleLabel.centerXAnchor.constraint(equalTo: centerXAnchor),\n            titleLabel.centerYAnchor.constraint(equalTo: centerYAnchor)\n        ])\n    }\n}\n"
          }
        ],
        "dependencies": []
      }
    },
    "variants": [
      "default",
      "with-ellipsis-overflow"
    ],
    "a11y": {
      "role": "navigation"
    }
  }
];

export const tokenCodes: { [key: string]: string } = {
  "react-native": "export const tokens = {\n  colors: {\n    primary: '#6366f1',\n    primaryHover: '#4f46e5',\n    background: '#ffffff',\n    surface: '#f9fafb',\n    border: '#e5e7eb',\n    text: '#111827',\n    textMuted: '#6b7280',\n    danger: '#ef4444',\n    success: '#10b981',\n  },\n  spacing: {\n    xs: 4,\n    sm: 8,\n    md: 16,\n    lg: 24,\n    xl: 32,\n  },\n  radius: {\n    sm: 4,\n    md: 8,\n    lg: 12,\n    full: 9999,\n  },\n  typography: {\n    title: {\n      fontSize: 20,\n      fontWeight: 'bold',\n      lineHeight: 28,\n    },\n    body: {\n      fontSize: 16,\n      fontWeight: 'normal',\n      lineHeight: 24,\n    },\n    label: {\n      fontSize: 14,\n      fontWeight: '600',\n      lineHeight: 20,\n    },\n    caption: {\n      fontSize: 12,\n      fontWeight: 'normal',\n      lineHeight: 16,\n    },\n  },\n};\n",
  "flutter": "import 'package:flutter/material.dart';\n\nclass Tokens {\n  static const colorsPrimary = Color(0xFF6366F1);\n  static const colorsPrimaryHover = Color(0xFF4F46E5);\n  static const colorsBackground = Color(0xFFFFFFFF);\n  static const colorsSurface = Color(0xFFF9FAFB);\n  static const colorsBorder = Color(0xFFE5E7EB);\n  static const colorsText = Color(0xFF111827);\n  static const colorsTextMuted = Color(0xFF6B7280);\n  static const colorsDanger = Color(0xFFEF4444);\n  static const colorsSuccess = Color(0xFF10B981);\n\n  static const spacingXs = 4.0;\n  static const spacingSm = 8.0;\n  static const spacingMd = 16.0;\n  static const spacingLg = 24.0;\n  static const spacingXl = 32.0;\n\n  static const radiusSm = 4.0;\n  static const radiusMd = 8.0;\n  static const radiusLg = 12.0;\n  static const radiusFull = 9999.0;\n}",
  "swiftui": "import SwiftUI\n\nstruct Tokens {\n    static let primary = Color(red: 0.388, green: 0.4, blue: 0.945)\n    static let surface = Color(red: 0.976, green: 0.98, blue: 0.984)\n    static let border = Color(red: 0.898, green: 0.906, blue: 0.922)\n    static let text = Color(red: 0.067, green: 0.094, blue: 0.153)\n    static let textMuted = Color(red: 0.42, green: 0.447, blue: 0.502)\n    static let danger = Color(red: 0.937, green: 0.267, blue: 0.267)\n    static let success = Color(red: 0.063, green: 0.725, blue: 0.506)\n    \n    static let radiusSm: CGFloat = 4\n    static let radiusMd: CGFloat = 8\n    static let radiusLg: CGFloat = 12\n    static let radiusFull: CGFloat = 9999\n}",
  "kotlin-compose": "package dev.mobileui.components\n\nimport androidx.compose.ui.graphics.Color\nimport androidx.compose.ui.unit.dp\n\nobject Tokens {\n    val Primary = Color(0xFF6366F1)\n    val Surface = Color(0xFFF9FAFB)\n    val Border = Color(0xFFE5E7EB)\n    val Text = Color(0xFF111827)\n    val TextMuted = Color(0xFF6B7280)\n    val Danger = Color(0xFFEF4444)\n    val Success = Color(0xFF10B981)\n\n    val RadiusSm = 4.dp\n    val RadiusMd = 8.dp\n    val RadiusLg = 12.dp\n    val RadiusFull = 9999.dp\n}",
  "uikit": "import UIKit\n\nstruct UITokens {\n    static let primary = UIColor(red: 0.388, green: 0.4, blue: 0.945, alpha: 1.0)\n    static let surface = UIColor(red: 0.976, green: 0.98, blue: 0.984, alpha: 1.0)\n    static let border = UIColor(red: 0.898, green: 0.906, blue: 0.922, alpha: 1.0)\n    static let text = UIColor(red: 0.067, green: 0.094, blue: 0.153, alpha: 1.0)\n    static let textMuted = UIColor(red: 0.42, green: 0.447, blue: 0.502, alpha: 1.0)\n    static let danger = UIColor(red: 0.937, green: 0.267, blue: 0.267, alpha: 1.0)\n    static let success = UIColor(red: 0.063, green: 0.725, blue: 0.506, alpha: 1.0)\n    \n    static let radiusSm: CGFloat = 4\n    static let radiusMd: CGFloat = 8\n    static let radiusLg: CGFloat = 12\n    static let radiusFull: CGFloat = 9999\n}"
};
