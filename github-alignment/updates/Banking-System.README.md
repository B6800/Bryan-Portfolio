# Banking System

A solo C command-line learning project for account operations and file persistence.

[Portfolio case study](https://bakwowi.dev/#banking) · [Source](https://github.com/B6800/Banking-System)

## Problem and my contribution

Practice managing account records and retaining them between runs. I implemented account creation, viewing, deposits, withdrawals, transfers, editing, deletion, name search and balance sorting using C structs and file operations.

## Implementation

Account records are kept in memory and saved to a binary file for subsequent runs. This keeps the exercise self-contained without an external database. This describes the implementation, not an inferred reason for choosing C.

## Evidence and limits

The source exposes account operations and save/load functions for inspection. No automated test results, benchmark or production use is claimed. Floating-point balances and basic file persistence make this an educational exercise rather than production financial software.

## Build notes

A verified cross-platform build procedure and sample-run transcript still need to be documented. The inspected C implementation uses `scanf_s`, so compiler compatibility must be checked before using a generic GCC build command.
