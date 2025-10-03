import { useEffect, useState } from "react";

type User = {
  uuid: string;
  firstname: string;
  lastname: string;
  email: string;
};

function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchUsers = async (quantity: number) => {
    setLoading(true);
    try {
      const res = await fetch(`https://fakerapi.it/api/v1/users?_quantity=${quantity}`);
      const data = await res.json();
      setUsers(data.data);
    } catch (err) {
      console.error("Error fetching users:", err);
      setUsers([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const form = document.getElementById("userForm") as HTMLFormElement;
    const input = document.getElementById("quantityInput") as HTMLInputElement;

    const handleSubmit = (e: Event) => {
      e.preventDefault();
      const quantity = parseInt(input.value, 10);
      if (quantity > 0) fetchUsers(quantity);
    };

    form.addEventListener("submit", handleSubmit);

    return () => {
      form.removeEventListener("submit", handleSubmit);
    };
  }, []);

  return loading ? (
    <p>Loading fake users...</p>
  ) : users.length > 0 ? (
    <table>
      <thead>
        <tr>
          <th>#</th>
          <th>First Name</th>
          <th>Last Name</th>
          <th>Email</th>
        </tr>
      </thead>
      <tbody>
        {users.map((user, index) => (
          <tr key={user.uuid}>
            <td>{index + 1}</td>
            <td>{user.firstname}</td>
            <td>{user.lastname}</td>
            <td>{user.email}</td>
          </tr>
        ))}
      </tbody>
    </table>
  ) : (
    <p>No users generated yet.</p>
  );
}

export default App;
