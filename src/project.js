const rooms = `export const rooms = [
  { id: "101", number: "A-101", block: "A", type: "AC", rent: 7500, capacity: 2, occupied: 1, floor: 1, facilities: ["Wi-Fi", "Desk"] },
  { id: "102", number: "A-102", block: "A", type: "Non-AC", rent: 4800, capacity: 3, occupied: 3, floor: 1, facilities: ["Fan", "Desk"] },
  { id: "203", number: "B-203", block: "B", type: "AC", rent: 8200, capacity: 3, occupied: 0, floor: 2, facilities: ["Wi-Fi", "Balcony"] },
  { id: "204", number: "B-204", block: "B", type: "Non-AC", rent: 5200, capacity: 2, occupied: 1, floor: 2, facilities: ["Fan", "Wi-Fi"] },
].map(room => ({ ...room, isBooked: false }));
`;

const starter = `import React, { useState } from "react";
import { MemoryRouter, Link, Routes, Route, useParams } from "react-router";
import { rooms as seed } from "./rooms.js";
import RoomCard from "./RoomCard.jsx";

export default function App() {
  const [rooms, setRooms] = useState(seed);
  const [type, setType] = useState("All");

  function book(id) {
    // TODO: check capacity and enforce one booking
  }

  function cancel(id) {
    // TODO: restore the bed for an active booking
  }

  return <MemoryRouter>
    <nav><Link to="/">Home</Link> · <Link to="/rooms">Rooms</Link> · <Link to="/my-booking">My booking</Link></nav>
    <Routes>
      <Route path="/" element={<h2>Hostel Room Booking</h2>} />
      <Route path="/rooms" element={<section>
        <h2>Browse rooms</h2>
        {/* TODO: add a type filter and filter the room list */}
        {rooms.map(room => <RoomCard key={room.id} room={room} />)}
      </section>} />
      <Route path="/rooms/:id" element={<RoomDetails rooms={rooms} />} />
      <Route path="/my-booking" element={<h2>My booking</h2>} />
      <Route path="*" element={<p>Page not found.</p>} />
    </Routes>
  </MemoryRouter>;
}

function RoomDetails({ rooms }) {
  const { id } = useParams();
  const room = rooms.find(item => item.id === id);
  if (!room) return <p>Room not found.</p>;
  return <section><h2>Room {room.number}</h2>{/* TODO: floor and facilities */}</section>;
}
`;

const cardStarter = `import React from "react";
import { Link } from "react-router";

export default function RoomCard({ room }) {
  return <article>
    <h3><Link to={"/rooms/" + room.id}>{room.number}</Link></h3>
    {/* TODO: block, type, rent, badge and booking actions */}
  </article>;
}
`;

const appSolution = `import React, { useState } from "react";
import { MemoryRouter, Link, Routes, Route, useParams } from "react-router";
import { rooms as seed } from "./rooms.js";
import RoomCard from "./RoomCard.jsx";

export default function App() {
  const [rooms, setRooms] = useState(seed);
  const [type, setType] = useState("All");
  const booking = rooms.find(room => room.isBooked);
  const available = rooms.filter(room => room.occupied < room.capacity).length;
  const visible = rooms.filter(room => type === "All" || room.type === type);

  function book(id) {
    setRooms(previous => {
      const target = previous.find(room => room.id === id);
      if (!target || target.occupied >= target.capacity || previous.some(room => room.isBooked)) return previous;
      return previous.map(room => room.id === id
        ? { ...room, occupied: room.occupied + 1, isBooked: true }
        : room);
    });
  }

  function cancel(id) {
    setRooms(previous => previous.map(room => room.id === id && room.isBooked
      ? { ...room, occupied: room.occupied - 1, isBooked: false }
      : room));
  }

  return <MemoryRouter>
    <nav><Link to="/">Home</Link> · <Link to="/rooms">Rooms</Link> · <Link to="/my-booking">My booking</Link></nav>
    <Routes>
      <Route path="/" element={<section>
        <h2>Hostel Room Booking</h2>
        <p>Total rooms: {rooms.length}</p>
        <p>Rooms with beds left: {available}</p>
        <p>{booking ? "Booked room: " + booking.number : "No booking yet"}</p>
      </section>} />
      <Route path="/rooms" element={<section>
        <h2>Browse rooms</h2>
        <label>Room type <select value={type} onChange={event => setType(event.target.value)}>
          {["All", "AC", "Non-AC"].map(option => <option key={option}>{option}</option>)}
        </select></label>
        {visible.map(room => <RoomCard key={room.id} room={room} booked={Boolean(booking)} book={book} cancel={cancel} />)}
      </section>} />
      <Route path="/rooms/:id" element={<RoomDetails rooms={rooms} />} />
      <Route path="/my-booking" element={<section><h2>My booking</h2>
        {booking ? <p>{booking.number} · ₹{booking.rent}/month</p> : <p>You have not booked any room</p>}
      </section>} />
      <Route path="*" element={<p>Page not found.</p>} />
    </Routes>
  </MemoryRouter>;
}

function RoomDetails({ rooms }) {
  const { id } = useParams();
  const room = rooms.find(item => item.id === id);
  if (!room) return <p>Room not found.</p>;
  return <section>
    <h2>Room {room.number}</h2>
    <p>Floor: {room.floor}</p>
    <ul>{room.facilities.map(item => <li key={item}>{item}</li>)}</ul>
  </section>;
}
`;

const cardSolution = `import React from "react";
import { Link } from "react-router";

export default function RoomCard({ room, booked, book, cancel }) {
  const bedsLeft = room.capacity - room.occupied;

  return <article>
    <h3><Link to={"/rooms/" + room.id}>{room.number}</Link></h3>
    <p>Block {room.block} · {room.type} · ₹{room.rent}/month</p>
    <p>{bedsLeft === 0 ? "Full" : bedsLeft + " beds left"}</p>
    {room.isBooked ? <button onClick={() => cancel(room.id)}>Cancel</button>
      : bedsLeft === 0 ? <p>Room Full</p>
      : booked ? <p>Already booked another room</p>
      : <button onClick={() => book(room.id)}>Book</button>}
  </article>;
}
`;

export const project = {
  id: 'hostel', title: 'Hostel Room Booking', kind: 'PROJECT',
  prompt: 'Extend the supplied React Router project with booking, filtering and a reusable room card. Follow the acceptance checklist and test each behavior in the preview.',
  files: { 'App.jsx': starter, 'RoomCard.jsx': cardStarter, 'rooms.js': rooms },
  reference: { 'App.jsx': appSolution, 'RoomCard.jsx': cardSolution, 'rooms.js': rooms },
  hint: 'Own booking state above the routes. Guard booking inside the functional updater, then pass the relevant room, state and actions down.',
  rubric: [
    'Rooms lists a reusable RoomCard per room showing number, block, type, monthly rent and beds remaining. A full card shows “Full” and “Room Full”.',
    'Book marks isBooked and takes one bed. Cancel clears isBooked and restores the bed, including for a booking that fills its room.',
    'A booked room blocks booking every other available room with “Already booked another room”.',
    'The dropdown filters available room cards by type using All, AC and Non-AC, while still displaying matching full rooms.',
    '/rooms/:id shows the selected room’s floor and maps its facilities to list items.',
    'Home shows total rooms, rooms with beds left, and booked room number or “No booking yet”.',
    '/my-booking shows the booked room with monthly rent, or “You have not booked any room”.',
  ],
};
