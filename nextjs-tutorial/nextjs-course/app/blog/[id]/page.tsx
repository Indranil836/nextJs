interface BlogPageProps {
  params: Promise<{
    id: string;
  }>;
}

const blogData: Record<string, { id: number; title: string; content: string }> = {
  "1": {
    id: 1,
    title: "Blog Post 1",
    content: "How to learn Next.js: Next.js is a React framework.",
  },
  "2": {
    id: 2,
    title: "Blog Post 2",
    content: "App Router makes file-based and dynamic routing simple.",
  },
  "3": {
    id: 3,
    title: "Blog Post 3",
    content: "Use await params to read dynamic URL segments.",
  },
};

export default async function BlogPageDetails({ params }: BlogPageProps) {
  const { id } = await params;
  const blog = blogData[id];

  if (!blog) {
    return (
      <main>
        <h1>Not found</h1>
      </main>
    );
  }

  return (
    <main>
      <h1>{blog.title}</h1>
      <p>{blog.content}</p>
      <p>Post ID: {blog.id}</p>
    </main>
  );
}
