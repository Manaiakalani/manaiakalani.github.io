import type { Metadata } from "next";

// The projects page itself is a client component, so its metadata lives here.
export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore Maximilian Stein's open-source projects — community tools, developer experience apps and experiments built with Next.js, React and TypeScript.",
  alternates: { canonical: "/projects/" },
};

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
