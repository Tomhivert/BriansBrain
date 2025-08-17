

import * as fs from 'fs';

import { Grid } from './types.js';
import { createGrid, randomizeGrid } from './grid.js';


export const loadPatternFromFile = (filePath: string, width: number, height: number): Grid => {
    try {
        const content = fs.readFileSync(filePath, 'utf8');
        const lines = content.trim().split('\n');
        const grid = createGrid(width, height);
        
        for (let y = 0; y < Math.min(lines.length, height); y++) {
            const line = lines[y];
            for (let x = 0; x < Math.min(line.length, width); x++) {
                const char = line[x];
                if (char === 'O' || char === '1') {
                    grid[y][x] = 1;
                } else if (char === 'X' || char === '2') {
                    grid[y][x] = 2;
                } else {
                    grid[y][x] = 0;
                }
            }
        }
        
        return grid;
    } catch (error) {
        console.error(`Error loading pattern file: ${(error as Error).message}`);
        process.exit(1);
    }
};


export const createRandomPattern = (width: number, height: number, density: number): Grid => {
    const grid = createGrid(width, height);
    return randomizeGrid(grid, density);
};
