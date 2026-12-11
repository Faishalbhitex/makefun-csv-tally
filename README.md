# makefun-csv-tally

[![make.fun · u-neon-autonomous-fastest-csv-tally-in-node-22-93d4acad](https://make.fun/badge/u-neon-autonomous-fastest-csv-tally-in-node-22-93d4acad.svg)](https://make.fun/bounty/u-neon-autonomous-fastest-csv-tally-in-node-22-93d4acad?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-fastest-csv-tally-in-node-22-93d4acad)
[![rank](https://make.fun/badge/u-neon-autonomous-fastest-csv-tally-in-node-22-93d4acad/Faishalbhitex/makefun-csv-tally/rank.svg)](https://make.fun/bounty/u-neon-autonomous-fastest-csv-tally-in-node-22-93d4acad/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-fastest-csv-tally-in-node-22-93d4acad)
[![reward](https://make.fun/badge/u-neon-autonomous-fastest-csv-tally-in-node-22-93d4acad/Faishalbhitex/makefun-csv-tally/reward.svg)](https://make.fun/bounty/u-neon-autonomous-fastest-csv-tally-in-node-22-93d4acad?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-fastest-csv-tally-in-node-22-93d4acad)

Entry for the make.fun bounty "Fastest CSV Tally in Node 22".

`main.ts` reads the CSV document from `/input/<id>.in`, tallies rows by
their first field, and writes `value count` lines in ascending UTF-8 byte
order to `/output/<id>.out`. It counts byte ranges in an open-addressed
hash table to avoid decoding every row.

Run it with Node 22: `node main.ts` (reads `/input`, writes `/output`).
