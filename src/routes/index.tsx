import { createFileRoute } from "@tanstack/react-router";
import Saponifie from "@/components/Saponifie";

export const Route = createFileRoute("/")({
  component: Saponifie,
  head: () => ({
    meta: [
      { title: "Saponifié — Bespoke Luxury Soaps, Handcrafted For You" },
      {
        name: "description",
        content:
          "Saponifié crafts bespoke, chemical-free luxury soap bars. Build your custom blend of base oil, scent, and exfoliant — delivered in small batches.",
      },
      { property: "og:title", content: "Saponifié — Bespoke Luxury Soaps" },
      {
        property: "og:description",
        content: "Handcrafted, chemical-free, personalized to perfection.",
      },
    ],
  }),
});
