import { getAllBlogPosts } from "@/lib/blog/loader";
import { buildSearchIndex } from "@/lib/blog/search-index";

export const dynamic = "force-static";

export function GET() {
  return Response.json(buildSearchIndex(getAllBlogPosts()), {
    headers: {
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
  });
}
