import { Suspense } from "react"
import Link from "next/link"
import { getUsers } from "../services/users"

const UsersList = async () => {
  const users = await getUsers()

  return (
    <ul className="space-y-2">
      {users.map((user) => (
        <li key={user.id} className="border rounded p-3 hover:bg-gray-50">
          <Link
            href={`/users/${user.username}`}
            className="text-blue-600 hover:underline font-medium"
          >
            {user.name}
          </Link>
        </li>
      ))}
    </ul>
  )
}

const Users = () => {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Users</h2>
      <Suspense fallback={<p className="text-gray-500">Loading users...</p>}>
        <UsersList />
      </Suspense>
    </div>
  )
}

export default Users
