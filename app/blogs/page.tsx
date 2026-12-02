import Link from "next/link"
import { getBlogs } from "../services/blogs"

const Blogs = () => {
  const blogs = [...getBlogs()].sort((a, b) => b.likes - a.likes)

  return (
    <div>
      <h2>Blogs</h2>
      <ul>
        {blogs.map((blog) => (
          <li key={blog.id}>
            <Link href={`/blogs/${blog.id}`}>
              {blog.title} — {blog.author}
            </Link>{" "}
            ({blog.likes} likes)
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Blogs
