import { useState } from "react";
import "./App.css";
import axios from "axios";
import { useEffect } from "react";
import UserList from "./components/UserList";

function App() {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    console.log(loading);
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        setData(response.data);
        return response.data;
      })
      .catch((error) => {
        console.log(error);
        setError("Failed to load users. Try again later.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  console.log(data);

  return (
    <>
      <h1>Hello</h1>
      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p>{error}</p>
      ) : (
        <div className="app">
          {data.map((user) => (
            <UserList key={user.id} user={user} />
          ))}
        </div>
      )}
    </>
  );
}

export default App;
