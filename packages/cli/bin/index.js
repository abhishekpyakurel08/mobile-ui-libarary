#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const http = require('http');
const https = require('https');
const readline = require('readline');

const CONFIG_FILE = 'mobileui.config.json';
const REGISTRY_HOST = process.env.MOBILEUI_REGISTRY || 'http://localhost:3000';

let rlInstance = null;
function askQuestion(query) {
  if (!rlInstance) {
    rlInstance = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    });
  }
  return new Promise((resolve) => rlInstance.question(query, (ans) => {
    resolve(ans.trim());
  }));
}

function closeReadline() {
  if (rlInstance) {
    rlInstance.close();
    rlInstance = null;
  }
}

function fetchJson(urlStr) {
  return new Promise((resolve, reject) => {
    const client = urlStr.startsWith('https') ? https : http;
    client.get(urlStr, (res) => {
      if (res.statusCode !== 200) {
        reject(new Error(`Registry returned status code ${res.statusCode}`));
        return;
      }
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        try {
          resolve(JSON.parse(data));
        } catch (e) {
          reject(new Error('Failed to parse registry response.'));
        }
      });
    }).on('error', (err) => {
      reject(err);
    });
  });
}

const frameworks = {
  '1': { name: 'React Native', slug: 'react-native', ext: 'tsx', defaultDir: './src/components', defaultTokens: './src/components/tokens.ts' },
  '2': { name: 'Flutter', slug: 'flutter', ext: 'dart', defaultDir: './lib/components', defaultTokens: './lib/tokens.dart' },
  '3': { name: 'SwiftUI', slug: 'swiftui', ext: 'swift', defaultDir: './Components', defaultTokens: './Components/tokens.swift' },
  '4': { name: 'Kotlin/Compose', slug: 'kotlin-compose', ext: 'kt', defaultDir: './app/src/main/java/dev/mobileui/components', defaultTokens: './app/src/main/java/dev/mobileui/components/Tokens.kt' },
  '5': { name: 'UIKit', slug: 'uikit', ext: 'swift', defaultDir: './Components', defaultTokens: './Components/UITokens.swift' }
};

function getArgValue(argName) {
  const index = args.indexOf(argName);
  if (index !== -1 && index + 1 < args.length) {
    return args[index + 1];
  }
  return null;
}

async function runInit() {
  console.log('\n\x1b[36m========== MobileUI CLI Initialization ==========\x1b[0m\n');
  
  try {
    let choice = getArgValue('--framework') || getArgValue('-f');
    let compDir = getArgValue('--components') || getArgValue('-c');
    let tokensFile = getArgValue('--tokens') || getArgValue('-t');

    let fw;
    if (choice) {
      fw = Object.values(frameworks).find(f => f.slug === choice || f.name.toLowerCase() === choice.toLowerCase() || f.slug.replace('-', '') === choice.toLowerCase()) || frameworks[choice] || frameworks['1'];
    } else {
      console.log('Select your target framework:');
      console.log('  1) React Native');
      console.log('  2) Flutter');
      console.log('  3) SwiftUI');
      console.log('  4) Jetpack Compose (Kotlin)');
      console.log('  5) UIKit (Swift)\n');
      choice = await askQuestion('Framework number [1-5]: ');
      fw = frameworks[choice] || frameworks['1'];
    }
    
    console.log(`Using framework: \x1b[32m${fw.name}\x1b[0m`);
    
    if (!compDir) {
      compDir = await askQuestion(`Components directory [default: ${fw.defaultDir}]: `) || fw.defaultDir;
    } else {
      console.log(`Components directory: \x1b[32m${compDir}\x1b[0m`);
    }

    if (!tokensFile) {
      tokensFile = await askQuestion(`Tokens target path [default: ${fw.defaultTokens}]: `) || fw.defaultTokens;
    } else {
      console.log(`Tokens target path: \x1b[32m${tokensFile}\x1b[0m`);
    }

    console.log('\n\x1b[35mFetching design tokens from registry...\x1b[0m');
    const regData = await fetchJson(`${REGISTRY_HOST}/api/registry`);
    const tokenCode = regData.tokenCodes[fw.slug];

    if (!tokenCode) {
      throw new Error(`Tokens not found for framework ${fw.slug}`);
    }

    // Ensure folders exist
    fs.mkdirSync(path.dirname(tokensFile), { recursive: true });
    fs.mkdirSync(compDir, { recursive: true });

    // Write tokens
    fs.writeFileSync(tokensFile, tokenCode, 'utf8');
    console.log(`\x1b[32m✔ Saved Design Tokens to ${tokensFile}\x1b[0m`);

    // Write config
    const config = {
      framework: fw.slug,
      componentsDir: compDir,
      tokensPath: tokensFile,
      registryUrl: REGISTRY_HOST
    };
    fs.writeFileSync(CONFIG_FILE, JSON.stringify(config, null, 2), 'utf8');
    console.log(`\x1b[32m✔ Created ${CONFIG_FILE}\x1b[0m`);
    
    console.log('\n\x1b[36mInitialization complete! You can now run:\x1b[0m');
    console.log(`  npx mobileui add button\n`);
  } catch (err) {
    console.error(`\x1b[31mError during initialization: ${err.message}\x1b[0m`);
    console.error(`Please ensure your local web registry is running at ${REGISTRY_HOST} (npm run dev) or set the MOBILEUI_REGISTRY environment variable.`);
  } finally {
    closeReadline();
  }
}

