import { Suspense } from "react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { getUserWithBlogs } from "../../services/users"

const UserDetails = async ({
  params,
}: {
  params: Promise<{ username: string }>
}) => {
  const { username } = await params
  const user = await getUserWithBlogs(username)

  if (!user) {
    notFound()
  }

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-bold">{user.name}</h2>
        <p className="text-gray-600">Username: {user.username}</p>
      </div>
      <div>
        <h3 className="text-xl font-semibold mb-2">Added blogs</h3>
        <ul className="space-y-2">
          {user.blogs.map((blog) => (
            <li key={blog.id} className="border rounded p-3 hover:bg-gray-50">
              <Link
                href={`/blogs/${blog.id}`}
                className="text-blue-600 hover:underline font-medium"
              >
                {blog.title}
              </Link>{" "}
              <span className="text-sm text-gray-600">
                ({blog.likes} likes)
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

const UserPage = ({
  params,
}: {
  params: Promise<{ username: string }>
}) => {
  return (
    <Suspense fallback={<p className="text-gray-500">Loading user...</p>}>
      <UserDetails params={params} />
    </Suspense>
  )
}

export default UserPage
