const notion = 'https://groovy-harbor-371.notion.site/p/';
export const topics = [
  ['foundations', 'React foundations', 'JSX, props, composition, rendering and Vite', 'React-Summary-interview-questions-3e1aad0730f180a2bcafd724e8fbff3a'],
  ['state', 'State & forms', 'Events, snapshots, arrays and controlled inputs', 'UseState-and-UseEffect-hooks-examples-3f2aad0730f180df89ead7ddf56ea9c1'],
  ['effects', 'Effects & cleanup', 'Dependencies, fetch, race conditions and debouncing', 'Debouncing-Cleanup-in-Reactjs-3f2aad0730f180119000dc0f380b3650'],
  ['router', 'React Router', 'Navigation, route params, nested layouts and query strings', 'React-Router-3f8aad0730f180ee9952cd9af678bba0'],
  ['advanced', 'Advanced hooks', 'Context, reducers, refs, portals and memoization', 'React-Advance-Concepts-407aad0730f180068b1de91343cbf7ad'],
  ['modern', 'Modern React', 'Actions, Suspense, server rendering and the Compiler', 'React-19-19-3-Detailed-Notes-408aad0730f1805d82fbe1d5ccfea8eb'],
  ['redux', 'Redux Toolkit', 'Modules, slices, selectors, dispatch and async thunks', 'Redux-for-Beginners-A-Friendly-Guide-with-Redux-Toolkit-41daad0730f180fd85f3f03b17bc453e'],
].map(([id, title, description, link]) => ({ id, title, description, url: notion + link }));

