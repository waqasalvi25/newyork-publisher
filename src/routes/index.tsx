import { createFileRoute } from "@tanstack/react-router";
import { Home } from "@/pages/Home";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "New York's Best Publisher — Amazon Publishing, Ghostwriting & Book Design" },
      { name: "description", content: "Hire the best book publisher in New York. Amazon publishing, ghostwriting, book cover design, eBook writing, marketing and author websites." },
      { property: "og:title", content: "New York's Best Publisher" },
      { property: "og:description", content: "Premium book publishing, ghostwriting, cover design and marketing for authors." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});
