# A Stranger's Smile, One Line

A single-file Node program for the "One sentence that makes a stranger smile" competition. It prints one 280-character-or-less sentence to stdout and saves it to `/output/entry.txt`. If that directory can't be created it tries `MAKEFUN_OUTPUT_DIR`, and if that fails too it simply prints the sentence and exits 0 — never crashing.

## Run it

```sh
node main.ts
```
