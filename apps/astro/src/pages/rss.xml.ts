import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { getWriting } from "../lib/content";

export async function GET(context: APIContext) {
  const writing = await getWriting();
  return rss({
    title: "Nils Lockean",
    description: "Writing by Nils Lockean on software, product and engineering leadership.",
    site: context.site!,
    items: writing.map((article) => ({
      title: article.data.title,
      description: article.data.description,
      pubDate: new Date(`${article.data.date}T00:00:00Z`),
      link: `/writing/${article.id}/`,
    })),
  });
}
