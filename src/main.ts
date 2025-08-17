import { Grid } from './types.js';
import { stepGrid } from './grid.js';
import { parseArgs } from './config.js';
import { printGrid, saveGrid, showSimulationInfo, sleep } from './display.js';
import { loadPatternFromFile, createRandomPattern } from './patterns.js';

const main = async (): Promise<void> => {
    const config = parseArgs();
        

    let grid: Grid;
    if (config.seedPatternFile) {
        grid = loadPatternFromFile(config.seedPatternFile, config.width, config.height);
    } else {
        grid = createRandomPattern(config.width, config.height, config.randomDensity);
    }
    

    showSimulationInfo(config);
    
    await sleep(1000);
    

    let generation = 0;
    const maxGenerations = config.infiniteLoop ? Number.MAX_SAFE_INTEGER : config.generations;
    
    while (generation < maxGenerations) {
        printGrid(grid, config);
        if (config.showGeneration) {
            console.log(`Generation: ${generation}`);
        }
        
        if (config.outputDir) {
            saveGrid(grid, generation, config.outputDir);
        }
        
        grid = stepGrid(grid);
        await sleep(config.animationDelay);
        generation++;
    }
    
    console.log('\nSimulation complete!');
};