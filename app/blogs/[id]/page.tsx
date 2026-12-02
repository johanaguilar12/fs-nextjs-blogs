import { Suspense } from "react"
import { notFound } from "next/navigation"
import { and, eq } from "drizzle-orm"
import { db } from "@/db"
import { readingList } from "@/db/schema"
import { getBlogById } from "../../services/blogs"
import { getCurrentUser } from "../../services/session"
import { incrementLikes } from "../../actions/blogs"
import { addToReadingList } from "../../actions/me"

const BlogDetails = async ({
  params,
}: {
  params: Promise<{ id: string }>
}) => {
  const { id } = await params
  const blog = await getBlogById(Number(id))

  if (!blog) {
    notFound()
  }

  const currentUser = await getCurrentUser()
  let inReadingList = false

  if (currentUser) {
    const existing = await db.query.readingList.findFirst({
      where: and(
        eq(readingList.userId, currentUser.id),
        eq(readingList.blogId, blog.id)
      ),
    })
    inReadingList = Boolean(existing)
  }

  const canAddToReadingList =
    currentUser && blog.userId !== currentUser.id && !inReadingList

  return (
    <div data-testid="blog-detail" className="border rounded p-6 space-y-4">
      <h2 data-testid="blog-title" className="text-2xl font-bold">
        {blog.title}
      </h2>
      <p data-testid="blog-author" className="text-gray-700">
        Author: <span className="font-medium">{blog.author}</span>
      </p>
      <p>
        URL:{" "}
        <a
          href={blog.url}
          target="_blank"
          rel="noreferrer"
          className="text-blue-600 hover:underline"
        >
          {blog.url}
        </a>
      </p>
      <div className="flex items-center gap-4">
        <span className="font-medium">{blog.likes} likes</span>
        <form action={incrementLikes}>
          <input type="hidden" name="id" value={blog.id} />
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-sm"
          >
            like
          </button>
        </form>
        {canAddToReadingList && (
          <form action={addToReadingList}>
            <input type="hidden" name="blogId" value={blog.id} />
            <button
              type="submit"
              data-testid="add-to-reading-list-button"
              className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-sm"
            >
              add to reading list
            </button>
          </form>
        )}
      </div>
    </div>
  )
}

const BlogPage = ({ params }: { params: Promise<{ id: string }> }) => {
  return (
    <Suspense fallback={<p className="text-gray-500">Loading blog...</p>}>
      <BlogDetails params={params} />
    </Suspense>
  )
}

export default BlogPage
