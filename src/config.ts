import * as fs from 'fs';

import { Config, ConfigFile } from './types.js';


export const loadConfigFile = (configPath: string = './config.json'): ConfigFile | null => {
    try {
        if (fs.existsSync(configPath)) {
            const configContent = fs.readFileSync(configPath, 'utf8');
            return JSON.parse(configContent);
        }
    } catch (error) {
        console.warn(`Warning: Could not load config file: ${(error as Error).message}`);
    }
    return null;
};


export const mergeConfig = (fileConfig: ConfigFile | null): Config => {
    const defaultConfig: Config = {
        seedPatternFile: null,
        randomSeed: false,
        generations: 100,
        width: 50,
        height: 30,
        outputDir: null,
        animationDelay: 100,
        randomDensity: 0.3,
        clearScreen: true,
        showGeneration: true,
        infiniteLoop: false,
        symbols: {
            off: '.',
            on: 'O',
            dying: 'X'
        }
    };
    
    if (!fileConfig) {
        return defaultConfig;
    }
    
    return {
        seedPatternFile: fileConfig.seed.patternFile,
        randomSeed: fileConfig.seed.useRandomSeed,
        generations: fileConfig.simulation.generations,
        width: fileConfig.simulation.width,
        height: fileConfig.simulation.height,
        outputDir: fileConfig.output.saveGenerations ? fileConfig.output.outputDirectory : null,
        animationDelay: fileConfig.simulation.animationDelay,
        randomDensity: fileConfig.seed.randomDensity,
        clearScreen: fileConfig.display.clearScreen,
        showGeneration: fileConfig.display.showGeneration,
        infiniteLoop: fileConfig.simulation.infiniteLoop ?? false,
        symbols: fileConfig.display.symbols
    };
};


export const parseArgs = (): Config => {
    const args = process.argv.slice(2);
    const fileConfig = loadConfigFile();
    const config = mergeConfig(fileConfig);
    
    for (let i = 0; i < args.length; i++) {
        const arg = args[i];
        
        if (arg === '--seed-pattern' && i + 1 < args.length) {
            config.seedPatternFile = args[++i];
        } else if (arg === '--random-seed') {
            config.randomSeed = true;
        } else if (arg === '--generations' && i + 1 < args.length) {
            config.generations = parseInt(args[++i]);
        } else if (arg === '--width' && i + 1 < args.length) {
            config.width = parseInt(args[++i]);
        } else if (arg === '--height' && i + 1 < args.length) {
            config.height = parseInt(args[++i]);
        } else if (arg === '--output-dir' && i + 1 < args.length) {
            config.outputDir = args[++i];
        } else if (arg === '--infinite-loop') {
            config.infiniteLoop = true;
        } else if (arg === '--config' && i + 1 < args.length) {

            const customConfig = loadConfigFile(args[++i]);
            if (customConfig) {
                Object.assign(config, mergeConfig(customConfig));
            }
        } else if (arg === '--help') {
            showHelp();
            process.exit(0);
        }
    }
    
    return config;
};


export const showHelp = (): void => {
    console.log(`
Brian's Brain Cellular Automaton CLI Tool

Usage: npx tsx main.ts [options]

Options:
  --seed-pattern <file>    Path to seed pattern file
  --random-seed           Generate random seed pattern
  --generations <n>       Number of generations to simulate
  --width <n>            Grid width
  --height <n>           Grid height
  --output-dir <dir>     Directory to save generations
  --infinite-loop        Run simulation indefinitely (press Ctrl+C to stop)
  --config <file>        Path to configuration file (default: ./config.json)
  --help                 Show this help message

Configuration:
  The tool will automatically load ./config.json if it exists.
  Command-line arguments override configuration file settings.

Examples:
  npx tsx main.ts --random-seed --generations 200 --width 80 --height 40
  npx tsx main.ts --seed-pattern pattern.txt --generations 100 --output-dir ./output
  npx tsx main.ts --random-seed --infinite-loop
  npx tsx main.ts --config custom-config.json
    `);
};