<h1 align="center">Problem Solving Workspace</h1>

<div align="center">
  <img src="./preview.jpg" height="400" width="800" alt="Problem Solving Workspace Cover"/>
</div>

Use this repository to track competitive programming and interview practice.

## Structure

- `leetcode/` for LeetCode problems by difficulty and topic
- `codeforces/` for Codeforces rounds and problems
- `hackerrank/` for HackerRank practice
- `resources/` for cheatsheets, templates, and study notes

## Suggested workflow

1. Create a folder for each new problem.
2. Keep the solution file, notes, and complexity notes together.
3. Add short topic-based summaries under `leetcode/topics/`.

## File Format

Use the same metadata block at the top of each solution file.

- LeetCode / HackerRank JS solutions: `/** ... */` header plus the solution function
- Python solutions: triple-quoted header plus the solution function
- C++ solutions: block comment header above `main()`
- `notes.md`: start with the problem title, then `Approach`, `Key Insight`, `Failed Attempts`, and `Time/Space`
