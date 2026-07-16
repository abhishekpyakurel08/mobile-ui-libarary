/* eslint-disable */
const fs = require('fs');
const path = require('path');

const META_PATH = path.join(__dirname, '../src/registry/registry-meta.json');
const COMPONENTS_DIR = path.join(__dirname, '../src/registry/components');
const OUTPUT_TS_PATH = path.join(__dirname, '../src/registry/registry.ts');

if (!fs.existsSync(COMPONENTS_DIR)) {
  fs.mkdirSync(COMPONENTS_DIR, { recursive: true });
}

// Read metadata
const metadata = JSON.parse(fs.readFileSync(META_PATH, 'utf8'));

// Maps web accessibility roles to react-native's AccessibilityRole type
const roleMapper = {
  'img': 'image',
  'textbox': 'text',
  'searchbox': 'search',
  'dialog': 'none',
  'navigation': 'none',
  'progressbar': 'none',
  'region': 'none',
  'form': 'none',
  'list': 'none',
  'listitem': 'none',
  'status': 'none',
  'group': 'none',
  'slider': 'adjustable'
};

function generateRNCode(componentName, variants, a11y, design_tokens) {
  const capitalized = componentName.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join('');
  const webRole = a11y && a11y.role ? a11y.role : 'group';
  const rnRole = roleMapper[webRole] || webRole;

  let code = `import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ViewStyle } from 'react-native';
import { tokens } from './tokens';

`;
  if (variants && variants.length > 0) {
    code += `export type ${capitalized}Variant = ${variants.map(v => `'${v}'`).join(' | ')};\n\n`;
  }
  code += `interface ${capitalized}Props {
  style?: ViewStyle;
  children?: React.ReactNode;
`;
  if (variants && variants.length > 0) {
    code += `  variant?: ${capitalized}Variant;\n`;
  }
  code += `}\n\n`;
  code += `export const ${capitalized}: React.FC<${capitalized}Props> = ({ style, children${variants && variants.length > 0 ? ", variant = '" + variants[0] + "'" : ""} }) => {
  return (
    <View 
      style={[styles.container, style]} 
      accessibilityRole="${rnRole}"
    >
      <Text style={styles.text}>${capitalized} Component</Text>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: tokens.spacing.md,
    borderRadius: tokens.radius.md,
    backgroundColor: tokens.colors.surface,
    borderWidth: 1,
    borderColor: tokens.colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: tokens.typography.body.fontSize,
    color: tokens.colors.text,
  },
});
`;
  return code;
}

function generateFlutterCode(componentName, variants, a11y, design_tokens) {
  const capitalized = componentName.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join('');
  return `import 'package:flutter/material.dart';
import 'tokens.dart';

class ${capitalized} extends StatelessWidget {
  final Widget? child;
  final String variant;

  const ${capitalized}({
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
            '${capitalized} Component',
            style: TextStyle(color: Tokens.colorsText, fontSize: 16.0),
          ),
          if (child != null) child!,
        ],
      ),
    );
  }
}
`;
}

function generateSwiftUICode(componentName, variants, a11y, design_tokens) {
  const capitalized = componentName.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join('');
  return `import SwiftUI

struct ${capitalized}View: View {
    var variant: String = "default"
    
    var body: some View {
        VStack {
            Text("${capitalized} Component")
                .foregroundColor(Tokens.text)
                .font(.body)
        }
        .padding()
        .background(Tokens.surface)
        .cornerRadius(Tokens.radiusMd)
        .overlay(
            RoundedRectangle(cornerRadius: Tokens.radiusMd)
                .stroke(Tokens.border, lineWidth: 1)
        )
    }
}
`;
}

function generateKotlinComposeCode(componentName, variants, a11y, design_tokens) {
  const capitalized = componentName.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join('');
  return `package dev.mobileui.components

import androidx.compose.foundation.border
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp

@Composable
fun ${capitalized}Component(
    modifier: Modifier = Modifier,
    variant: String = "default"
) {
    Box(
        modifier = modifier
            .background(Tokens.Surface, shape = RoundedCornerShape(Tokens.RadiusMd))
            .border(1.dp, Tokens.Border, shape = RoundedCornerShape(Tokens.RadiusMd))
            .padding(16.dp),
        contentAlignment = Alignment.Center
    ) {
        Text(
            text = "${capitalized} Component",
            color = Tokens.Text
        )
    }
}
`;
}

