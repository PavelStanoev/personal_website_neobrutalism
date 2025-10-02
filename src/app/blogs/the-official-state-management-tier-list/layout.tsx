import Header from "@/components/header";
import BlogMetadata from "@/components/blog-metadata";
import { getBlogPost } from "../actions";

export default async function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const blogPost = await getBlogPost("the-official-state-management-tier-list");

  return (
    <div className="min-h-screen flex items-start lg:items-start justify-center p-0 md:p-4 lg:p-0">
      <div className="w-full min-h-screen md:min-h-0 lg:min-h-screen md:w-[1000px] md:max-w-[1000px] lg:w-full lg:max-w-none bg-background dark:bg-secondary-background overflow-hidden md:border-4 md:border-border md:shadow-[10px_10px_0_0_#000] md:rounded-[5px] lg:border-0 lg:shadow-none lg:rounded-none">
        <div className="h-full w-full max-w-6xl mx-auto px-4 md:px-12">
          <div className="flex flex-col h-full">
            <Header />
            <div className="flex-1 pt-8 md:pt-10 pb-10 overflow-y-auto">
              <div className="max-w-4xl mx-auto px-4 md:px-8 w-full">
                {blogPost ? (
                  <BlogMetadata
                    slug={blogPost.slug}
                    title={blogPost.title}
                    author={blogPost.author}
                    publishDate={blogPost.publish_date}
                    readTime={blogPost.read_time || "12 min read"}
                    views={blogPost.views}
                    tags={blogPost.tags || []}
                    lastUpdated={blogPost.last_updated}
                  />
                ) : (
                  <div className="text-center text-foreground/70 py-8">
                    Blog post not found
                  </div>
                )}
                <div className="prose prose-lg max-w-none">{children}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
