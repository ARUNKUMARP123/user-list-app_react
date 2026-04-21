import React, { useEffect, useState } from "react";
import axios from "axios";
import UserCard from "./components/UserCard";
import SearchBar from "./components/SearchBar";

const App = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch users
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await axios.get(
          "https://jsonplaceholder.typicode.com/users",
        );
        setUsers(res.data);
        // console.log(res.data);
      } catch (error) {
        setError("Failed to fetch users");
      } finally {
        setLoading(false);
      }
    };
        fetchUsers();
  }, []);
  
  const filteredUsers = users.filter((user) => 
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  console.log(filteredUsers);
  return (
    <div className="container">
      <h2>User List</h2>
      <SearchBar search={search} setSearch={setSearch} />
      {loading && <p>Loading Users...</p>}
      {error && <p>{error}</p>}
      {!loading && !error && filteredUsers.length === 0 && (
        <p>No Users Found</p>
      )}
      {!loading &&
        !error &&
        filteredUsers.map((user) => <UserCard key={user.id} user={user} />)}
    </div>
  );
};

export default App;
