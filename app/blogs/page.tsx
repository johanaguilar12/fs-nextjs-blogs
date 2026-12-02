import { Suspense } from "react"
import Link from "next/link"
import { getBlogs } from "../services/blogs"

const BlogsList = async ({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string }>
}) => {
  const { filter } = await searchParams
  const searchTerm = filter?.trim().toLowerCase() ?? ""

  const blogs = [...getBlogs()]
    .filter((blog) =>
      searchTerm ? blog.title.toLowerCase().includes(searchTerm) : true
    )
    .sort((a, b) => b.likes - a.likes)

  return (
    <>
      <form action="/blogs" method="get">
        <input
          type="text"
          name="filter"
          defaultValue={filter ?? ""}
          placeholder="Search by title..."
        />
        <button type="submit">search</button>
        {filter && (
          <>
            {" "}
            <Link href="/blogs">clear</Link>
          </>
        )}
      </form>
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
    </>
  )
}

const Blogs = ({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string }>
}) => {
  return (
    <div>
      <h2>Blogs</h2>
      <Suspense fallback={<div>Loading...</div>}>
        <BlogsList searchParams={searchParams} />
      </Suspense>
    </div>
  )
}

export default Blogs
