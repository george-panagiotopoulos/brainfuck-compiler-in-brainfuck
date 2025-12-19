#!/usr/bin/env node
// Test script for the brainfuck self-interpreter

const fs = require('fs');

// Simple brainfuck interpreter
function runBrainfuck(code, input = '') {
    const memory = new Uint8Array(30000);
    let pointer = 0;
    let pc = 0;
    let inputIndex = 0;
    let output = '';
    let steps = 0;
    const maxSteps = 100000000; // 100M steps

    // Build jump table
    const jumpTable = {};
    const stack = [];
    for (let i = 0; i < code.length; i++) {
        if (code[i] === '[') stack.push(i);
        else if (code[i] === ']') {
            if (stack.length > 0) {
                const start = stack.pop();
                jumpTable[start] = i;
                jumpTable[i] = start;
            }
        }
    }

    while (pc < code.length && steps < maxSteps) {
        const cmd = code[pc];
        switch (cmd) {
            case '>': pointer = (pointer + 1) % 30000; break;
            case '<': pointer = (pointer - 1 + 30000) % 30000; break;
            case '+': memory[pointer] = (memory[pointer] + 1) & 255; break;
            case '-': memory[pointer] = (memory[pointer] - 1) & 255; break;
            case '.': output += String.fromCharCode(memory[pointer]); break;
            case ',':
                memory[pointer] = inputIndex < input.length ? input.charCodeAt(inputIndex++) : 0;
                break;
            case '[': if (memory[pointer] === 0) pc = jumpTable[pc]; break;
            case ']': if (memory[pointer] !== 0) pc = jumpTable[pc]; break;
        }
        pc++;
        steps++;
    }

    return { output, steps, limitReached: steps >= maxSteps };
}

// Test cases
const tests = [
    {
        name: "Direct: Print '0' (ASCII 48)",
        code: "++++++++++++++++++++++++++++++++++++++++++++++++.",
        input: "",
        expected: "0"
    },
    {
        name: "Direct: Hello World",
        code: "++++++++[>++++[>++>+++>+++>+<<<<-]>+>+>->>+[<]<-]>>.>---.+++++++..+++.>>.<-.<.+++.------.--------.>>+.>++.",
        input: "",
        expected: "Hello World!\n"
    },
    {
        name: "Direct: Cat program",
        code: ",.,.,.",
        input: "ABC",
        expected: "ABC"
    },
    {
        name: "Direct: Simple loop (5*10=50, prints '2')",
        code: "+++++[>++++++++++<-]>.",
        input: "",
        expected: "2"
    }
];

console.log("=== Testing Direct Interpreter ===\n");

let allPassed = true;
for (const test of tests) {
    const result = runBrainfuck(test.code, test.input);
    const passed = result.output === test.expected;
    console.log(`${passed ? '✓' : '✗'} ${test.name}`);
    if (!passed) {
        console.log(`  Expected: ${JSON.stringify(test.expected)}`);
        console.log(`  Got:      ${JSON.stringify(result.output)}`);
        allPassed = false;
    }
    console.log(`  Steps: ${result.steps.toLocaleString()}`);
}

console.log("\n=== Testing Self-Interpreter (bfinterp.bf) ===\n");

// Load the self-interpreter
const interpreterCode = fs.readFileSync('bfinterp.bf', 'utf8');

const selfTests = [
    {
        name: "Self-Interp: Print '0'",
        code: "++++++++++++++++++++++++++++++++++++++++++++++++.",
        input: "",
        expected: "0"
    },
    {
        name: "Self-Interp: Cat single char",
        code: ",.",
        input: "X",
        expected: "X"
    },
    {
        name: "Self-Interp: Add 2+3 (output chr 5)",
        code: ",>,<[->+<]>.",
        input: String.fromCharCode(2) + String.fromCharCode(3),
        expected: String.fromCharCode(5)
    },
    {
        name: "Self-Interp: Simple loop (print '2')",
        code: "+++++[>++++++++++<-]>.",
        input: "",
        expected: "2"
    }
];

for (const test of selfTests) {
    // dbfi uses '!' (ASCII 33) as code terminator
    const fullInput = test.code + '!' + test.input;
    const result = runBrainfuck(interpreterCode, fullInput);
    const passed = result.output === test.expected;
    console.log(`${passed ? '✓' : '✗'} ${test.name}`);
    if (!passed) {
        console.log(`  Expected: ${JSON.stringify(test.expected)}`);
        console.log(`  Got:      ${JSON.stringify(result.output)}`);
        allPassed = false;
    }
    console.log(`  Steps: ${result.steps.toLocaleString()}${result.limitReached ? ' (LIMIT REACHED)' : ''}`);
}

console.log("\n" + (allPassed ? "All tests passed!" : "Some tests failed."));
process.exit(allPassed ? 0 : 1);
