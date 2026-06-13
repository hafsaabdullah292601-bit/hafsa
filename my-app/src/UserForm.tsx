import { useState } from "react";
import "./UserForm.css";

interface User {
  id: number;
  username: string;
  age: string;
}

const UserForm = () => {
  const [username, setUsername] = useState("");
  const [age, setAge] = useState("");
  const [users, setUsers] = useState<User[]>([]);
  const [editId, setEditId] = useState<number | null>(null);

  const handleAdd = () => {
    if (username === "" || age === "") {
      alert("Please fill all fields");
      return;
    }

    if (editId !== null) {
      setUsers(
        users.map((user) =>
          user.id === editId ? { ...user, username, age } : user
        )
      );
      setEditId(null);
    } else {
      const newUser: User = {
        id: Date.now(),
        username,
        age,
      };

      setUsers([...users, newUser]);
    }

    setUsername("");
    setAge("");
  };

  const handleEdit = (user: User) => {
    setUsername(user.username);
    setAge(user.age);
    setEditId(user.id);
  };

  const handleDelete = (id: number) => {
    setUsers(users.filter((user) => user.id !== id));
  };

  return (
    <div className="container">
      <h1>ENTER YOUR DETAILS</h1>

      <div className="input-section">
        <input
          type="text"
          placeholder="Enter Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="number"
          placeholder="Enter Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />

        <button onClick={handleAdd}>
          {editId !== null ? "Update" : "Add"}
        </button>
      </div>

      <table>
        <thead>
          <tr>
            <th>Username</th>
            <th>Age</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.username}</td>
              <td>{user.age}</td>
              <td>
                <button
                  className="update-btn"
                  onClick={() => handleEdit(user)}
                >
                  Update
                </button>

                <button
                  className="delete-btn"
                  onClick={() => handleDelete(user.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserForm;