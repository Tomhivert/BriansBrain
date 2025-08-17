

import { Grid, CellState } from './types.js';


export const createGrid = (width: number, height: number): Grid => 
    Array(height).fill(null).map(() => Array(width).fill(0));


export const getCell = (grid: Grid, x: number, y: number): CellState => {
    if (x >= 0 && x < grid[0].length && y >= 0 && y < grid.length) {
        return grid[y][x];
    }
    return 0;
};


export const countOnNeighbors = (grid: Grid, x: number, y: number): number => {
    let count = 0;
    for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
            if (dx === 0 && dy === 0) continue;
            const nx = x + dx;
            const ny = y + dy;
            if (getCell(grid, nx, ny) === 1) {
                count++;
            }
        }
    }
    return count;
};


export const stepGrid = (grid: Grid): Grid => {
    const height = grid.length;
    const width = grid[0].length;
    const newGrid = createGrid(width, height);

    for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
            const currentState = grid[y][x];
            const onNeighbors = countOnNeighbors(grid, x, y);

            if (currentState === 0) {
                newGrid[y][x] = onNeighbors === 2 ? 1 : 0;
            } else if (currentState === 1) {
                newGrid[y][x] = 2;
            } else if (currentState === 2) {
                newGrid[y][x] = 0;
            }
        }
    }

    return newGrid;
};


export const randomizeGrid = (grid: Grid, density: number): Grid => {
    const height = grid.length;
    const width = grid[0].length;
    
    for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
            if (Math.random() < density) {
                grid[y][x] = 1;
            }
        }
    }
    
    return grid;
};
