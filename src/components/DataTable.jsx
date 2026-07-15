import { useState } from "react";
import "./DataTable.css";

function DataTable() {
  const [users,setUsers]=useState([
    {
      id: 1,
      name: "Ayesha Qureshi",
      email: "ayesha@example.com",
      role: "Admin",
      status: "Active",
    },
    {
      id: 2,
      name: "Sara Ahmed",
      email: "sara@example.com",
      role: "Manager",
      status: "Active",
    },
    {
      id: 3,
      name: "Ahmed Mubeen",
      email: "ahmed56@example.com",
      role: "Developer",
      status: "Inactive",
    },
    {
      id: 4,
      name: "Fatima Noor",
      email: "fatima@example.com",
      role: "Designer",
      status: "Active",
    },
  ]);
  const [search, setSearch] = useState("");

const filteredUsers = users.filter((user) =>
  user.name.toLowerCase().includes(search.toLowerCase())
);
const deleteUser=(id)=>{
    setUsers(users.filter(user=>user.id!==id));
}

  return (
    <div className="table-container">
      <h2>Recent Users</h2>

<input
    type="text"
    placeholder="Search user..."
    value={search}
    onChange={(e)=>setSearch(e.target.value)}
    className="search-input"
/>

<table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
  {filteredUsers.map((user) => (
    <tr key={user.id}>

      <td data-label="ID">
        {user.id}
      </td>

      <td data-label="Name">
        {user.name}
      </td>

      <td data-label="Email">
        {user.email}
      </td>

      <td data-label="Role">
        {user.role}
      </td>

      <td data-label="Status">
        <span
          className={
            user.status === "Active"
              ? "status active"
              : "status inactive"
          }
        >
          {user.status}
        </span>
      </td>

      <td data-label="Action">
        <button className="edit-btn-table">
          Edit
        </button>

        <button
          className="delete-btn"
          onClick={() => deleteUser(user.id)}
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
}

export default DataTable;