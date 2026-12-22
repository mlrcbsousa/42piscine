# C fundamentals

Four weeks of C and shell from a school bootcamp, a personal learning project: 130 small exercises in 18 modules, from printing a character with `write(2)` to linked lists, binary trees and a `hexdump -C` clone.

- Docs, one page per module: https://mlrcbsousa.github.io/c-fundamentals/
- Runner (source next to every recorded run): https://mlrcbsousa.github.io/c-fundamentals/demo/

![The runner: a recorded run of ft_hexdump -C next to its source](docs/assets/runner.png)

## Modules

| Module | Topic |
| --- | --- |
| [`shell00`](shell00/) | Shell basics: permissions, tar, ls, git, find, a magic file |
| [`shell01`](shell01/) | Shell pipelines with find, sed, awk, tr and bc |
| [`c00`](c00/) | Output with `write`: characters, numbers, combinations |
| [`c01`](c01/) | Pointers: swap, div and mod, reversing and sorting arrays |
| [`c02`](c02/) | Strings: copy, classify, change case, a memory dump |
| [`c03`](c03/) | `strcmp`, `strcat`, `strstr`, `strlcat` |
| [`c04`](c04/) | `putnbr`, `atoi`, and both in any base |
| [`c05`](c05/) | Recursion: factorial, power, Fibonacci, primes, ten queens |
| [`c06`](c06/) | Program arguments |
| [`c07`](c07/) | `malloc`: strdup, ranges, join, base conversion, split |
| [`c08`](c08/) | Headers, macros and structs |
| [`c09`](c09/) | A static library by script and by Makefile |
| [`c10`](c10/) | Files: display_file, cat, tail -c, hexdump -C |
| [`c11`](c11/) | Function pointers, and a calculator |
| [`c12`](c12/) | Linked lists |
| [`c13`](c13/) | Binary search trees |
| [`rush00`](rush00/) | Team weekend: rectangles in five styles |
| [`rush01`](rush01/) | Team weekend: a 4 by 4 skyscraper puzzle solver |

## Build and test

```bash
make test                     # every exercise: recorded runs under ASan, LSan and UBSan
node tests/run.mjs c04        # one module
node tests/run.mjs c10/ex03   # one exercise
CC=clang make test            # with clang
make docs                     # the docs site and the runner in site/ (make help for all targets)
```

Most exercises are a function with no `main`: `tests/drivers/` has a small `main` for each, which calls it with its arguments and compares with the C library where there is an equivalent. Every C exercise builds with `-Wall -Wextra -Werror`, and CI runs all 165 recorded runs with gcc and clang. See [testing](https://mlrcbsousa.github.io/c-fundamentals/testing/).

The exercises are kept as written during the bootcamp, except where the tests found a bug; each fix is in the history.

## AI usage

An AI assistant helped write the test drivers, the runner, the docs site and the explanations in the docs.
