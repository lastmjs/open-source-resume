# Jordan Last: open source resume

I'm Jordan Last, a software engineer in Greeneville, Tennessee. I've been building open source software on GitHub since 2014: compilers and language runtimes, WebAssembly, developer tools and databases. I care a lot about security, and the work I care about most is open source compiler and language projects like the ones below. Today I direct AI agents to do most of the implementation, and I put my effort into specification, verification and judgment. I'm the founder of [Millillion](https://millillion.org), where I build open source projects that were out of reach before AI.

**Contact:** [lastmjs@millillion.org](mailto:lastmjs@millillion.org) · [millillion.org](https://millillion.org) · [github.com/lastmjs](https://github.com/lastmjs) · [x.com/lastmjs](https://x.com/lastmjs)

PDF version: [open-source-resume.pdf](open-source-resume.pdf)

## Send your AI agent to my GitHub

The fastest way to evaluate my work is to point your AI agent at it. Much of my work is in organizations, not under my username, so give it all of these:

- [github.com/lastmjs](https://github.com/lastmjs): my profile and personal projects, including Zwitterion, functional-element and Reduxular
- [github.com/Millillion](https://github.com/Millillion): Lasm, ProofScript, WasMetal and AyeYaiYai
- [github.com/demergent-labs](https://github.com/demergent-labs): Azle and Kybra
- [github.com/sudograph](https://github.com/sudograph): Sudograph
- [github.com/scramjs](https://github.com/scramjs): Scram.js and Express Web Components
- [github.com/Prendus](https://github.com/Prendus): AssessML, secure-eval and GraphSM

You can paste this prompt:

> Evaluate Jordan Last (GitHub: lastmjs) as an engineer. Read his profile at https://github.com/lastmjs and his work in the organizations https://github.com/Millillion, https://github.com/demergent-labs, https://github.com/sudograph, https://github.com/scramjs and https://github.com/Prendus. For each major project, read the README, the commit history, the tests and the CI. Tell me what each project does, how hard it is, how well it is engineered and tested, when Jordan built it compared with similar tools, and what his role was.

## Lasm, and why Vercel should own it

**[Millillion/lasm](https://github.com/Millillion/lasm)** · Lean for JavaScript and WebAssembly runtimes · ★ 111 · Creator and lead

Lasm compiles [Lean 4](https://lean-lang.org) to WebAssembly. Lean is both a programming language and a proof assistant: you write a program, then prove mathematical facts about it, and the compiler checks the proofs. Lasm makes those proved programs run where web developers deploy. **Vercel Functions and Vercel Edge are already build targets** (`--target vercel`, `--target vercel-edge`), tested in CI with `vercel build` and Vercel's `edge-runtime`. Node.js, Bun, Deno, Cloudflare Workers, Netlify, AWS Lambda, Fastly, WASI and the browser are supported too.

The flagship example is Conduit, the RealWorld app (a Medium clone) written entirely in Lean: the REST API, the server-rendered browser frontend and the proofs. It has **52 proved propositions (307 theorems)** about the code that actually runs: only authors can change their articles, slugs never collide, pagination never skips or repeats, and client and server validation agree. It passes RealWorld's official API and end-to-end test suites on every supported platform.

**Why this matters to Vercel.** AI agents now write a large share of web code, and products like v0 make that faster every month. Writing code is no longer the hard part; knowing it is correct is. Tests check the inputs someone thought of. A proof covers every input, and a machine checks it. Lasm turns that guarantee into something you can deploy on the platforms web developers already use.

If Vercel owns this, Vercel becomes the company where the web gets formally verified:

- **Verified deploys.** Proofs checked at build time, so a property like "only the author can edit this" is guaranteed before a deployment goes live.
- **Agents that prove their work.** v0 and other agents generate the code and the proofs together. The proof checker is a deterministic judge of AI output, which is what agent-written software needs most.
- **A first-class place in the stack.** Lean already runs on Vercel Functions and Vercel Edge. With Vercel behind it, verified apps get first-class templates, framework integrations and deploy support.
- **An early lead.** Formal verification of everyday web apps is just becoming practical. The company that builds the tools first sets the standard.

**Where it stands today (December 1, 2026):** `@lasm/cli` 0.11.0 on npm, 30 GitHub releases, about 3,200 commits since the repository was created on September 23, 2026, and 19,535 npm downloads of `@lasm/cli` in the past year. MIT licensed. Every supported platform is tested in CI using its own local tooling.

## ProofScript: the same idea for TypeScript

**[Millillion/proofscript](https://github.com/Millillion/proofscript)** · A variant of TypeScript with dependent types and formal verification · ★ 1 · Creator and lead

ProofScript lets TypeScript developers prove properties of their programs in TypeScript syntax. It translates TypeScript to Lean, Lean finds the proofs, and ProofScript's own kernel checks every one. Its kernel passes the Lean Kernel Arena (235 passed, 0 failed, 3 declined) and is differentially fuzzed against Lean's. It works end to end and is heading toward a 0.1.0 MVP; it is not on npm yet.

Lasm brings proofs to the platforms. ProofScript brings them to the language most Vercel customers already write. Together they are a path to a verified Next.js.

## Other major projects

### WasMetal

**[Millillion/wasmetal](https://github.com/Millillion/wasmetal)** · A bare metal physical implementation of WebAssembly. That's right, a WebAssembly CPU. · ★ 376 · Creator

I started WasMetal in 2018 and revived it in 2026. It implements WebAssembly Core 3.0 instructions in a clocked SystemVerilog stack machine. In simulation, 255 of the 259 pinned official WebAssembly test suites pass as complete sessions on the programmable system. A port to a Genesys 2 FPGA board is prepared but has not run on hardware yet.

### Azle

**[demergent-labs/azle](https://github.com/demergent-labs/azle)** · A WebAssembly runtime for TypeScript and JavaScript on ICP · ★ 228 · Creator and lead developer

Azle runs TypeScript and JavaScript inside WebAssembly smart contracts (canisters) on the Internet Computer. It is the largest project I have led: about 9,700 commits, 4,920 of them mine, and 258,817 npm downloads in the past year.

### Kybra

**[demergent-labs/kybra](https://github.com/demergent-labs/kybra)** · Python CDK for the Internet Computer · ★ 90 · Creator and lead developer

Kybra does for Python what Azle does for TypeScript: Python canisters compiled to WebAssembly, running on a Rust-based Python interpreter. About 1,200 commits, 650 of them mine.

### Sudograph

**[sudograph/sudograph](https://github.com/sudograph/sudograph)** · GraphQL database for the Internet Computer · ★ 220 · Creator and sole developer

Define a GraphQL schema and Sudograph generates a full relational database with queries and mutations, deployed in a single canister. I wrote all 316 commits.

### Zwitterion

**[lastmjs/zwitterion](https://github.com/lastmjs/zwitterion)** · A web dev server that lets you import anything* · ★ 597 · Creator

A development server that lets the browser import TypeScript, JSX, TSX, AssemblyScript, Rust, C, C++ and WebAssembly directly, without a bundler. I started it in September 2016, after an earlier attempt, [es-no-build](https://github.com/lastmjs/es-no-build) (June 2016). That was years before Snowpack (2019) and Vite (2020) made unbundled development the norm. My most-starred project.

### AyeYaiYai

**[Millillion/ayeyaiyai](https://github.com/Millillion/ayeyaiyai)** · AI-first JavaScript -> Wasm compiler · ★ 1 · Creator

A Rust compiler that translates a growing subset of JavaScript directly into WebAssembly (a WASI Preview 2 component), parsing with SWC and emitting the final bytes itself. About 650 commits since March 2026. It is early and covers only part of JavaScript.

## JavaScript and TypeScript open source since 2016

Before the Internet Computer and before AI, I spent years in JavaScript and TypeScript open source, mostly on web components, state management, tooling and testing. Several of these ideas arrived early.

| When | Project | What it did | Stars |
| --- | --- | --- | --- |
| Mar 2016 | [redux-store-element](https://github.com/lastmjs/redux-store-element) | A custom element that exposes Redux declaratively, so any framework or plain HTML can use one store | 83 |
| Apr 2016 | [Scram.js](https://github.com/scramjs/scram-engine) and [Express Web Components](https://github.com/scramjs/express-web-components) | Web components outside the browser: whole Express servers written declaratively as HTML elements, running on Electron | 84 and 82 |
| Jun 2016 | [es-no-build](https://github.com/lastmjs/es-no-build) | TypeScript and ES2015 in the browser with no build step; replaced by Zwitterion | 7 |
| May 2017 | [data-bound](https://github.com/lastmjs/data-bound) | Standalone data binding for web components. I started it a month before the lit-html repository was created, then deprecated it in favor of lit-html, which turned out to be what I wanted | 4 |
| May 2017 | [Guesswork](https://github.com/lastmjs/guesswork) | Property-based testing for JavaScript, TypeScript, JSX and TSX in real browsers | 3 |
| Jun 2017 | [AssessML](https://github.com/Prendus/assessml) | A small declarative language for educational assessments, with a parser and compilers to HTML and back | 6 |
| Aug 2017 | [secure-eval](https://github.com/Prendus/secure-eval) | Running untrusted JavaScript in a sandboxed iframe in the browser | 26 |
| Jan 2018 | [GraphSM](https://github.com/Prendus/graphsm) | All-in-one client state management with GraphQL | 2 |
| Nov 2018 | [functional-element](https://github.com/lastmjs/functional-element) | Custom elements written as plain functions, with the lifecycle passed in as parameters | 28 |
| Aug 2019 | [Sustainus](https://github.com/lastmjs/sustainus) | One recurring donation, split automatically among all of your npm dependencies | 13 |
| Aug 2019 | [enable-cryptocurrency-in-funding-yml](https://github.com/lastmjs/enable-cryptocurrency-in-funding-yml) | A community request to GitHub to allow cryptocurrency in FUNDING.yml | 229 |
| Feb 2020 | [Reduxular](https://github.com/lastmjs/reduxular) | Typed Redux stores whose state reads and writes like plain object properties, with a base class for custom elements | 3 |

## Security

Security is the part of engineering I enjoy most, and it runs through this work: [secure-eval](https://github.com/Prendus/secure-eval) (sandboxing untrusted code), a [quarterly web application security audit](https://github.com/lastmjs/security-audit) checklist, [cuzz](https://github.com/demergent-labs/cuzz) (automatic fuzz testing for Internet Computer canisters), and now Lasm and ProofScript, where proofs replace hope.

## Summary of major projects

| Project | What it is | Stars | My role |
| --- | --- | --- | --- |
| [Lasm](https://github.com/Millillion/lasm) | Lean for JavaScript and WebAssembly runtimes | 111 | Creator and lead |
| [ProofScript](https://github.com/Millillion/proofscript) | A variant of TypeScript with dependent types and formal verification | 1 | Creator and lead |
| [WasMetal](https://github.com/Millillion/wasmetal) | A WebAssembly CPU | 376 | Creator |
| [Azle](https://github.com/demergent-labs/azle) | A WebAssembly runtime for TypeScript and JavaScript on ICP | 228 | Creator and lead developer |
| [Kybra](https://github.com/demergent-labs/kybra) | Python CDK for the Internet Computer | 90 | Creator and lead developer |
| [Sudograph](https://github.com/sudograph/sudograph) | GraphQL database for the Internet Computer | 220 | Creator and sole developer |
| [Zwitterion](https://github.com/lastmjs/zwitterion) | A web dev server that lets you import anything* | 597 | Creator |
| [AyeYaiYai](https://github.com/Millillion/ayeyaiyai) | AI-first JavaScript -> Wasm compiler | 1 | Creator |

Stars, commits and downloads were read from GitHub and npm on December 1, 2026.

## License

[CC0 1.0](LICENSE). Copy anything here.
