import { useState } from "react";
import EventModal from "./EventModal.jsx";

const events = [
  { id: 1, title: "Tech Fest", description: "A grand technical festival of the college." },
  { id: 2, title: "Cultural Day", description: "A celebration of cultural performances." },
  { id: 3, title: "Sports Meet", description: "Inter-department sports competitions." }
];

function App() {
  const [selectedEvent, setSelectedEvent] = useState(null);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Upcoming Events</h2>

      {events.map((event) => (
        <div
          key={event.id}
          onClick={() => setSelectedEvent(event)}
          style={{
            border: "1px solid gray",
            padding: "12px",
            margin: "12px 0",
            borderRadius: "8px",
            background: "#f4f4f4",
            cursor: "pointer"
          }}
        >
          <h3>{event.title}</h3>
        </div>
      ))}

      {selectedEvent && (
        <EventModal event={selectedEvent} onClose={() => setSelectedEvent(null)} />
      )}
    </div>
  );
}

export default App;
