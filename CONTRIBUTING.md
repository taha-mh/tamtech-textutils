# Contributing

Thank you for helping improve TAM TECH TextUtils.

## Before you begin

- Search existing issues before opening a new one.
- Keep each change focused on one problem or feature.
- Do not add tracking, advertising, secrets, or server dependencies.
- Preserve private, browser-based text processing.

## Local workflow

1. Fork and clone the repository.
2. Create a branch such as `fix/word-count` or `feat/whitespace-cleaner`.
3. Test the change with empty, multiline, Unicode, and large text inputs.
4. Check current desktop and mobile browsers.
5. Run `npm test`.
6. Open a focused pull request.

## Adding a tool

A proposed tool should solve a clear writing or text-processing problem, work locally in the browser, use accessible controls, match both themes, and avoid unnecessary dependencies. Add accepted tools to the home page and `sitemap.xml`.

## Commit messages

```text
feat: add whitespace cleaner
fix: count Unicode words correctly
docs: explain sorting behavior
```

Do not open public issues for vulnerabilities. Follow [SECURITY.md](SECURITY.md).

