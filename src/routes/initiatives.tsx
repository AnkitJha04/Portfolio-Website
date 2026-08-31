import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { ExpandableCardGrid } from "@/components/ExpandableCard";
import { initiatives } from "@/data/portfolio";

export const Route = createFileRoute("/initiatives")({
  head: () => ({
    meta: [
      { title: "Initiatives & Workshops — Ankit Jha" },
      {
        name: "description",
        content:
          "Workshops conducted by Ankit Jha on ESP32 drones, microcontrollers, computer vision with OpenCV and MediaPipe, and robotic arm control.",
      },
      { property: "og:title", content: "Initiatives — Ankit Jha" },
      {
        property: "og:description",
        content:
          "Hands-on workshops on drones, microcontrollers, computer vision and robotic arms.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Initiatives,
});

function Initiatives() {
  return (
    <PageShell
      eyebrow="Initiatives / 06"
      title="Workshops Conducted"
      intro="Teaching sessions run in-college and externally — click any card to expand the full brief."
    >
      <ExpandableCardGrid
        items={initiatives.map((i) => ({
          id: i.id,
          title: i.title,
          meta: "Workshop",
          oneLiner: i.oneLiner,
          detail: i.detail,
          tags: i.tags,
          image: i.image,
        }))}
        className="grid gap-6 md:grid-cols-2 xl:grid-cols-3"
      />
    </PageShell>
  );
}