async function runAdd(componentName) {
  if (!fs.existsSync(CONFIG_FILE)) {
    console.error('\x1b[31mError: mobileui.config.json not found.\x1b[0m');
    console.log('Please initialize your project first by running:\n  npx mobileui init\n');
    return;
  }

  const config = JSON.parse(fs.readFileSync(CONFIG_FILE, 'utf8'));
  const host = config.registryUrl || REGISTRY_HOST;

  console.log(`\n\x1b[35mDownloading ${componentName} for ${config.framework}...\x1b[0m`);
  try {
    const componentData = await fetchJson(`${host}/api/components/${componentName}`);
    const fwData = componentData.frameworks[config.framework];

    if (!fwData || !fwData.files || fwData.files.length === 0) {
      throw new Error(`Component does not support platform ${config.framework}`);
    }

    fs.mkdirSync(config.componentsDir, { recursive: true });

    for (const file of fwData.files) {
      const targetPath = path.join(config.componentsDir, file.name);
      fs.writeFileSync(targetPath, file.code, 'utf8');
      console.log(`\x1b[32m✔ Wrote component file: ${targetPath}\x1b[0m`);
    }

    if (fwData.dependencies && fwData.dependencies.length > 0) {
      console.log(`\n\x1b[33m⚠ Framework dependencies required for ${componentName}:\x1b[0m`);
      console.log(`  ${fwData.dependencies.join(', ')}`);
      console.log('\nPlease run pnpm/npm install to download them.');
    }

    console.log(`\n\x1b[36m✔ Component ${componentName} added successfully!\x1b[0m\n`);
  } catch (err) {
    console.error(`\x1b[31mError adding component: ${err.message}\x1b[0m`);
  }
}

function showHelp() {
  console.log('\n\x1b[35mMobileUI CLI Tools\x1b[0m');
  console.log('Usage:');
  console.log('  npx mobileui init              Initialize directory structures and tokens');
  console.log('  npx mobileui add [component]   Copy component files into your codebase');
  console.log('  npx mobileui --help            Show CLI help instructions\n');
}

const args = process.argv.slice(2);
const command = args[0];

if (command === 'init') {
  runInit();
} else if (command === 'add') {
  const comp = args[1];
  if (!comp) {
    console.error('\x1b[31mError: Please specify a component name. (e.g. npx mobileui add button)\x1b[0m\n');
  } else {
    runAdd(comp);
  }
} else {
  showHelp();
}
