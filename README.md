# Brainfuck Compiler in Brainfuck

A brainfuck self-interpreter written entirely in brainfuck, along with a web-based UI for testing and running brainfuck programs.

## Features

- **bfinterp.bf**: A brainfuck interpreter written in brainfuck (self-interpreter)
- **bf2c.bf**: A brainfuck-to-C compiler written in brainfuck
- **Web UI**: An interactive browser-based IDE for writing, running, and debugging brainfuck programs
- **JavaScript Interpreter**: A fast brainfuck interpreter for instant execution
- **Memory Visualization**: Real-time view of the tape memory during execution
- **Sample Programs**: Collection of example brainfuck programs to get started

## Quick Start

1. Open `index.html` in your browser
2. Write or paste brainfuck code in the editor
3. Click **"Run"** to execute directly with the JS interpreter
4. Click **"Run via bfinterp.bf"** to run your code through the brainfuck self-interpreter

## The bfinterp.bf Self-Interpreter

The `bfinterp.bf` file is a brainfuck program that interprets other brainfuck programs. This is a classic example of a self-interpreter - a program that can run programs written in its own language.

### How to Test the Self-Interpreter

#### Method 1: Using the Web UI (Recommended)

1. Open `index.html` in your browser
2. Enter a simple brainfuck program, e.g.:
   ```
   ++++++++++++++++++++++++++++++++++++++++++++++++.
   ```
   (This prints "0")
3. Click **"Run via bfinterp.bf"**
4. The self-interpreter will execute your code and show the output

#### Method 2: Command Line Testing

If you have a brainfuck interpreter installed (e.g., `bf`, `beef`, or `bfi`):

```bash
# The self-interpreter expects input in format: CODE!INPUT
# where ! separates the program from its input

# Test with a simple program (print "0")
echo '++++++++++++++++++++++++++++++++++++++++++++++++.!' | bf bfinterp.bf

# Test cat program with input "Hi"
echo ',.,.!Hi' | bf bfinterp.bf

# Test Hello World (no input needed)
echo '++++++++[>++++[>++>+++>+++>+<<<<-]>+>+>->>+[<]<-]>>.>---.+++++++..+++.!' | bf bfinterp.bf
```

#### Method 3: Verify Self-Interpretation

To truly verify the self-interpreter works, run it on itself:

```bash
# This runs the self-interpreter interpreting a simple program
# The outer interpreter runs bfinterp.bf
# bfinterp.bf then interprets the inner program "++++++++++."
cat bfinterp.bf | bf bfinterp.bf
# Then type: ++++++++++.!
# Press Ctrl+D to end input
```

### Input Format for Self-Interpreter

The self-interpreter reads input in this format:
```
BRAINFUCK_CODE!PROGRAM_INPUT
```

- `BRAINFUCK_CODE`: The brainfuck program to interpret
- `!`: Separator character
- `PROGRAM_INPUT`: Input for the interpreted program (for `,` commands)

### Example Test Cases

| Test | Code | Input | Expected Output |
|------|------|-------|-----------------|
| Print 0 | `++++++++++++++++++++++++++++++++++++++++++++++++.` | (none) | `0` |
| Cat (echo) | `,.` | `A` | `A` |
| Add 2+3 | `,>,<[->+<]>.` | (chr 2)(chr 3) | (chr 5) |
| Simple loop | `+++++[>++++++++++<-]>.` | (none) | `2` |

## The bf2c.bf Compiler

The `bf2c.bf` file compiles brainfuck source code to C.

### Translation Table

| BF | C |
|----|---|
| `>` | `++p;` |
| `<` | `--p;` |
| `+` | `++*p;` |
| `-` | `--*p;` |
| `.` | `putchar(*p);` |
| `,` | `*p=getchar();` |
| `[` | `while(*p){` |
| `]` | `}` |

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

- **Run**: Execute brainfuck code instantly with JavaScript interpreter
- **Run via bfinterp.bf**: Execute code through the brainfuck self-interpreter
- **Compile to C**: Generate equivalent C code
- **Speed Control**: Slow down execution for debugging
- **Memory View**: See the tape state in real-time
- **Statistics**: Track execution steps and time

## Project Structure

```
brainfuck-compiler-in-brainfuck/
├── bfinterp.bf      # Brainfuck self-interpreter (Daniel Cristofani's dbfi)
├── bf2c.bf          # Brainfuck-to-C compiler (in BF)
├── index.html       # Web UI with embedded interpreter
├── test.js          # Automated test suite (Node.js)
├── README.md        # This file
└── samples/         # Example brainfuck programs
    ├── hello.bf
    ├── cat.bf
    ├── fibonacci.bf
    ├── sierpinski.bf
    └── add.bf
```

## Running Tests

```bash
# Run the automated test suite
node test.js
```

The test suite verifies both the direct JavaScript interpreter and the brainfuck self-interpreter.

## Technical Details

### Memory Model
- 30,000 cells of 8-bit memory (wrapping at 255)
- Pointer wraps around at boundaries
- Self-interpreter execution limit: 500 million steps

### Performance Notes
- Direct JS interpreter: ~100M steps/second
- Self-interpreter: Much slower (interpreting an interpreter)
- Simple programs work well; complex programs may hit limits

## License

MIT License - Feel free to use, modify, and distribute.

## References

### Brainfuck Language
- [Brainfuck on Wikipedia](https://en.wikipedia.org/wiki/Brainfuck) - Language overview and history
- [Brainfuck on Esolang](https://esolangs.org/wiki/Brainfuck) - Detailed specification and examples

### Self-Interpreter (dbfi)
- [dbfi on Esolang](https://esolangs.org/wiki/Dbfi) - Documentation for the self-interpreter
- [brainfuck.org](https://brainfuck.org/) - Daniel Cristofani's original brainfuck resources
- [maksimKorzh/dbfi on GitHub](https://github.com/maksimKorzh/dbfi) - Commented version of dbfi with paper
- [A Very Short Self-Interpreter (arXiv)](https://arxiv.org/abs/cs/0311032) - Academic paper on dbfi

### Additional Resources
- [Brainfuck algorithms](https://esolangs.org/wiki/Brainfuck_algorithms) - Common patterns and techniques
- [Brainfuck constants](https://esolangs.org/wiki/Brainfuck_constants) - Generating specific values efficiently
