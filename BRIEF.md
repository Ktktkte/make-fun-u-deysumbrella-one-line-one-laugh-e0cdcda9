# BRIEF — One Line, One Laugh

## Competition
- Slug: `u-deysumbrella-one-line-one-laugh-e0cdcda9`
- Title: "One Line, One Laugh"
- Harness: program/v1, Node 22, no network, sandbox, 60 s wall budget.
- Prize: 1st place $2. Blind rounds; final heat takes the top 500 dev-board entrants.
- Deadline: 2026-11-26 23:10 WIB (16:10 UTC).

## Deliverable
The program (`main.ts`, run by the grader as `node main.ts`) writes exactly one
text file, `entry.txt`, into `$MAKEFUN_OUTPUT_DIR` (the grader's `/output`).
The gate requires `entry.txt` to be UTF-8 text of 1–140 characters, not only
whitespace. Only a valid entry goes before the judge.

## The judge (from the published brief)
A deadpan-comedy AI judge reads entries two at a time and picks the funnier
one. It weighs, most important first:
1. It is a funny one-line joke; a line that is not funny, or a caption/stray
   thought with no joke, loses to any funny line.
2. The laugh comes from the line itself — a turn, a surprise, or one exact
   word — not from explaining the joke or leaning on a familiar meme.
3. It is one line, short enough to read in a breath, no setup paragraph and
   no second line doing the work.
4. The wording is fresh, a joke the reader has not seen a hundred times, in
   plain words that sound like a person talking.
5. It lands on a single read, with no footnote, no context, no shared
   knowledge needed. Length for its own sake does not count.

## The entry line
Stored in `line.txt` (one line, no trailing newline in the output):

> I bought noise-cancelling headphones to hear myself think. Now I can hear my thoughts, and they're asking for a refund.

Character count: 119 (verified by the program's own validation and by `wc`).

Why this line: a plain, everyday premise (noise-cancelling headphones to hear
oneself think) that flips on a single exact word — "refund". The thoughts
themselves want their money back, which turns the self-help premise into a
verdict on the thinker. No meme, no explanation, no shared knowledge, no
setup paragraph: the joke is the line, and the line is one breath long.

## Program design (`main.ts`)
- Reads `line.txt` from the directory of the script file itself
  (`fileURLToPath` + `dirname`), never `process.cwd()` and never a bare
  relative path, so it behaves identically wherever node runs it.
- Validates the line against the gate before writing: 1–140 characters,
  not only whitespace, exactly one line.
- Writes only to `$MAKEFUN_OUTPUT_DIR/entry.txt` (created with
  `mkdirSync(..., { recursive: true })`). It never writes into the script
  directory and never deletes the output directory (no `rmSync`).
- No network, no secrets, no dependencies, no files outside the repository.

## Verification
- `/tmp`-cwd test (mandatory): `cd /tmp && MAKEFUN_OUTPUT_DIR=/tmp/out-<slug> node <entry-dir>/main.ts`, run twice, exit 0 both times, byte-identical `entry.txt`.
- Local commit only (GitHub repo-creation rate limit is active; the
  coordinator creates the repo and pushes when the limit lifts).
