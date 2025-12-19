# Brainfuck Compiler in Brainfuck

A self-hosting Brainfuck-to-C compiler written entirely in Brainfuck, along with a web-based UI for testing and running Brainfuck programs.

## Features

- **bf2c.bf**: A Brainfuck compiler written in Brainfuck that compiles Brainfuck source code to C
- **Web UI**: An interactive browser-based IDE for writing, running, and debugging Brainfuck programs
- **JavaScript Interpreter**: A fast Brainfuck interpreter for instant execution
- **Memory Visualization**: Real-time view of the tape memory during execution
- **Sample Programs**: Collection of example Brainfuck programs to get started

## Quick Start

1. Open `index.html` in your browser
2. Write or paste Brainfuck code in the editor
3. Click "Run" to execute, or "Compile to C" to generate C code

## The bf2c.bf Compiler

The `bf2c.bf` file is a Brainfuck program that reads Brainfuck source code and outputs equivalent C code. This is a classic example of a self-hosting compiler.

### How it works

The compiler:
1. Outputs the C header: `#include <stdio.h>` and `int main() { char m[30000]; char *p = m;`
2. For each Brainfuck command, outputs the corresponding C code:
   - `>` → `++p;`
   - `<` → `--p;`
   - `+` → `++*p;`
   - `-` → `--*p;`
   - `.` → `putchar(*p);`
   - `,` → `*p=getchar();`
   - `[` → `while(*p){`
   - `]` → `}`
3. Outputs the C footer: `return 0; }`

### Usage

You can run the compiler using any Brainfuck interpreter:

```bash
# Using a brainfuck interpreter
bf bf2c.bf < program.bf > program.c

# Then compile and run the C code
gcc program.c -o program
./program
```

Or use the web UI's "Run bf2c.bf" button to compile using the Brainfuck interpreter.

## Brainfuck Language Reference

Brainfuck has only 8 commands:

| Command | Description |
|---------|-------------|
| `>` | Move pointer right |
| `<` | Move pointer left |
| `+` | Increment current cell |
| `-` | Decrement current cell |
| `.` | Output current cell as ASCII |
| `,` | Input character to current cell |
| `[` | Jump past matching `]` if cell is 0 |
| `]` | Jump back to matching `[` if cell is not 0 |

All other characters are ignored (useful for comments).

## Sample Programs

The `samples/` directory contains example programs:

- **hello.bf** - Classic "Hello World"
- **cat.bf** - Echo input to output
- **fibonacci.bf** - Generate Fibonacci sequence
- **sierpinski.bf** - Draw Sierpinski triangle fractal
- **add.bf** - Add two single-digit numbers

## Web UI Features

- **Run**: Execute Brainfuck code instantly
- **Compile to C**: Generate equivalent C code
- **Run bf2c.bf**: Use the Brainfuck compiler to compile your code
- **Speed Control**: Slow down execution for debugging
- **Memory View**: See the tape state in real-time
- **Statistics**: Track execution steps and time

## Project Structure

```
brainfuck-compiler-in-brainfuck/
├── bf2c.bf          # The Brainfuck-to-C compiler in Brainfuck
├── index.html       # Web UI with embedded interpreter
├── README.md        # This file
└── samples/         # Example Brainfuck programs
    ├── hello.bf
    ├── cat.bf
    ├── fibonacci.bf
    ├── sierpinski.bf
    └── add.bf
```

## Technical Details

### Memory Model
- 30,000 cells of 8-bit memory (wrapping at 255)
- Pointer wraps around at boundaries
- Execution limit of 100 million steps (configurable)

### Interpreter Optimizations
- Jump table pre-computed for `[` and `]` brackets
- Batch execution for instant speed mode
- Async execution with yield for responsive UI

## License

MIT License - Feel free to use, modify, and distribute.

## References

- [Brainfuck on Wikipedia](https://en.wikipedia.org/wiki/Brainfuck)
- [Brainfuck on Esolang](https://esolangs.org/wiki/Brainfuck)
