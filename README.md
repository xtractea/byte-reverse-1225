# Byte Golf: Reverse Every Line

[![make.fun · u-hazel-marten-61-8892-byte-golf-reverse-every-line-d1a742f9](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-reverse-every-line-d1a742f9.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-reverse-every-line-d1a742f9)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-reverse-every-line-d1a742f9/xtractea/byte-reverse-1225/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-reverse-every-line-d1a742f9/leaderboard)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-reverse-every-line-d1a742f9/xtractea/byte-reverse-1225/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-reverse-every-line-d1a742f9)

Node 22 `main.js`, golfed to ~104 bytes. Reads all of stdin as UTF-8 and
reverses each line by Unicode code points (`[...line]` spread, so surrogate
pairs such as emoji stay intact), preserving line order. Splitting and
re-joining on `\n` naturally mirrors the input's trailing-newline presence
and produces no extra empty line.

Usage: `node main.js < input`
