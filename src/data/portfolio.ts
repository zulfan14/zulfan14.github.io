export interface Project {
  id: string;
  title: string;
  category: string;
  shortCategory: string;
  description: string;
  image: string;
  stack: string[];
  tags: string[];
  featured?: boolean;
  architectureNotes?: string;
  url?: string;
}

export const projects: Project[] = [
  {
    id: "simrs",
    title: "SIMRS KLIKMEDIC",
    category: "Hospital Management System",
    shortCategory: "Hospital System",
    description:
      "Integrated hospital information system supporting clinical operations, patient registration, billing, and multi-unit reporting across healthcare workflows.",
    image: "/img/portfolio/simrs.png",
    stack: ["php", "laravel", "mysql"],
    tags: ["PHP", "Laravel", "MySQL"],
    featured: true,
    architectureNotes:
      "Backend Architecture · Multi-module REST APIs, relational patient & billing schema, query optimization.",
  },
  {
    id: "soya",
    title: "Soya Prima Solusi",
    category: "Inventory & Sales Dashboard",
    shortCategory: "Inventory & Sales",
    description:
      "Operational dashboard built for tracking inventory stock levels, distribution orders, and real-time sales analytics with clean backend APIs.",
    image: "/img/portfolio/soya.png",
    stack: ["php", "rest api", "mysql"],
    tags: ["REST API", "MySQL"],
    featured: true,
    architectureNotes:
      "Backend & API · Real-time stock aggregation endpoints, sales reporting pipelines, role-based access.",
  },
  {
    id: "silapan",
    title: "SILAPAN",
    category: "Web Development",
    shortCategory: "Web Development",
    description:
      "Web platform for regional service management and structured operational reporting.",
    image: "/img/portfolio/silapan.png",
    stack: ["php", "codeigniter", "mysql", "javascript"],
    tags: ["PHP", "CodeIgniter", "MySQL", "JavaScript"],
    url: "https://silapanacehjaya.co.id/",
  },
  {
    id: "sipenmasing",
    title: "SIPENMASING",
    category: "Web Development",
    shortCategory: "Web Development",
    description:
      "University information system built for academic admissions and institutional workflows.",
    image: "/img/portfolio/sipenmasing.png",
    stack: ["php", "laravel", "mysql"],
    tags: ["PHP", "Laravel", "MySQL"],
    url: "https://sipenmasing.uui.ac.id/",
  },
  {
    id: "lapor",
    title: "Lapor UUI",
    category: "Web Development",
    shortCategory: "Web Development",
    description:
      "Campus reporting portal enabling transparent issue submission and resolution tracking.",
    image: "/img/portfolio/lapor.png",
    stack: ["php", "javascript", "mysql"],
    tags: ["PHP", "JavaScript", "MySQL"],
    url: "https://lapor.uui.ac.id/",
  },
];
