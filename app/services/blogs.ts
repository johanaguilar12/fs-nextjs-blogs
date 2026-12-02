export type Blog = {
  id: number
  title: string
  author: string
  url: string
  likes: number
}

const blogs: Blog[] = [
  {
    id: 1,
    title: "Next.js utilizes React Server Components",
    author: "Dan Abramov",
    url: "https://react.dev/reference/rsc/server-components",
    likes: 5,
  },
  {
    id: 2,
    title: "App Router and File-System Routing",
    author: "Matti Luukkainen",
    url: "https://nextjs.org/docs/app",
    likes: 3,
  },
  {
    id: 3,
    title: "Server Actions and Mutations",
    author: "Lee Robinson",
    url: "https://nextjs.org/docs/app/building-your-application/data-fetching/server-actions-and-mutations",
    likes: 8,
  },
]

let nextId = 4

export const getBlogs = () => {
  return blogs
}

export const getBlogById = (id: number) => {
  return blogs.find((blog) => blog.id === id)
}

export const addBlog = (title: string, author: string, url: string) => {
  blogs.push({
    id: nextId++,
    title,
    author,
    url,
    likes: 0,
  })
}

export const likeBlog = (id: number) => {
  const blog = blogs.find((b) => b.id === id)
  if (blog) {
    blog.likes += 1
  }
}