function generateUIKitCode(componentName, variants, a11y, design_tokens) {
  const capitalized = componentName.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join('');
  return `import UIKit

class UI${capitalized}: UIView {
    var variant: String = "default"
    
    private let titleLabel: UILabel = {
        let label = UILabel()
        label.text = "${capitalized} Component"
        label.textColor = UITokens.text
        label.font = UIFont.systemFont(ofSize: 16)
        label.translatesAutoresizingMaskIntoConstraints = false
        return label
    }()
    
    override init(frame: CGRect) {
        super.init(frame: frame)
        setupView()
    }
    
    required init?(coder: NSCoder) {
        super.init(coder: coder)
        setupView()
    }
    
    private func setupView() {
        backgroundColor = UITokens.surface
        layer.cornerRadius = UITokens.radiusMd
        layer.borderWidth = 1
        layer.borderColor = UITokens.border.cgColor
        
        addSubview(titleLabel)
        NSLayoutConstraint.activate([
            titleLabel.centerXAnchor.constraint(equalTo: centerXAnchor),
            titleLabel.centerYAnchor.constraint(equalTo: centerYAnchor)
        ])
    }
}
`;
}

// Generate tokens files for all 5 frameworks
const frameworksList = ['react-native', 'flutter', 'swiftui', 'kotlin-compose', 'uikit'];
const tokenCodes = {};

for (const fw of frameworksList) {
  const fwDir = path.join(COMPONENTS_DIR, fw);
  if (!fs.existsSync(fwDir)) {
    fs.mkdirSync(fwDir, { recursive: true });
  }

  let tokenFilename = '';
  let tokenContent = '';

  if (fw === 'react-native') {
    tokenFilename = 'tokens.ts';
    tokenContent = `export const tokens = {
  colors: {
    primary: '#6366f1',
    primaryHover: '#4f46e5',
    background: '#ffffff',
    surface: '#f9fafb',
    border: '#e5e7eb',
    text: '#111827',
    textMuted: '#6b7280',
    danger: '#ef4444',
    success: '#10b981',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },
  radius: {
    sm: 4,
    md: 8,
    lg: 12,
    full: 9999,
  },
  typography: {
    title: {
      fontSize: 20,
      fontWeight: 'bold',
      lineHeight: 28,
    },
    body: {
      fontSize: 16,
      fontWeight: 'normal',
      lineHeight: 24,
    },
    label: {
      fontSize: 14,
      fontWeight: '600',
      lineHeight: 20,
    },
    caption: {
      fontSize: 12,
      fontWeight: 'normal',
      lineHeight: 16,
    },
  },
};`;
  } else if (fw === 'flutter') {
    tokenFilename = 'tokens.dart';
    tokenContent = `import 'package:flutter/material.dart';

class Tokens {
  static const colorsPrimary = Color(0xFF6366F1);
  static const colorsPrimaryHover = Color(0xFF4F46E5);
  static const colorsBackground = Color(0xFFFFFFFF);
  static const colorsSurface = Color(0xFFF9FAFB);
  static const colorsBorder = Color(0xFFE5E7EB);
  static const colorsText = Color(0xFF111827);
  static const colorsTextMuted = Color(0xFF6B7280);
  static const colorsDanger = Color(0xFFEF4444);
  static const colorsSuccess = Color(0xFF10B981);

  static const spacingXs = 4.0;
  static const spacingSm = 8.0;
  static const spacingMd = 16.0;
  static const spacingLg = 24.0;
  static const spacingXl = 32.0;

  static const radiusSm = 4.0;
  static const radiusMd = 8.0;
  static const radiusLg = 12.0;
  static const radiusFull = 9999.0;
}`;
  } else if (fw === 'swiftui') {
    tokenFilename = 'tokens.swift';
    tokenContent = `import SwiftUI

struct Tokens {
    static let primary = Color(red: 0.388, green: 0.4, blue: 0.945)
    static let surface = Color(red: 0.976, green: 0.98, blue: 0.984)
    static let border = Color(red: 0.898, green: 0.906, blue: 0.922)
    static let text = Color(red: 0.067, green: 0.094, blue: 0.153)
    static let textMuted = Color(red: 0.42, green: 0.447, blue: 0.502)
    static let danger = Color(red: 0.937, green: 0.267, blue: 0.267)
    static let success = Color(red: 0.063, green: 0.725, blue: 0.506)
    
    static let radiusSm: CGFloat = 4
    static let radiusMd: CGFloat = 8
    static let radiusLg: CGFloat = 12
    static let radiusFull: CGFloat = 9999
}`;
  } else if (fw === 'kotlin-compose') {
    tokenFilename = 'Tokens.kt';
    tokenContent = `package dev.mobileui.components

import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp

object Tokens {
    val Primary = Color(0xFF6366F1)
    val Surface = Color(0xFFF9FAFB)
    val Border = Color(0xFFE5E7EB)
    val Text = Color(0xFF111827)
    val TextMuted = Color(0xFF6B7280)
    val Danger = Color(0xFFEF4444)
    val Success = Color(0xFF10B981)

    val RadiusSm = 4.dp
    val RadiusMd = 8.dp
    val RadiusLg = 12.dp
    val RadiusFull = 9999.dp
}`;
  } else if (fw === 'uikit') {
    tokenFilename = 'UITokens.swift';
    tokenContent = `import UIKit

struct UITokens {
    static let primary = UIColor(red: 0.388, green: 0.4, blue: 0.945, alpha: 1.0)
    static let surface = UIColor(red: 0.976, green: 0.98, blue: 0.984, alpha: 1.0)
    static let border = UIColor(red: 0.898, green: 0.906, blue: 0.922, alpha: 1.0)
    static let text = UIColor(red: 0.067, green: 0.094, blue: 0.153, alpha: 1.0)
    static let textMuted = UIColor(red: 0.42, green: 0.447, blue: 0.502, alpha: 1.0)
    static let danger = UIColor(red: 0.937, green: 0.267, blue: 0.267, alpha: 1.0)
    static let success = UIColor(red: 0.063, green: 0.725, blue: 0.506, alpha: 1.0)
    
    static let radiusSm: CGFloat = 4
    static let radiusMd: CGFloat = 8
    static let radiusLg: CGFloat = 12
    static let radiusFull: CGFloat = 9999
}`;
  }

  const tokenFilePath = path.join(fwDir, tokenFilename);
  if (!fs.existsSync(tokenFilePath)) {
    fs.writeFileSync(tokenFilePath, tokenContent, 'utf8');
  }
  tokenCodes[fw] = fs.readFileSync(tokenFilePath, 'utf8');
}

