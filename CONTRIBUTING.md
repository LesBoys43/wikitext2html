# wikitext2html Contributing Policy and Guidelines

## Pillars

- Please check [Code of Conduct](./CODE_OF_CONDUCT.md) before start any contribution.

## Ways

### Issue

Found a bug? Please [file an issue](https://github.com/LesBoys43/wikitext2html/issues/new) for us!

### Coding & Documenting

We welcome code and documentation contributions. Please [fork](https://github.com/LesBoys43/wikitext2html/fork), make your changes (make sure they fit our policies), and [create a pull request](https://github.com/LesBoys43/wikitext2html/pulls/new).

## Policies

### Checklist before creating a PR

- Run lint and fix all problems (note: Many problems can be fixed automatically)
- Run full tests, and ensure no regressions are introduced
- Run a testing transform of classical usage of this syntax (if you implemented a new syntax)

### Commit message

Please always use following commit message format: `<component>: <short english description>`

### Mark the feature you implemented

Please edit `README.md` (and `README.zh.md`), move the feature you implemented from `Next` or `Future` into `Currently supported syntaxes`.

### Add tests for new syntax

Please add tests for the new syntax you implemented into the `tests` directory; it should be named `<syntax>.test.ts`. Also, add this test to `tests/all.ts`.

### AI-assisted changes

To avoid AI slops, if you use AI tools, mark commits that AI was involved in by adding the `[ai assisted]` prefix to the commit message; if a SOLO agent is involved, a human must read the code and confirm before creating a PR.

And, the following usage ways are waived from marking:

- Just searching API, syntax, etc.
- Formatting code, checking syntax, etc.
- Implement a small utility function

## Guidelines

### Make your first PR

For newcomers, follow the following steps to make your first PR:

- Read the source code, learn the architecture
- Find a simple open issue
- Solve the problem in the issue
- Do the before-PR checklist
- Submit PR
- Check reviewers' suggestions, improve your PR
- Congratulations! You did that!

### Choose priority of your transform

Basically, more specific, smaller-scale syntax gets higher priority (e.g., inline formats > links, and links > tables).

## References

### Recommended development toolchain

Node: 24 or newer
Package manager: PNPM is the best choice
Editor: VSCode is strongly recommended

### Useful commands

Lint: `pnpm lint`
Fix all auto-fixable problems: `pnpm lint:fix`
Run test: `pnpm test`
Do a testing transform: `pnpm transform "<your wikitext>"`

### Usual test module structure

- Basic functionality: The basic usage; if there are core variables (like title level), enumerate and test all variants (use programmatic generation; do not build them manually)
- Integrate with other features: Test integrating this syntax with other implemented syntaxes
- [Key sub-feature of the syntax, like template of link]: Specified test for the key sub-feature.
- Bad cases: The invalid cases
