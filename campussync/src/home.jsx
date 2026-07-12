import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./dashboard.css";

function Home() {
  const [name, setName] = useState("");
  const [count, setCount] = useState(0);
  const [showForm, setShowForm] = useState(false);
  const [events, setEvents] = useState([]);
  const [eventData, setEventData] = useState({
    name: "",
    desc: "",
    awards: "",
    link: ""
  });

  const navigate = useNavigate();

  // ✅ LOAD USER + GLOBAL EVENTS
  useEffect(() => {
    const email = localStorage.getItem("email");

    if (!email) {
      navigate("/login");
      return;
    }

    setName(localStorage.getItem("username"));
    setCount(Number(localStorage.getItem("count")) || 0);

    // ✅ GET ALL EVENTS (GLOBAL)
    fetch("http://localhost:3001/getEvents")
      .then(res => res.json())
      .then(data => setEvents(data));

  }, [navigate]);

  // ✅ INPUT CHANGE
  const handleEventChange = (e) => {
    setEventData({
      ...eventData,
      [e.target.name]: e.target.value
    });
  };

  // ✅ ADD EVENT (GLOBAL)
  const handleAddEvent = async () => {
    const email = localStorage.getItem("email");

    if (!eventData.name) {
      alert("Event name required");
      return;
    }

    const res = await fetch("http://localhost:3001/addEvent", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        email,
        event: eventData
      })
    });

    const data = await res.json();

    setEvents(data);   // ✅ refresh events

    setEventData({
      name: "",
      desc: "",
      awards: "",
      link: ""
    });

    setShowForm(false);
  };

  // ✅ INCREASE COUNT
  const handleIncrease = async () => {
    const email = localStorage.getItem("email");

    const res = await fetch("http://localhost:3001/increase", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email })
    });

    const data = await res.json();

    setCount(data.count);
    localStorage.setItem("count", data.count);
  };

  // ✅ LOGOUT
  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className="dashboard">

      {/* SIDEBAR */}
      <div className="sidebar">
        <div className="profile">
          <img src="https://i.pravatar.cc/100" alt="user" />
          <h3>{name}</h3>
          <p>@user</p>
        </div>

        <ul>
          <li className="active">Dashboard</li>
          <li>Expenses</li>
          <li>Wallets</li>
          <li>Summary</li>
          <li>Accounts</li>
          <li>Settings</li>
        </ul>

        <button className="logout" onClick={handleLogout}>
          Logout
        </button>
      </div>

      {/* MAIN */}
      <div className="main">

        {/* TOP */}
        <div className="top">
          <h1>Hello there, {name} 👋</h1>

          <button
            onClick={() => setShowForm(true)}
            className="add-btn"
          >
            + Add Event
          </button>
        </div>

        {/* CARDS */}
        <div className="cards">
          <div className="card">
            <h3>Your Count</h3>
            <h1>{count}</h1>
            <button onClick={handleIncrease}>Increase</button>
          </div>

          <div className="card">
            <h3>Activity</h3>
            <p>Tracking user actions</p>
          </div>

          <div className="card">
            <h3>Status</h3>
            <p>Active user</p>
          </div>
        </div>

        {/* EVENTS (GLOBAL FEED) */}
        <div className="events">
          {events.length === 0 ? (
            <p>No events available</p>
          ) : (
            events.map((e, index) => (
              <div className="event-card" key={index}>
                <h3>{e.name}</h3>
                <p>{e.desc}</p>
                <p><b>Awards:</b> {e.awards}</p>
                <p><b>Posted by:</b> {e.createdBy}</p>
                <a href={e.link} target="_blank" rel="noreferrer">
                  Register
                </a>
              </div>
            ))
          )}
        </div>

        {/* POPUP */}
        {showForm && (
          <div className="popup">
            <div className="popup-box">
              <h3>Add Event</h3>

              <input
                name="name"
                placeholder="Event Name"
                value={eventData.name}
                onChange={handleEventChange}
              />
              <input
                name="desc"
                placeholder="Description"
                value={eventData.desc}
                onChange={handleEventChange}
              />
              <input
                name="awards"
                placeholder="Awards"
                value={eventData.awards}
                onChange={handleEventChange}
              />
              <input
                name="link"
                placeholder="Registration Link"
                value={eventData.link}
                onChange={handleEventChange}
              />

              <button onClick={handleAddEvent}>Upload</button>
              <button onClick={() => setShowForm(false)}>Cancel</button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default Home;