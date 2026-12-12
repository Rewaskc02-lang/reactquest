# React Quest

## Course and exam plan

1. Use all seven pages in [Vikas sir’s FrontEnd Engineering syllabus](https://groovy-harbor-371.notion.site/FrontEnd-Engineering-3acaad0730f180e0ba23df0565d9966c) to define the question bank and field notes. Link individual lessons from inside the game.
2. Draw a balanced 20-question set across course topics for each mock exam. In practice, give immediate explanations and keep missed questions available for review. In mock mode, show explanations at the debrief.
3. Ask students to write short functions and React snippets in the Code Lab. Use runnable checks for JavaScript functions and sandboxed React previews with a rubric for JSX work.
4. Adapt the supplied Hostel Room Booking prompt into an editable React Router starter project. Give students fixtures, a browser preview, acceptance checks, and a reference implementation after practice or the mock debrief.
5. Save XP, practice history, code drafts and in-progress mocks locally. Use the instructor and student avatars to guide the player through the three rounds.
6. Verify the production build, three-round flow, grading, project behavior and responsive layouts.

## Design references

- [ThreeUI](https://threeui.com/browse) for spatial and interactive presentation.
- [Microsoft Web Dev for Beginners](https://github.com/microsoft/Web-Dev-For-Beginners) for the progression from recall to exercises.
- [Sandpack](https://github.com/codesandbox/sandpack) for the editor-and-preview interaction model.
- [React documentation](https://react.dev/learn), [React versions](https://react.dev/versions), [React Router](https://reactrouter.com/start/declarative/routing), and [Redux Toolkit](https://redux-toolkit.js.org/tutorials/quick-start) for API reference.

The exam screenshot defines the project requirements. The portrait screenshots are character references. The game uses two coding exercises per mock and leaves duration open because the course materials supplied no marks scheme or time limit.

## Run locally

Run `npm install` and then `npm run dev` from this directory. Open the local URL Vite prints. For a production bundle, run `npm run build`.

The Code Lab grades JavaScript with runnable checks. JSX exercises and the hostel project use a live preview and a self-checked rubric. The project uses MemoryRouter so its routes stay inside the preview. The study-map cameo reuses Rewas’s curly-haired portfolio avatar. The hero uses the close-shaven instructor in the last reference photo and shows him waving on his own.

## Redesign

The warm paper and vermilion arcade layout makes the three practice rounds, player profile and daily review available from the arcade. The review schedule starts at one day, then grows to three, seven, fourteen and thirty days after successful later retrievals. Spaced review and the progress view use answer history from this version, along with legacy missed items.

- [Flexbox Froggy](https://github.com/thomaspark/flexboxfroggy) informed the small coding tasks and immediate feedback.
- [Source Academy](https://github.com/source-academy/frontend) informed the division between practice, in-browser code and themed assessments.
- [Equinox](https://www.littleworkshop.fr/projects/equinox/) and [Bruno Simon’s portfolio](https://bruno-simon.com/) informed the visual treatment of the academy as a playable space.
- [Dunlosky et al.](https://journals.sagepub.com/stoken/rbtfl/Z10jaVH/60XQM/full) informed retrieval practice across sessions. The selected intervals are game settings.
