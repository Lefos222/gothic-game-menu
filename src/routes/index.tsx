import { createFileRoute } from "@tanstack/react-router";
import { GameMenu } from "@/components/game-menu";
import { innSceneUrl } from "@/lib/dawn-assets";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "DAWN PATH — Gothic Game Menu" },
      {
        name: "description",
        content: "Navigate the eternal night through Dawn Path's animated gothic game menu.",
      },
      { property: "og:title", content: "DAWN PATH — Gothic Game Menu" },
      {
        property: "og:description",
        content: "A compact, energetic navigation menu for the world of Dawn Path.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: innSceneUrl },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: innSceneUrl },
    ],
  }),
  component: GameMenu,
});
