
export type CellState = 0 | 1 | 2; 


export type Grid = CellState[][];


export interface Config {
    seedPatternFile: string | null;
    randomSeed: boolean;
    generations: number;
    width: number;
    height: number;
    outputDir: string | null;
    animationDelay: number;
    randomDensity: number;
    clearScreen: boolean;
    showGeneration: boolean;
    infiniteLoop: boolean;
    symbols: {
        off: string;
        on: string;
        dying: string;
    };
}


export interface ConfigFile {
    simulation: {
        generations: number;
        width: number;
        height: number;
        animationDelay: number;
        infiniteLoop: boolean;
    };
    seed: {
        patternFile: string | null;
        useRandomSeed: boolean;
        randomDensity: number;
    };
    display: {
        clearScreen: boolean;
        showGeneration: boolean;
        symbols: {
            off: string;
            on: string;
            dying: string;
        };
    };
    output: {
        saveGenerations: boolean;
        outputDirectory: string;
        filenamePrefix: string;
        fileFormat: string;
    };
}
