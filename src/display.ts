import * as fs from 'fs';
import * as path from 'path';

import { Grid, Config } from './types.js';


export const gridToString = (grid: Grid, config: Config): string => {
    return grid.map(row => 
        row.map(cell => {
            switch (cell) {
                case 0: return config.symbols.off;
                case 1: return config.symbols.on;
                case 2: return config.symbols.dying;
                default: return config.symbols.off;
            }
        }).join('')
    ).join('\n');
};


export const printGrid = (grid: Grid, config: Config): void => {
    const output = gridToString(grid, config);
    


    console.log(output);
};


export const saveGrid = (grid: Grid, generation: number, outputDir: string): void => {
    if (!outputDir) return;
    
    try {
        if (!fs.existsSync(outputDir)) {
            fs.mkdirSync(outputDir, { recursive: true });
        }
        
        const filename = path.join(outputDir, `generation_${generation.toString().padStart(4, '0')}.txt`);
        const content = grid.map(row => 
            row.map(cell => cell.toString()).join('')
        ).join('\n');
        
        fs.writeFileSync(filename, content);
    } catch (error) {
        console.error(`Error saving generation ${generation}: ${(error as Error).message}`);
    }
};


export const showSimulationInfo = (config: Config): void => {
    console.log(`Starting Brian's Brain simulation:`);
    console.log(`Grid: ${config.width}x${config.height}`);
    console.log(`Generations: ${config.infiniteLoop ? 'Infinite (press Ctrl+C to stop)' : config.generations}`);
    console.log(`Output directory: ${config.outputDir || 'none'}`);
    console.log('Press Ctrl+C to stop\n');
};


export const sleep = (ms: number): Promise<void> => new Promise(resolve => setTimeout(resolve, ms));
