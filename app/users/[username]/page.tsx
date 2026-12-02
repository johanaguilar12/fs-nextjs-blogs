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
    <div>
      <h2>{user.name}</h2>
      <p>Username: {user.username}</p>
      <h3>Added blogs</h3>
      <ul>
        {user.blogs.map((blog) => (
          <li key={blog.id}>
            <Link href={`/blogs/${blog.id}`}>{blog.title}</Link> ({blog.likes}{" "}
            likes)
          </li>
        ))}
      </ul>
    </div>
  )
}

const UserPage = ({
  params,
}: {
  params: Promise<{ username: string }>
}) => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <UserDetails params={params} />
    </Suspense>
  )
}

export default UserPage
