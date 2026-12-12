# ReactQuest

ReactQuest is a WEB 301 revision arcade based on Vikas sir’s React syllabus. Students can practice a topic or take the three rounds of a mock exam in order.

## Play

```sh
npm ci
npm run dev
```

Open the local address Vite prints.

| Round | What you do | Feedback |
| --- | --- | --- |
| MCQ Sprint | Answer 20 questions sampled across seven topics from a bank of 70 | Explanations after each answer in practice or at the mock debrief |
| Code Lab | Edit and run one of six JavaScript and JSX snippets | Automated JavaScript checks, interactive JSX previews, and reference solutions |
| Boss Build | Implement the missing features of a hostel booking app | Multi-file React preview and a rubric for booking, cancellation, filtering, and routes |

Daily review gives you five questions and prioritizes items that are due. The review interval grows when you answer correctly on later dates. The player profile tracks XP, streak, topic coverage, and completed mocks. Progress and drafts live in the current browser.

## Implementation

- React and Vite render the arcade, study map, progress view, and exam state.
- The JavaScript checker runs in a worker with a timeout. JSX compiles on demand and renders with React Router inside a sandboxed frame.
- The project and JSX exercises use a self-check rubric. A mock contains two snippets and runs without a time limit.
- Assets are served locally. The hero features Vikas sir on his own. Each page load places Rewas’s curly-haired avatar in one randomly selected tab: Arcade, Syllabus, or Progress.

## Build and verify

```sh
npm test
npm run build
npm run preview
```

The static build is in `dist/`. A static host can use `npm run build` as the build command and `dist` as its publish directory. See the [project plan](PLAN.md) for sources and design decisions.

## Portfolio description

> Built ReactQuest, a React exam simulator with 70 syllabus-aligned questions, spaced review, runnable JavaScript and JSX challenges, and a multi-file React Router project. Implemented a timed code-check worker, sandboxed previews, and persistent local progress.
