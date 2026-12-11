import Link from "next/link";

const blogPosts=[
    {
        id: 1,
        title: "Blog Post 1",
        content: "Content 1"
    },
    {
        id: 2,
        title: "Blog Post 2",
        content: "Content 2"
    },
    {
        id: 3,
        title: "Blog Post 3",
        content: "Content 3"
    }
]

export default function BlogPage() {
    return (
        <main>
            <h1>Blog Page</h1>
            <ul>
              {blogPosts.map((blog)=> (
                <li key={blog.id}>
                  <Link href={`/blog/${blog.id}`}>{blog.title}</Link>
                </li>
              ))}

            </ul>
        </main>
    );
}