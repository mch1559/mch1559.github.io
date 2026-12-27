import rss from "@astrojs/rss";
import { getCollection } from "astro:content";
import { profile } from "@/data/profile";
import type { APIContext } from "astro";

export async function GET(context: APIContext) {
  const posts = (await getCollection("writing", ({ data }) => !data.draft)).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );

  return rss({
    title: `${profile.nameZh} · ${profile.shortName} (6GR Notes)`,
    description:
      "3GPP RAN1 standardization, 5G-A/6G physical layer essays, and interactive wireless labs.",
    site: context.site ?? profile.siteUrl,
    items: posts.map(post => ({
      title: post.data.title,
      pubDate: post.data.pubDate,
      description: post.data.description,
      link: `/writing/${post.id.replace(/^(zh|en)\//, "")}/`,
    })),
  });
}
