export type WorkItem = {
  id: string;
  title: string;
  org?: string;
  href?: string;
  tags: string[];
  collaborators?: { name: string; href?: string }[];
};

export const workTags = ["All", "Client", "Product", "Design Systems", "Web"] as const;

export const work: WorkItem[] = [
  {
    id: "case-study-1",
    org: "Client",
    title: "Commerce checkout redesign",
    tags: ["Client", "Product", "Web"],
    collaborators: [{ name: "Collaborator Name", href: "https://example.com" }],
  },
  {
    id: "case-study-2",
    org: "Product",
    title: "Design system foundations + tokens",
    tags: ["Product", "Design Systems"],
  },
  {
    id: "case-study-3",
    org: "Web",
    title: "Marketing site refresh",
    tags: ["Web", "Client"],
  },
];

