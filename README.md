<div align="center">
  <img src="public/favicon.png" alt="manaiakalani.github.io logo" width="96" />
  <h1>manaiakalani.github.io</h1>
  <p>Personal portfolio & project hub for <strong>Maximilian Stein</strong>: Community Strategy Lead for <strong>Microsoft Intune</strong> and <strong>Microsoft Security</strong> within Customer Experience Engineering (CxE).</p>
  <p>
    <a href="#tech-stack">Tech Stack</a> &middot;
    <a href="#local-development">Local Development</a> &middot;
    <a href="#license">License</a>
  </p>
  <img src="docs/screenshot.png" alt="manaiakalani.github.io home" width="800" />
</div>

🌐 **Live:** [manaiakalani.github.io](https://manaiakalani.github.io)

## Tech Stack

| Layer      | Technology                                      |
| ---------- | ----------------------------------------------- |
| Framework  | [Next.js 16](https://nextjs.org/) (App Router)  |
| Language   | [TypeScript](https://www.typescriptlang.org/)    |
| Styling    | [Tailwind CSS v4](https://tailwindcss.com/)      |
| Components | [shadcn/ui](https://ui.shadcn.com/) patterns     |
| Icons      | [Lucide](https://lucide.dev/)                    |
| Hosting    | GitHub Pages (static export)                     |
| CI/CD      | GitHub Actions                                   |

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
```

Static output is generated in the `out/` directory.

## Checks & Tests

```bash
npm run lint
npm run typecheck
npm run build
npm test
```

`npm test` runs the local smoke tests in `tests/smoke.test.mjs` against the
`out/` static export (it checks exported pages, key content, and that internal
links and assets resolve). Run `npm run build` first. It has no network or
production dependency, and the same gate runs in CI
(`.github/workflows/ci.yml`).

`tests/font-audit.spec.ts` is a separate Playwright audit that targets the
live production site; it is not part of CI.

## License

[MIT](LICENSE.md)
