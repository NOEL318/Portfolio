export type RoleMeta = {
  period: string;
  company: string;
  color: "pink" | "purple" | "cyan";
};

export const experienceMeta: RoleMeta[] = [
  { period: "2025 — now", company: "Accurate Media", color: "pink" },
  { period: "2025",       company: "Banco Azteca",   color: "purple" },
  { period: "2023",       company: "Banco Azteca",   color: "cyan" },
];
