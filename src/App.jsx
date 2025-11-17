import { useEffect, useState } from "react";

export default function App() {
  const [users, setUsers] = useState([]);
  const [filtered, setFiltered] = useState([]);

  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("");
  const [filterDomain, setFilterDomain] = useState("");

  const [page, setPage] = useState(1);
  const limit = 5;

  // Fetch users
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setFiltered(data);
      })
      .catch((err) => console.error("Fetch error:", err));
  }, []);

  // Search + filter + sort logic
  useEffect(() => {
    let result = [...users];

    // Search by name or email
    if (search.trim() !== "") {
      result = result.filter(
        (u) =>
          u.name.toLowerCase().includes(search.toLowerCase()) ||
          u.email.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Filter by email domain
    if (filterDomain !== "") {
      result = result.filter((u) => u.email.endsWith(filterDomain));
    }

    // Sorting
    if (sortBy === "name") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "email") {
      result.sort((a, b) => a.email.localeCompare(b.email));
    }

    setFiltered(result);
    setPage(1); // Reset to first page on filter/search change
  }, [search, sortBy, filterDomain, users]);

  // Pagination
  const totalPages = Math.ceil(filtered.length / limit);
  const safePage = Math.min(page, totalPages || 1);
  const start = (safePage - 1) * limit;
  const paginated = filtered.slice(start, start + limit);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>User Directory</h1>

      {/* Controls */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Search name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ padding: "8px", width: "200px" }}
        />

        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="">Sort By</option>
          <option value="name">Name</option>
          <option value="email">Email</option>
        </select>

        <select
          value={filterDomain}
          onChange={(e) => setFilterDomain(e.target.value)}
        >
          <option value="">Filter Domain</option>
          <option value="@example.com">@example.com</option>
          <option value="@gmail.com">@gmail.com</option>
          <option value="@yahoo.com">@yahoo.com</option>
        </select>
      </div>

      {/* Table */}
      <table
        border="1"
        cellPadding="10"
        width="100%"
        style={{ borderCollapse: "collapse" }}
      >
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Website</th>
          </tr>
        </thead>
        <tbody>
          {paginated.map((u) => (
            <tr key={u.id}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{u.website}</td>
            </tr>
          ))}
          {paginated.length === 0 && (
            <tr>
              <td colSpan="3" style={{ textAlign: "center" }}>
                No users found.
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Pagination */}
      <div style={{ marginTop: "20px" }}>
        <button disabled={safePage === 1} onClick={() => setPage(safePage - 1)}>
          Prev
        </button>

        <span style={{ margin: "0 10px" }}>
          Page {safePage} / {totalPages || 1}
        </span>

        <button
          disabled={safePage === totalPages || totalPages === 0}
          onClick={() => setPage(safePage + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}
