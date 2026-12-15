# stryker-ts-check

A small TypeScript repository to check the stryker-ts tool only.

- Source is in `src/`, so only these 3 files are mutated.
- `src/stock.ts` is tested weakly on purpose, so there are surviving mutants and a weak function.
- Second scan: change a line in `src/`, push, and scan again to fill the change-based metrics.

#dummy
