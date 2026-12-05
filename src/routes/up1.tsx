import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/up1")({
  head: () => ({
    meta: [
      { title: "Grok Rewards - Special Offer" },
      {
        name: "description",
        content: "Special offer for Grok Rewards members.",
      },
      { property: "og:title", content: "Grok Rewards - Special Offer" },
      {
        property: "og:description",
        content: "Special offer for Grok Rewards members.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: UpsellPage,
});

function UpsellPage() {
  const [search, setSearch] = useState(() => {
    if (typeof window !== "undefined") {
      return window.location.search || "";
    }
    return "";
  });

  useEffect(() => {
    if (typeof window !== "undefined" && window.location.search && window.location.search !== search) {
      setSearch(window.location.search);
    }
  }, [search]);

  return (
    <iframe
      src={`/sp/up1/index.html${search}`}
      title="Oferta Especial"
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        border: "none",
      }}
    />
  );
}

