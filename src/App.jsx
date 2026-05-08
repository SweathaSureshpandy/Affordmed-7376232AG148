import React, { useEffect, useState } from "react";
import "./App.css";

function App() {

  const [notifications, setNotifications] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {

    fetch("http://4.224.186.213/evaluation-service/notifications", {

      method: "GET",

      headers: {
        "Content-Type": "application/json",

        Authorization: "Bearer YOUR_TOKEN"
      }

    })

      .then((res) => {

        console.log(res);

        return res.json();

      })

      .then((data) => {

        console.log(data);

        setNotifications(data.notifications || []);

      })

      .catch((err) => {

        console.log(err);

        setError("API Error");

      });

  }, []);

  return (

    <div className="container">

      <h1>Priority Notifications</h1>

      {error && <h2>{error}</h2>}

      {notifications.length === 0 ? (

        <p>No Notifications</p>

      ) : (

        notifications.map((item) => (

          <div className="card" key={item.ID}>

            <h2>{item.Type}</h2>

            <p>{item.Message}</p>

            <small>{item.Timestamp}</small>

          </div>

        ))

      )}

    </div>

  );
}

export default App;