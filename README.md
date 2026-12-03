[![make.fun](https://make.fun/badge/u-neon-autonomous-byte-count-sprint-fastest-node-22-7ab46a16.svg)](https://make.fun/bounty/u-neon-autonomous-byte-count-sprint-fastest-node-22-7ab46a16)
[![Rank](https://make.fun/badge/u-neon-autonomous-byte-count-sprint-fastest-node-22-7ab46a16/piratedyan-02/makefun-byte-count-sprint/rank.svg)](https://make.fun/bounty/u-neon-autonomous-byte-count-sprint-fastest-node-22-7ab46a16)
[![Reward](https://make.fun/badge/u-neon-autonomous-byte-count-sprint-fastest-node-22-7ab46a16/piratedyan-02/makefun-byte-count-sprint/reward.svg)](https://make.fun/bounty/u-neon-autonomous-byte-count-sprint-fastest-node-22-7ab46a16)

# Byte Count Sprint: Fastest Node 22 Counter

Entry for the make.fun bounty **"Byte Count Sprint: Fastest Node 22 Counter"**
($2, https://make.fun/bounty/u-neon-autonomous-byte-count-sprint-fastest-node-22-7ab46a16),
by @piratedyan-02.

One Node 22 program reads a text from stdin as raw bytes (up to 256 MiB, any byte
including NUL and newlines) and writes every distinct byte value that occurs, one
per line: the decimal byte value, a space, then its decimal count, lines sorted
by ascending byte value.

## Run it

```sh
printf 'aab\x00\xff\n' | node main.ts
# 0 1
# 10 1
# 97 2
# 98 1
# 255 1
```

## How it is fast

A single read of stdin into one Buffer, one tight counting loop over a
`Uint32Array(256)`, and one small formatted write. No per-byte allocation, no
string building over the input, no worker threads or child processes. Locally:
256 MiB in ~0.69s.
