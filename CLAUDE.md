# Code style (Svelte 5 runes + TypeScript, applies to all files)

## Svelte
- Keep `$effect` to a minimum. Prefer `$derived`; use `$effect` only when no alternative exists.
- Keep JS and logic in the template to a minimum. Move it to `<script>`.
- In the template, prefer `$derived` values over function calls for checks.
- `$derived` must be one line. If too long, write a function and call it: `$derived(compute())`.

## Control flow
- Never put `await` in an `if` condition. Assign first: `const ok = await check();` then `if (ok)`.
- Never nest a ternary inside another ternary. Use `if`/`else` or a function.
- Brace-less `if` (e.g. `if (x) return;`) only when short and simple. Otherwise use braces.
- Always put a blank line after an early-return guard.

## Loops
- Do not use brace-less loops. Always use braces.
- Never chain `.filter().map()`. Write one normal `for` loop so the data is traversed once.

## Line length
- Max 120 characters per line of JS/TS. Split long lines into smaller steps (intermediate variables or helper functions), not just by wrapping.

## Script order
Order the contents of `<script>` as follows:
1. Imports
2. Types
3. Props
4. Constants (non-runes)
5. `$state()`
6. `$derived()`
7. `onMount()`
8. Functions

### Version Control
Do not commit