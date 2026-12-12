export const drills = [
  {
    id: 'rooms', title: 'Find the available rooms', topic: 'state', kind: 'JS',
    prompt: 'Implement availableRooms(rooms, type). Return IDs of rooms that have at least one free bed. Type is "All", "AC", or "Non-AC". Sort by ascending rent, breaking ties by ID. Leave the input untouched.',
    starter: 'function availableRooms(rooms, type) {\n  // Write your answer here\n}\n',
    hint: 'Filter first. Sort the new filtered array, then map its IDs.',
    solution: 'function availableRooms(rooms, type) {\n  return rooms\n    .filter(r => r.occupied < r.capacity && (type === "All" || r.type === type))\n    .sort((a, b) => a.rent - b.rent || a.id - b.id)\n    .map(r => r.id);\n}',
    entry: 'availableRooms',
    checks: [
      ['Filters by type and capacity', 'f([{id:1,type:"AC",occupied:2,capacity:2,rent:4},{id:2,type:"AC",occupied:0,capacity:2,rent:5},{id:3,type:"Non-AC",occupied:0,capacity:2,rent:3}], "AC")', [2]],
      ['Sorts by rent and breaks ties by ID', 'f([{id:3,occupied:0,capacity:1,rent:5},{id:2,occupied:0,capacity:1,rent:5},{id:4,occupied:0,capacity:1,rent:2}], "All")', [4,2,3]],
      ['Works with empty data', 'f([], "All")', []],
      ['Leaves the input unchanged', '(() => {const x=[{id:3,type:"AC",occupied:0,capacity:1,rent:10},{id:2,type:"AC",occupied:0,capacity:1,rent:3}]; const before=JSON.stringify(x); f(x,"All"); return JSON.stringify(x)===before})()', true],
    ],
  },
  {
    id: 'reducer', title: 'Repair the cart reducer', topic: 'redux', kind: 'JS',
    prompt: 'Implement cartReducer(state, action), where state is an array of numeric item IDs. Handle "added" and "removed" using action.payload. Ignore duplicates and unknown actions. Preserve the original array.',
    starter: 'function cartReducer(state, action) {\n  // Handle the action\n  return state;\n}\n',
    hint: 'Use includes before adding and filter to remove an ID.',
    solution: 'function cartReducer(state, { type, payload }) {\n  if (type === "added" && !state.includes(payload)) return [...state, payload];\n  if (type === "removed" && state.includes(payload)) return state.filter(id => id !== payload);\n  return state;\n}',
    entry: 'cartReducer',
    checks: [
      ['Adds a new item immutably', '(() => {const s=[1]; const n=f(s,{type:"added",payload:2});return [s,n]})()', [[1],[1,2]]],
      ['Ignores duplicates', 'f([1],{type:"added",payload:1})', [1]],
      ['Removes an item immutably', '(() => {const s=[1,2]; const n=f(s,{type:"removed",payload:1});return [s,n]})()', [[1,2],[2]]],
      ['Keeps state for unknown actions', '(() => {const s=[1]; return f(s,{type:"unknown"})===s})()', true],
    ],
  },
  {
    id: 'counter', title: 'Fix the double increment', topic: 'state', kind: 'JSX',
    prompt: 'Make +2 call the setter twice. Each call must increment from pending state. Keep the count visible and add a Reset button.',
    starter: `import React, { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  function increment() {
    setCount(count + 1);
    setCount(count + 1);
  }

  return <section>
    <p>Count: {count}</p>
    <button onClick={increment}>+2</button>
    {/* Add reset here */}
  </section>;
}`,
    hint: 'Use setCount(c => c + 1) for each increment.',
    solution: `import React, { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);
  function increment() {
    setCount(c => c + 1);
    setCount(c => c + 1);
  }
  return <section>
    <p>Count: {count}</p>
    <button onClick={increment}>+2</button>
    <button onClick={() => setCount(0)}>Reset</button>
  </section>;
}`,
    rubric: ['Click +2 twice and get 2, then 4.', 'Reset returns the count to 0.', 'Both calls use setter functions that receive pending state.'],
  },
  {
    id: 'search', title: 'Quiet the search box', topic: 'effects', kind: 'JSX',
    prompt: 'The result should update 400ms after typing stops. Keep the input responsive. Cancel pending timeouts on changes and on unmount.',
    starter: `import React, { useEffect, useState } from "react";

export default function Search() {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState("");

  useEffect(() => {
    // Set up a delay and clean it up
    setResult(query);
  }, [query]);

  return <section>
    <label>Search <input value={query} onChange={e => setQuery(e.target.value)} /></label>
    <p>Searching for: {result || "—"}</p>
  </section>;
}`,
    hint: 'Return a function from the effect that clears the ID returned by setTimeout.',
    solution: `import React, { useEffect, useState } from "react";

export default function Search() {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => setResult(query), 400);
    return () => clearTimeout(timer);
  }, [query]);

  return <section>
    <label>Search <input value={query} onChange={e => setQuery(e.target.value)} /></label>
    <p>Searching for: {result || "—"}</p>
  </section>;
}`,
    rubric: ['Input updates immediately while typing.', 'Result updates once after a 400ms pause.', 'Effect cleanup clears the previous timer.'],
  },
  {
    id: 'card', title: 'Render the bed badge', topic: 'foundations', kind: 'JSX',
    prompt: 'Use the room prop to show the room number and the number of beds left. Show “Full” when there are zero beds.',
    starter: `import React from "react";

function RoomCard({ room }) {
  return <article><h3>Room {room.number}</h3>{/* Add badge */}</article>;
}

export default function App() {
  return <>
    <RoomCard room={{ number: "A-101", capacity: 3, occupied: 1 }} />
    <RoomCard room={{ number: "B-203", capacity: 2, occupied: 2 }} />
  </>;
}`,
    hint: 'Derive bedsLeft from capacity - occupied and use a ternary for the label.',
    solution: `import React from "react";

function RoomCard({ room }) {
  const bedsLeft = room.capacity - room.occupied;
  return <article>
    <h3>Room {room.number}</h3>
    <p>{bedsLeft === 0 ? "Full" : bedsLeft + " beds left"}</p>
  </article>;
}

export default function App() {
  return <>
    <RoomCard room={{ number: "A-101", capacity: 3, occupied: 1 }} />
    <RoomCard room={{ number: "B-203", capacity: 2, occupied: 2 }} />
  </>;
}`,
    rubric: ['Room A-101 displays 2 beds left.', 'Room B-203 displays Full.', 'Both cards use the same component and read their own room props.'],
  },
  {
    id: 'route', title: 'Read a student route', topic: 'router', kind: 'JSX',
    prompt: 'Wire up /students/:id and render the ID in Student. Use Link to navigate to student 42 without reloading the preview.',
    starter: `import React from "react";
import { MemoryRouter, Routes, Route, Link, useParams } from "react-router";

function Student() {
  return <h2>Student {/* Read the ID */}</h2>;
}

export default function App() {
  return <MemoryRouter>
    <Link to="/students/42">Open student 42</Link>
    <Routes>
      <Route path="/" element={<p>Student directory</p>} />
      {/* Add a dynamic route */}
    </Routes>
  </MemoryRouter>;
}`,
    hint: 'Use <Route path="/students/:id" element={<Student />} /> and destructure id from useParams().',
    solution: `import React from "react";
import { MemoryRouter, Routes, Route, Link, useParams } from "react-router";

function Student() {
  const { id } = useParams();
  return <h2>Student {id}</h2>;
}

export default function App() {
  return <MemoryRouter>
    <Link to="/students/42">Open student 42</Link>
    <Routes>
      <Route path="/" element={<p>Student directory</p>} />
      <Route path="/students/:id" element={<Student />} />
    </Routes>
  </MemoryRouter>;
}`,
    rubric: ['The initial screen shows Student directory.', 'Open student 42 shows Student 42.', 'The detail component reads the ID from useParams.'],
  },
];
