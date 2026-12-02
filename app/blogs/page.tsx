import { Suspense } from "react"
import Link from "next/link"
import { getBlogs } from "../services/blogs"

const BlogsList = async ({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string }>
}) => {
  const { filter } = await searchParams
  const blogs = await getBlogs(filter)

  return (
    <>
      <form action="/blogs" method="get" className="flex gap-2 mb-6">
        <input
          type="text"
          name="filter"
          data-testid="filter-input"
          defaultValue={filter ?? ""}
          placeholder="Search by title..."
          className="flex-1 border rounded px-3 py-2"
        />
        <button
          type="submit"
          data-testid="search-button"
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded font-medium"
        >
          search
        </button>
        {filter && (
          <Link
            href="/blogs"
            className="border rounded px-4 py-2 text-gray-600 hover:bg-gray-100"
          >
            clear
          </Link>
        )}
      </form>
      <ul data-testid="blogs-list" className="space-y-3">
        {blogs.map((blog) => (
          <li
            key={blog.id}
            className="border rounded p-4 hover:bg-gray-50 flex items-center justify-between"
          >
            <div>
              <Link
                href={`/blogs/${blog.id}`}
                className="text-blue-600 hover:underline font-medium text-lg"
              >
                {blog.title}
              </Link>
              <p className="text-sm text-gray-600">by {blog.author}</p>
            </div>
            <span className="text-sm font-medium text-gray-700 bg-gray-100 px-3 py-1 rounded">
              {blog.likes} likes
            </span>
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
      <h2 className="text-2xl font-bold mb-4">Blogs</h2>
      <Suspense fallback={<p className="text-gray-500">Loading blogs...</p>}>
        <BlogsList searchParams={searchParams} />
      </Suspense>
    </div>
  )
}

export default Blogs