const compiledComponents = [];
const preservedFiles = ['Button.tsx', 'Input.tsx', 'Card.tsx', 'tokens.ts'];

for (const comp of metadata.components) {
  const compFrameworks = {};

  for (const fw of frameworksList) {
    const fwDir = path.join(COMPONENTS_DIR, fw);
    
    // Determine filename
    let filename = '';
    const capName = comp.name.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join('');
    
    if (fw === 'react-native') {
      filename = comp.frameworks['react-native']?.files[0] || `${capName}.tsx`;
    } else if (fw === 'flutter') {
      filename = `${comp.name.replace(/-/g, '_')}.dart`;
    } else if (fw === 'swiftui') {
      filename = `${capName}View.swift`;
    } else if (fw === 'kotlin-compose') {
      filename = `${capName}.kt`;
    } else if (fw === 'uikit') {
      filename = `UI${capName}.swift`;
    }

    const filePath = path.join(fwDir, filename);
    let code = '';
    
    // Detect if we should overwrite template files
    const exists = fs.existsSync(filePath);
    let isDefaultTemplate = false;
    if (exists) {
      const currentContent = fs.readFileSync(filePath, 'utf8');
      if (
        currentContent.includes('Component') && 
        !preservedFiles.includes(filename)
      ) {
        isDefaultTemplate = true;
      }
    }

    if (!exists || isDefaultTemplate) {
      if (fw === 'react-native') {
        code = generateRNCode(comp.name, comp.variants, comp.a11y, comp.design_tokens);
      } else if (fw === 'flutter') {
        code = generateFlutterCode(comp.name, comp.variants, comp.a11y, comp.design_tokens);
      } else if (fw === 'swiftui') {
        code = generateSwiftUICode(comp.name, comp.variants, comp.a11y, comp.design_tokens);
      } else if (fw === 'kotlin-compose') {
        code = generateKotlinComposeCode(comp.name, comp.variants, comp.a11y, comp.design_tokens);
      } else if (fw === 'uikit') {
        code = generateUIKitCode(comp.name, comp.variants, comp.a11y, comp.design_tokens);
      }
      fs.writeFileSync(filePath, code, 'utf8');
    } else {
      code = fs.readFileSync(filePath, 'utf8');
    }

    compFrameworks[fw] = {
      files: [{ name: filename, code }],
      dependencies: fw === 'react-native' ? (comp.frameworks['react-native']?.dependencies || []) : []
    };
  }

  compiledComponents.push({
    name: comp.name,
    category: comp.category,
    description: comp.description,
    design_tokens: comp.design_tokens,
    frameworks: compFrameworks,
    variants: comp.variants || [],
    a11y: comp.a11y || { role: 'group' }
  });
}

// Write output TS file
const outputTsCode = `// Generated automatically by build-registry.js. Do not edit.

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

export const registry: ComponentEntry[] = ${JSON.stringify(compiledComponents, null, 2)};

export const tokenCodes: { [key: string]: string } = ${JSON.stringify(tokenCodes, null, 2)};
`;

fs.writeFileSync(OUTPUT_TS_PATH, outputTsCode, 'utf8');
console.log(`Registry built successfully. Expanded for 5 frameworks for each of the ${compiledComponents.length} components.`);
