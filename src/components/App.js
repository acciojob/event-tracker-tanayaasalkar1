
import React, { useState } from "react";
import moment from "moment";
import Popup from "react-popup";
import { Calendar, momentLocalizer } from "react-big-calendar";

import "react-big-calendar/lib/css/react-big-calendar.css";
import "./App.css";

const localizer = momentLocalizer(moment);

function App() {
  const [events, setEvents] = useState([]);
  const [filter, setFilter] = useState("All");
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState(null);

  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");

  const [popupType, setPopupType] = useState("");

  // Open create event popup
  const handleSelectSlot = ({ start }) => {
    setSelectedDate(start);
    setSelectedEvent(null);
    setTitle("");
    setLocation("");
    setPopupType("create");
  };

  // Open edit/delete popup
  const handleSelectEvent = (event) => {
    setSelectedEvent(event);
    setSelectedDate(event.start);
    setTitle(event.title);
    setLocation(event.location);
    setPopupType("options");
  };

  // Save new or edited event
  const handleSave = () => {
    if (!title.trim() || !location.trim() || !selectedDate) {
      return;
    }

    if (selectedEvent) {
      setEvents((prevEvents) =>
        prevEvents.map((event) =>
          event.id === selectedEvent.id
            ? { ...event, title: title.trim(), location: location.trim() }
            : event
        )
      );
    } else {
      const newEvent = {
        id: Date.now(),
        title: title.trim(),
        location: location.trim(),
        start: new Date(selectedDate),
        end: new Date(selectedDate),
        allDay: true,
      };

      setEvents((prevEvents) => [...prevEvents, newEvent]);
    }

    closePopup();
  };

  // Delete selected event
  const handleDelete = () => {
    if (!selectedEvent) return;

    setEvents((prevEvents) =>
      prevEvents.filter((event) => event.id !== selectedEvent.id)
    );

    closePopup();
  };

  const closePopup = () => {
    setPopupType("");
    setSelectedEvent(null);
    setSelectedDate(null);
    setTitle("");
    setLocation("");
  };

  // Filter events
  const filteredEvents = events.filter((event) => {
    const isPast = moment(event.start).isBefore(moment(), "day");

    if (filter === "Past") return isPast;
    if (filter === "Upcoming") return !isPast;

    return true;
  });

  // Assign colors to events
  const eventStyleGetter = (event) => {
    const isPast = moment(event.start).isBefore(moment(), "day");

    return {
      style: {
        backgroundColor: isPast
          ? "rgb(222, 105, 135)"
          : "rgb(140, 189, 76)",
        borderRadius: "4px",
        border: "none",
        color: "#ffffff",
        padding: "2px 5px",
      },
    };
  };

  return (
    <div className="app-container">
      <h1>Event Tracker</h1>

      <div className="filter-container">
        {["All", "Past", "Upcoming"].map((item) => (
          <button
            key={item}
            className={`btn ${filter === item ? "active" : ""}`}
            onClick={() => setFilter(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="calendar-container">
        <Calendar
          localizer={localizer}
          events={filteredEvents}
          startAccessor="start"
          endAccessor="end"
          titleAccessor="title"
          selectable
          onSelectSlot={handleSelectSlot}
          onSelectEvent={handleSelectEvent}
          eventPropGetter={eventStyleGetter}
          style={{ height: 550 }}
        />
      </div>

      {/* Create Event Popup */}
      {popupType === "create" && (
        <div className="custom-popup">
          <div className="popup-content">
            <h2>Create Event</h2>

            <input
              type="text"
              placeholder="Event Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <input
              type="text"
              placeholder="Event Location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />

            <div className="mm-popup__box__footer">
              <div className="mm-popup__box__footer__right-space">
                <button
                  className="mm-popup__btn"
                  onClick={handleSave}
                >
                  Save
                </button>
              </div>
              <button className="mm-popup__btn" onClick={closePopup}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit / Delete Options Popup */}
      {popupType === "options" && (
        <div className="custom-popup">
          <div className="popup-content">
            <h2>{selectedEvent?.title}</h2>
            <p>{selectedEvent?.location}</p>
            <p>{moment(selectedEvent?.start).format("MMMM DD, YYYY")}</p>

            <div className="popup-actions">
              <button
                className="mm-popup__btn--info"
                onClick={() => setPopupType("edit")}
              >
                Edit
              </button>

              <button
                className="mm-popup__btn--danger"
                onClick={handleDelete}
              >
                Delete
              </button>

              <button className="mm-popup__btn" onClick={closePopup}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Event Popup */}
      {popupType === "edit" && (
        <div className="custom-popup">
          <div className="popup-content">
            <h2>Edit Event</h2>

            <input
              type="text"
              placeholder="Event Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <input
              type="text"
              placeholder="Event Location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />

            <div className="mm-popup__box__footer">
              <div className="mm-popup__box__footer__right-space">
                <button
                  className="mm-popup__btn"
                  onClick={handleSave}
                >
                  Save
                </button>
              </div>
              <button className="mm-popup__btn" onClick={closePopup}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
