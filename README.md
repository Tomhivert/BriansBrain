# Brian's Brain Cellular Automaton

A TypeScript implementation of Brian's Brain, a cellular automaton similar to Conway's Game of Life but with three states: off, on, and dying.

## What is Brian's Brain?

Brian's Brain is a cellular automaton where each cell can be in one of three states:
- **Off** (dead): represented by `.`
- **On** (alive): represented by `O` 
- **Dying**: represented by `X`

### Rules:
1. An **off** cell becomes **on** if exactly 2 of its 8 neighbors are **on**
2. An **on** cell always becomes **dying** in the next generation
3. A **dying** cell always becomes **off** in the next generation

## Installation

1. Make sure you have Node.js installed
2. Clone or download this project
3. Install dependencies:
   ```bash
   npm install
   ```

## Usage

### Basic Usage

Run with default settings (50x30 grid, 100 generations, random pattern):
```bash
npm start
```

Or using npx directly:
```bash
npx tsx src/main.ts
```

### Command Line Options

```bash
npx tsx src/main.ts [options]
```

**Options:**
- `--seed-pattern <file>` - Load initial pattern from a text file
- `--random-seed` - Generate a random starting pattern
- `--generations <n>` - Number of generations to simulate (default: 100)
- `--width <n>` - Grid width (default: 50)
- `--height <n>` - Grid height (default: 30)
- `--output-dir <dir>` - Directory to save each generation as text files
- `--infinite-loop` - Run simulation indefinitely (press Ctrl+C to stop)
- `--config <file>` - Use custom configuration file
- `--help` - Show help message

### Examples

Generate random pattern and run for 200 generations:
```bash
npx tsx src/main.ts --random-seed --generations 200
```

Use a larger grid:
```bash
npx tsx src/main.ts --random-seed --width 80 --height 40
```

Save output files and run infinitely:
```bash
npx tsx src/main.ts --random-seed --infinite-loop --output-dir ./output
```

Load pattern from file:
```bash
npx tsx src/main.ts --seed-pattern pattern.txt --generations 150
```

## Configuration File

The program automatically loads `config.json` if it exists. You can also specify a custom config file with `--config`.

Example `config.json`:
```json
{
  "simulation": {
    "generations": 100,
    "width": 50,
    "height": 30,
    "animationDelay": 100,
    "infiniteLoop": false
  },
  "seed": {
    "patternFile": null,
    "useRandomSeed": true,
    "randomDensity": 0.3
  },
  "display": {
    "clearScreen": true,
    "showGeneration": true,
    "symbols": {
      "off": ".",
      "on": "O",
      "dying": "X"
    }
  },
  "output": {
    "saveGenerations": false,
    "outputDirectory": "./output",
    "filenamePrefix": "generation_",
    "fileFormat": "txt"
  }
}
```

## Pattern Files

You can create custom starting patterns in text files. Use these characters:
- `.` or `0` for off cells
- `O` or `1` for on cells  
- `X` or `2` for dying cells

Example pattern file:
```
..........
...OO.....
...OO.....
..........
```

## Output Files

When using `--output-dir`, each generation is saved as a text file:
- Files are named `generation_0000.txt`, `generation_0001.txt`, etc.
- Each file contains the grid state using `0` (off), `1` (on), `2` (dying)

## Controls

- **Ctrl+C**: Stop the simulation at any time
- The simulation will pause briefly at the start to show configuration info

## Testing the Code

1. **Quick test**: Run `npm start` to see the default simulation
2. **Pattern test**: Create a simple pattern file and load it with `--seed-pattern`
3. **Output test**: Use `--output-dir ./test-output` to verify file saving works
4. **Performance test**: Try larger grids like `--width 100 --height 60`
5. **Infinite test**: Use `--infinite-loop` and stop with Ctrl+C

## Troubleshooting

- **"Cannot find module"**: Make sure you ran `npm install`
- **Permission errors with output**: Check that the output directory is writable
- **Slow performance**: Reduce grid size or increase animation delay
- **Pattern not loading**: Check that pattern file exists and uses valid characters

## File Structure

- `src/main.ts` - Main entry point and simulation loop
- `src/grid.ts` - Grid logic and cellular automaton rules
- `src/display.ts` - Console output and file saving
- `src/config.ts` - Configuration parsing and command line arguments
- `src/patterns.ts` - Pattern loading and generation
- `src/types.ts` - TypeScript type definitions
- `config.json` - Default configuration file
