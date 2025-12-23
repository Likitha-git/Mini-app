import { useEffect, useState } from "react";
import "./Home.css";

function Home({ username, setPage }) {
  const [users, setUsers] = useState([]);
  const [newUser, setNewUser] = useState("");
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");

  const API_URL = "http://localhost:3001/users";

  // ---------------- FETCH USERS ----------------
  const fetchUsers = () => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => setUsers(data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // ---------------- LOGOUT ----------------
  const handleLogout = () => {
    setPage("login");
  };

  // ---------------- ADD USER ----------------
  const handleAddUser = () => {
    if (!newUser.trim()) return;

    fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      // body: JSON.stringify({ name: newUser }),
    })
      .then((res) => res.json())
      .then((data) => {
        setUsers([...users, data]);
        setNewUser("");
      });
  };

  // ---------------- DELETE USER ----------------
  const handleDelete = (id) => {
    fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    }).then(() => {
      setUsers(users.filter((u) => u.id !== id));
    });
  };

  // ---------------- EDIT USER ----------------
  const handleEdit = (user) => {
    setEditId(user.id);
    setEditName(user.name);
  };

  // ---------------- UPDATE USER ----------------
  const handleUpdate = () => {
    fetch(`${API_URL}/${editId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      // body: JSON.stringify({ id: editId, name: editName }),
    })
      .then((res) => res.json())
      .then((updatedUser) => {
        setUsers(
          users.map((u) =>
            u.id === editId ? updatedUser : u
          )
        );
        setEditId(null);
        setEditName("");
      });
  };

  return (
    <div className="home">
      <h2>Welcome {username}</h2>
      <button className="logout" onClick={handleLogout}>Logout</button>

      <h3>List Of Users</h3>

      <input
        placeholder="Add new user"
        value={newUser}
        onChange={(e) => setNewUser(e.target.value)}
      />
      <button className="add" onClick={handleAddUser}>Add</button>

      <ul>
        {users.map((u) => (
          <li key={u.id}>
            {editId === u.id ? (
              <>
                <input
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                />
                <button className="save" onClick={handleUpdate}>Save</button>
              </>
            ) : (
              <>
                {u.name}
                <button className="edit" onClick={() => handleEdit(u)}>Edit</button>
                <button className="delete" onClick={() => handleDelete(u.id)}>Delete</button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Home;
