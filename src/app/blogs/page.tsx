import Header from "@/components/header";
import BlogCard from "@/components/blog-card";
import { getAllBlogPosts } from "./actions";

export default async function Blogs() {
  const blogPosts = await getAllBlogPosts();

  const formattedPosts = blogPosts.map((post) => ({
    title: post.title,
    description: post.description,
    date: new Date(post.publish_date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    }),
    slug: post.slug,
  }));

  return (
    <div className="min-h-screen flex items-start lg:items-center justify-center p-0 md:p-4">
      <div className="w-full min-h-screen md:min-h-0 lg:h-[700px] md:w-[1000px] md:max-w-[1000px] bg-background dark:bg-secondary-background overflow-hidden md:border-4 md:border-border md:shadow-[10px_10px_0_0_#000] md:rounded-[5px]">
        <div className="h-full w-full max-w-6xl mx-auto px-4 md:px-12">
          <div className="flex flex-col h-full">
            <Header />
            <div className="flex-1 pt-8 md:pt-10 pb-10 flex flex-col">
              <div className="max-w-4xl mx-auto px-4 md:px-8 w-full">
                <div className="mb-8">
                  <h1 className="text-3xl font-bold text-foreground mb-2">
                    Blogs
                  </h1>
                  <p className="text-foreground/70">
                    Here are some of my latest thoughts and tutorials.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full mb-12">
                  {formattedPosts.map((post, index) => (
                    <BlogCard
                      key={index}
                      title={post.title}
                      description={post.description}
                      date={post.date}
                      slug={post.slug}
                    />
                  ))}
                </div>

                {formattedPosts.length === 0 && (
                  <div className="text-center text-foreground/70">
                    No blog posts found. Make sure you&apos;ve run the seed SQL
                    script.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
