import { Suspense } from "react"
import Link from "next/link"
import { getUsers } from "../services/users"

const UsersList = async () => {
  const users = await getUsers()

  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>
          <Link href={`/users/${user.username}`}>{user.name}</Link>
        </li>
      ))}
    </ul>
  )
}

const Users = () => {
  return (
    <div>
      <h2>Users</h2>
      <Suspense fallback={<div>Loading...</div>}>
        <UsersList />
      </Suspense>
    </div>
  )
}

export default Users
