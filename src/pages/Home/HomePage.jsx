import { Link } from "react-router-dom";
import { ROUTES } from "@/constants";
import { useState } from "react";
import { UserCard } from "@/components/layout/UserCard";
export default function HomePage() {
  const [users, setUsers] = useState([]);
  const fetchUsers = async () => {
    try {
      const response = await fetch("https://dummyjson.com/users");

      const data = await response.json();

      console.log("user", data);
      setUsers(data.users);
    } catch (error) {
      console.log("Error", error);
    }
  };
  return (
    <section>
      <h1>Home</h1>
      <p>
        This is the project skeleton. Every folder below <code>src/</code> has a job — open them and
        start filling things in.
      </p>
      <p>
        Head to <Link to={ROUTES.TODOS}>Todos</Link> to build the first feature.
      </p>
      <button onClick={fetchUsers}>Fetch Users</button>
      {users?.map((user) => (
        <UserCard key={user.id} user={user} />
      ))}
    </section>
  );
}