// Correct option is listed first for authoring. The game shuffles options per run.
const bank = {
  foundations: [
    ['Which JSX attribute applies a CSS class?', 'className', 'class', 'css', 'styleName', 'JSX uses className for a CSS class and htmlFor to associate a label with an input.'],
    ['Why capitalize RoomCard in JSX?', 'React treats it as a component reference', 'It automatically adds a CSS class', 'It becomes a custom DOM element', 'It makes the component pure', 'Lowercase JSX names resolve to host elements. Uppercase names resolve to JavaScript component references.'],
    ['Which prop lets a Card wrap elements passed between its tags?', 'children', 'innerHTML', 'key', 'content', 'The nested JSX is passed as children. This makes composition possible without inheritance.'],
    ['What is the main point of a React Fragment?', 'Group children without adding a DOM wrapper', 'Create a shadow root', 'Skip reconciliation', 'Pass props to every child', 'A Fragment groups siblings. Use explicit <Fragment key={id}> when the group needs a list key.'],
    ['A filtered list can reorder. Which key stays stable?', 'A persistent item ID', 'The current array index', 'Math.random()', 'The array length', 'React matches sibling elements by key. Position keys can attach component state to the wrong item after a reorder.'],
    ['What happens when React commits an update?', 'It applies necessary changes to the host UI', 'It replaces the entire document', 'It updates props in place', 'It always runs before render', 'Render calculates what the UI should look like. Commit applies host changes. A render can finish with no DOM changes.'],
    ['What can a child do to request a parent state update?', 'Call a callback passed in props', 'Assign directly to its props', 'Modify the parent DOM', 'Change the key prop', 'Props are read-only inputs. The owner updates the state when its callback runs.'],
    ['What is Vite used for in the class setup?', 'Serving and building the frontend project', 'Managing Redux state', 'Handling routes inside React', 'Replacing the browser DOM', 'Vite runs the development server and produces the build. React renders the UI.'],
    ['What can {rooms.length && <RoomList />} render when the array is empty?', '0', 'undefined', 'An empty RoomList', 'A JSX compile error', 'JavaScript returns the first falsy operand. Use rooms.length > 0 to produce a boolean guard.'],
    ['How can you give a prop a fallback when it is omitted?', 'Use a default value while destructuring the prop', 'Modify the props object during render', 'Give the JSX tag a lowercase name', 'Set the prop on document.body', 'A default parameter such as function RoomCard({ type = "AC" }) applies when the prop is undefined.'],
  ],
  state: [
    ['Each click must add twice to the same counter. Which is reliable?', 'Call setCount(c => c + 1) twice', 'Call setCount(count + 1) twice', 'Assign count += 2', 'Read count immediately after setCount', 'An updater receives pending state. The two functional updates compose. The handler still sees the current render’s snapshot.'],
    ['How do you add a room to array state?', 'setRooms(prev => [...prev, newRoom])', 'rooms.push(newRoom)', 'setRooms(rooms.push(newRoom))', 'rooms[rooms.length] = newRoom', 'Array spread creates a new array while leaving previous state intact. push mutates and returns the array length.'],
    ['What makes a text input controlled?', 'Its value comes from state and onChange updates that state', 'It has an id attribute', 'It uses defaultValue alone', 'It is read using a ref only', 'The React state value is the source of truth. Use checked and e.target.checked for controlled checkboxes.'],
    ['What does event.preventDefault() do on a login form submit?', 'Prevents the browser’s default form submission behavior', 'Stops bubbling to all ancestors', 'Clears each input', 'Prevents the handler from running', 'preventDefault cancels the browser action. stopPropagation controls event propagation.'],
    ['Where should a selected room ID shared by sibling views usually live?', 'In their closest common owner', 'In a separate copy in every sibling', 'In the child’s DOM', 'In the id HTML attribute', 'Lift shared state up. Pass values and callbacks to children so they stay synchronized.'],
    ['How should you derive a filtered, sorted room list?', 'Filter and sort a new array, then map to JSX', 'Sort the state array in place', 'Store the JSX in localStorage', 'Call setState during each map iteration', 'filter returns a new array. You can sort that result without mutating state. Use map to render it.'],
    ['Which handler runs only when clicked?', 'onClick={() => book(room.id)}', 'onClick={book(room.id)}', 'onClick={room.id}', 'onClick={book = room.id}', 'Pass a function. Calling book in the JSX expression performs the action during rendering.'],
    ['How do you read a select input’s current option in onChange?', 'event.target.value', 'event.key', 'event.type', 'event.target.checked', 'The event target is the input element. For a select, read value. For a checkbox, read checked.'],
    ['How can you calculate expensive initial state only on initialization?', 'useState(() => computeInitial())', 'useState(computeInitial())', 'Call useState inside a condition', 'Call useEffect during the render', 'Pass an initializer function. React may call it twice in development Strict Mode to detect impurities.'],
    ['What initializes a DOM-managed text input without controlling future edits?', 'defaultValue', 'value with a constant string', 'defaultChecked', 'useReducer', 'defaultValue sets the initial value of an uncontrolled text input. Its subsequent value can be read with a ref or FormData.'],
  ],
  effects: [
    ['What should useEffect primarily synchronize with?', 'An external system such as a timer or network connection', 'Any filtered list', 'Every JSX expression', 'The component’s return value', 'Render can calculate derived values. Effects synchronize React with systems outside its render logic.'],
    ['On a dependency change, when does the previous cleanup run?', 'Before the next setup runs', 'After the next setup completes', 'Only after a page refresh', 'Only when no dependencies are declared', 'React cleans up the old setup before starting the new one, and cleans up again when the component unmounts.'],
    ['A search timer restarts on every keystroke. What creates the debounce?', 'Clear the prior timer in effect cleanup', 'Add more timers on each input', 'Call the fetch during render', 'Set the effect dependency list to []', 'A keystroke cancels the old timer. Only the latest timer fires after the specified pause.'],
    ['Which pattern prevents a stale fetch result replacing a newer result?', 'Abort the old request or ignore stale results in cleanup', 'Always use []', 'Wrap fetch in useMemo', 'Remove the loading state', 'Handle cleanup when the query changes. Resolve loading and errors for the current request as well.'],
    ['What does useEffect(callback) without a dependency array do?', 'Runs setup after each committed render', 'Runs only before the first render', 'Runs only during unmount', 'Runs only when callback returns true', 'Omitted dependencies rerun setup after every commit. An empty array has no reactive dependencies.'],
    ['Why might an effect run setup, cleanup, then setup on initial mount in development?', 'Strict Mode probes whether cleanup mirrors setup', 'React always fetches twice in production', 'useEffect returns new JSX', 'Props must have changed', 'The development cycle exposes effects that leak timers, subscriptions, or connections.'],
    ['Where should a normal submit triggered by a button usually run?', 'Inside the submit event handler', 'Inside an effect that watches an arbitrary flag', 'During render', 'Inside a memo initializer', 'If work happens because of an interaction, use the event handler. An effect is appropriate for synchronization driven by rendering.'],
    ['Why should the effect callback itself not be async?', 'An async function returns a Promise instead of a cleanup function', 'await is banned in any effect code', 'React cannot call async functions at all', 'The dependencies become Promises', 'Define or call an async function inside the effect and return cleanup from the outer callback.'],
    ['A request effect reads the room ID from props. What belongs in its dependencies?', 'The room ID and any other reactive values the effect reads', 'Only the empty array', 'The JSX returned by the component', 'Only the effect cleanup function', 'React compares dependencies between renders. The effect can start a new request when the room ID changes.'],
  ],
  router: [
    ['What does useParams() return for /rooms/204 with /rooms/:id?', '{ id: "204" }', '{ id: 204 }', '["rooms", 204]', '{ room: 204 }', 'Path params are named from the route definition and come from the URL as strings.'],
    ['What renders a nested route inside a parent layout?', '<Outlet />', '<Link />', '<Fragment />', '<Navigate />', 'Outlet is the slot where the matching nested route renders. An index route can be the default child.'],
    ['Which component is intended for active-link styling?', 'NavLink', 'Outlet', 'Routes', 'Navigate', 'NavLink provides active-state information. Link supports client-side navigation without an active-state callback.'],
    ['How can you read ?type=AC from the location?', 'useSearchParams()[0].get("type")', 'useParams().type', 'useNavigate().type', 'document.route.type', 'Search params belong to the query string. Dynamic route params are matched path segments.'],
    ['What fits a redirect after a successful submit inside an event handler?', 'Call navigate("/my-booking") from useNavigate()', 'Return <Route> from the handler', 'Call useParams("/my-booking")', 'Add an Outlet to the handler', 'useNavigate returns a callable navigation function. A rendered Navigate component can handle a declarative redirect.'],
    ['Which route handles unmatched paths?', '<Route path="*" element={<NotFound />} />', '<Route path=":id" element={<NotFound />} />', '<Route index element={<NotFound />} />', '<Route path="404" element={<NotFound />} />', 'The splat route catches otherwise unmatched paths. An index route matches its parent’s exact path.'],
    ['Why does a deployed SPA need a fallback for direct /rooms/204 requests?', 'The host must serve the app entry so the client router can match the URL', 'useParams needs a separate HTML file for each room', 'React must pre-render every page before dev mode', 'Links cannot use browser history', 'Client navigation starts inside the app. Direct visits first ask the server for a document at that path.'],
    ['What does BrowserRouter use to track location?', 'The browser History API', 'Redux DevTools', 'Query params only', 'An iframe per page', 'BrowserRouter uses browser history to keep the address bar and application navigation synchronized.'],
    ['Which tool can render a redirect from a route guard component?', '<Navigate to="/login" replace />', '<Outlet to="/login" />', 'useParams("/login")', '<Route element="/login" />', 'Render Navigate to redirect declaratively. Using replace prevents the protected location from becoming an extra entry in browser history.'],
  ],
  advanced: [
    ['Which hook stores a DOM node or mutable value without scheduling a render?', 'useRef', 'useId', 'useMemo', 'useReducer', 'The ref object survives renders. Changing ref.current does not update displayed UI automatically.'],
    ['Which hook reads the nearest matching context provider?', 'useContext', 'useCallback', 'useReducer', 'useDeferredValue', 'Context supplies shared values to descendants and can reduce prop drilling.'],
    ['What inputs does a reducer receive?', 'Current state and an action', 'A ref and a DOM event only', 'The previous DOM and new DOM', 'A selector and a subscription', 'A reducer returns next state. Keep it pure and let event handlers or effects perform external work.'],
    ['Which pair is accurate?', 'useMemo caches a calculation, useCallback caches a function', 'useMemo caches a function, useCallback caches JSX only', 'Both create global state', 'Both always stop child renders', 'React.memo may skip rerendering for unchanged props. Stable values and function references can help, when there is a measured reason to optimize.'],
    ['What does createPortal change?', 'Where the nodes appear in the DOM', 'Which React tree owns the child', 'Whether context works inside the child', 'Whether the child can receive props', 'A portal changes DOM placement. Its content still receives context and participates in event propagation through the React tree.'],
    ['What does a custom useToggle hook share?', 'Stateful logic that each call uses independently', 'One state value across every call automatically', 'The same DOM node', 'Every effect dependency among callers', 'A custom hook shares the implementation. Shared values need a shared owner, Context or another store.'],
    ['Where can ordinary hooks such as useState be called?', 'At the top level of a component or custom hook', 'Inside a loop with a known length', 'Inside an onClick handler', 'Inside any regular utility function', 'Stable call order lets React associate state with each hook call. The separate use API has different rules.'],
    ['What is useId appropriate for?', 'Connecting a label and its input', 'Making keys for data rows', 'Making a stable database primary key', 'Downloading document IDs', 'useId helps generate IDs for accessibility relationships. Use IDs from the data itself as list keys.'],
    ['Which tool can keep an input responsive while a results view updates later?', 'useDeferredValue for the results’ input', 'Set a ref instead of updating the input', 'An effect with no dependency array', 'A reducer that blocks for 500 ms', 'Keep text input state urgent. A deferred value or suitable transition can deprioritize expensive result rendering.'],
    ['What can React do when a component’s type or key changes in the same position?', 'Remount the component and reset its state', 'Always preserve its previous state', 'Move its state to localStorage', 'Disable future state updates', 'React associates state with positions in the UI tree plus the component identity. Changing a key can intentionally reset a subtree.'],
  ],
  modern: [
    ['Which hook pairs an Action with its result state and pending status?', 'useActionState', 'useRef', 'useEffectEvent', 'useSearchParams', 'useActionState returns state, an action dispatcher and a pending flag. A form child can also read its parent form status with useFormStatus.'],
    ['When is useOptimistic useful?', 'Showing a likely mutation result while the Action completes', 'Storing a value forever', 'Disabling all errors', 'Finding the current URL', 'An optimistic update makes a slow action feel immediate. Reconcile it with the eventual result and surface failures.'],
    ['What can Suspense show while a child using use(promise) waits?', 'The nearest Suspense fallback', 'The last Redux action', 'A portal in another tab', 'Only an empty page', 'A pending resource can suspend. The nearest boundary can display its fallback while the render waits. Rejections can go to an error boundary.'],
    ['What does hydration do?', 'Attaches React behavior to server-rendered HTML', 'Replaces React with server-only JavaScript', 'Runs every effect on the server', 'Turns all components into Server Components', 'Hydrate matching initial markup with hydrateRoot. Server Components and server rendering are related but distinct concepts.'],
    ['What can a hidden Activity preserve?', 'Its children’s state while their effects are cleaned up', 'Only the route path', 'Every running side effect', 'Nothing besides the root element', 'Hidden Activity keeps state, disconnects effects and gives hidden updates lower priority.'],
    ['What is useEffectEvent meant for?', 'Non-reactive logic called by an effect that needs fresh values', 'Avoiding all effect dependencies', 'Replacing a click handler', 'Dispatching Redux actions automatically', 'An Effect Event can read the latest committed values. Keep real synchronization dependencies on the effect itself.'],
    ['Which practice helps React Compiler optimize reliably?', 'Keep render pure and update state immutably', 'Mutate props to reduce allocations', 'Call hooks conditionally', 'Run subscriptions during render', 'The Compiler relies on the Rules of React. Diagnose performance with profiling and use manual memoization where appropriate.'],
    ['What does ViewTransition help coordinate?', 'Visual transitions between UI states', 'Browser downloads', 'Store subscriptions', 'Form validation schemas', 'ViewTransition coordinates visual updates such as a route transition or shared element movement. Fragment refs address a different need: working with a group of DOM children.'],
    ['How should a client component receive a ref in React 19?', 'It can receive ref as a prop', 'It must use findDOMNode', 'It must use a Redux selector', 'It can only use refs on class components', 'React 19 supports ref as a prop in function components. Older code often uses forwardRef.'],
    ['What does a Server Component let you do?', 'Run server-side rendering logic with server data without shipping that component’s code', 'Use browser-only DOM APIs on the server', 'Run useEffect on the server', 'Make every child a Server Component', 'Server Components can access server resources. Interactive UI stays in Client Components with a framework managing the boundary.'],
    ['What happens when use(browser()) is reached during server rendering?', 'The closest Suspense boundary can provide its fallback for browser-only content', 'The server opens a headless browser', 'The page automatically becomes a Server Component', 'It creates a browser history entry', 'In React 19.3, the API marks content that needs the browser. During browser rendering the call returns and rendering can continue.'],
    ['What does a Fragment ref give you in React 19.3?', 'A FragmentInstance with methods that work across its DOM children', 'A newly generated wrapper div', 'An array of server components', 'A Redux selector', 'Use the explicit Fragment syntax with ref. The group can participate in tasks such as focus management without an extra DOM wrapper.'],
    ['What can cacheSignal() help an in-flight request do during a Server Component render?', 'Abort when that render’s cache scope ends', 'Keep running forever', 'Become a browser navigation event', 'Write to localStorage', 'Pass the returned AbortSignal to compatible async work, such as fetch, to stop work the completed or aborted render no longer needs.'],
  ],
  redux: [
    ['What does configureStore assemble?', 'The Redux store, reducers and default middleware', 'A DOM tree', 'A route definition', 'A fetch response', 'Configure the store with the slice reducers. Redux Toolkit adds useful defaults including thunk middleware and DevTools integration.'],
    ['How does a React component read Redux state?', 'useSelector(state => state.rooms.items)', 'useDispatch(state => state.rooms.items)', 'useRef(store.state.rooms)', 'useEffect(store.rooms)', 'Use a selector to read state and useDispatch to send actions. Provider makes the store available to the component tree.'],
    ['Why can a createSlice reducer write state.count += 1?', 'Immer turns draft mutations into immutable updates', 'Redux stores always mutate in place', 'useSelector copies all data afterward', 'Reducers never receive data', 'Immer tracks mutations to its draft. Outside an Immer draft, update state immutably.'],
    ['What does createAsyncThunk dispatch as an async request progresses?', 'pending, then fulfilled or rejected', 'start, pause and resume', 'render and commit', 'only a fulfilled action', 'Handle these actions in extraReducers to represent loading, success and error states.'],
    ['What does dispatch do in Redux?', 'Sends an action through the store to compute next state', 'Directly edits DOM nodes', 'Reads a slice without subscribing', 'Creates an extra Provider', 'Actions describe what happened. Reducers calculate the new state from current state and each action.'],
    ['How can you rename a named export in an import?', 'import { increment as add } from "./slice"', 'import increment as add from "./slice"', 'import { increment = add } from "./slice"', 'import ./slice as add', 'Use braces and as for named import aliases. A default export may be imported with any valid local name.'],
    ['Where should a text field draft used only by one component usually live?', 'Local component state', 'A new Redux store for that input', 'Every sibling’s state simultaneously', 'The browser history stack', 'Local state keeps ownership close to the UI. Consider global state when many features need to read or coordinate the same data.'],
    ['Which tool helps inspect the exact Redux action that changed state?', 'Redux DevTools', 'React Router Outlet', 'useId', 'CSS inspector only', 'Redux DevTools displays the action history and state changes, which helps debug data flow.'],
    ['What connects React Redux hooks to the configured store?', 'A Provider wrapping the component tree', 'A Route with an index prop', 'An action creator imported into each page', 'A useRef around every reducer', 'React Redux hooks retrieve the store through the Provider. Put it above components that need to use the store.'],
  ],
};

export const questions = topics.flatMap(topic => bank[topic.id].map(([prompt, answer, ...details], i) => ({
  id: topic.id + '-' + (i + 1), topic: topic.id, prompt, answer,
  choices: [answer, ...details.slice(0, 3)], explanation: details[3],
})));

export function shuffle(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export function makeQuiz(topic, missed = []) {
  if (topic === 'missed') return shuffle(questions.filter(q => missed.includes(q.id))).slice(0, 20);
  if (topic) return shuffle(questions.filter(q => q.topic === topic));
  const pools = shuffle(topics).map(t => shuffle(questions.filter(q => q.topic === t.id)));
  return shuffle(pools.flatMap((pool, i) => pool.slice(0, i === 6 ? 2 : 3)));
}
