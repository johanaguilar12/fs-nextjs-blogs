import { Suspense } from "react"
import Link from "next/link"
import { redirect } from "next/navigation"
import { eq } from "drizzle-orm"
import { db } from "@/db"
import { readingList } from "@/db/schema"
import { getCurrentUser } from "../services/session"
import { generateToken, markAsRead } from "../actions/me"

const MeContent = async () => {
  const user = await getCurrentUser()

  if (!user) {
    redirect("/login")
  }

  const entries = await db.query.readingList.findMany({
    where: eq(readingList.userId, user.id),
    with: {
      blog: true,
    },
  })

  const unreadEntries = entries.filter((entry) => !entry.read)
  const readEntries = entries.filter((entry) => entry.read)

  return (
    <div className="space-y-8">
      <section data-testid="user-profile" className="border rounded p-6">
        <h2 className="text-2xl font-bold mb-2">My Profile</h2>
        <p data-testid="user-name" className="text-gray-700">
          Name: <span className="font-medium">{user.name}</span>
        </p>
        <p data-testid="user-username" className="text-gray-700">
          Username: <span className="font-medium">{user.username}</span>
        </p>
      </section>

      <section
        data-testid="api-token-section"
        className="border rounded p-6 space-y-4"
      >
        <h3 className="text-xl font-semibold">API Token</h3>
        {user.token ? (
          <p data-testid="token-display" className="text-sm text-gray-700">
            Token:{" "}
            <code
              data-testid="api-token"
              className="bg-gray-100 px-2 py-1 rounded font-mono"
            >
              {user.token}
            </code>
          </p>
        ) : (
          <p data-testid="no-token-message" className="text-gray-600 text-sm">
            No API token generated yet.
          </p>
        )}
        <form action={generateToken}>
          <button
            type="submit"
            data-testid="generate-token-button"
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm font-medium"
          >
            {user.token ? "Regenerate token" : "Generate token"}
          </button>
        </form>
      </section>

      <section
        data-testid="reading-list-section"
        className="border rounded p-6 space-y-6"
      >
        <h3 className="text-xl font-semibold">Reading List</h3>
        {entries.length === 0 ? (
          <p data-testid="empty-reading-list" className="text-gray-600">
            Your reading list is empty.
          </p>
        ) : (
          <>
            <div data-testid="unread-section" className="space-y-3">
              <h4 className="text-lg font-medium">Unread</h4>
              {unreadEntries.length === 0 ? (
                <p data-testid="no-unread-blogs" className="text-gray-500">
                  No unread blogs.
                </p>
              ) : (
                <ul className="space-y-2">
                  {unreadEntries.map((entry) => (
                    <li
                      key={entry.id}
                      className="border rounded p-3 flex items-center justify-between"
                    >
                      <div>
                        <Link
                          href={`/blogs/${entry.blog.id}`}
                          className="text-blue-600 hover:underline font-medium"
                        >
                          {entry.blog.title}
                        </Link>{" "}
                        <span className="text-sm text-gray-600">
                          by {entry.blog.author}
                        </span>
                      </div>
                      <form action={markAsRead}>
                        <input type="hidden" name="id" value={entry.id} />
                        <button
                          type="submit"
                          data-testid={`mark-read-${entry.id}`}
                          className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-sm"
                        >
                          mark as read
                        </button>
                      </form>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div data-testid="read-section" className="space-y-3">
              <h4 className="text-lg font-medium">Read</h4>
              {readEntries.length === 0 ? (
                <p className="text-gray-500">No read blogs yet.</p>
              ) : (
                <ul className="space-y-2">
                  {readEntries.map((entry) => (
                    <li key={entry.id} className="border rounded p-3">
                      <Link
                        href={`/blogs/${entry.blog.id}`}
                        className="text-blue-600 hover:underline font-medium"
                      >
                        {entry.blog.title}
                      </Link>{" "}
                      <span className="text-sm text-gray-600">
                        by {entry.blog.author}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </>
        )}
      </section>
    </div>
  )
}

export default function MePage() {
  return (
    <Suspense fallback={<p className="text-gray-500">Loading profile...</p>}>
      <MeContent />
    </Suspense>
  )
}
