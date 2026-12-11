export interface StackFilter {
  id: string;
  label: string;
}

export const stackFilters: StackFilter[] = [
  { id: "all", label: "All" },
  { id: "php", label: "PHP" },
  { id: "laravel", label: "Laravel" },
  { id: "codeigniter", label: "CodeIgniter" },
  { id: "express", label: "Express.js" },
  { id: "mysql", label: "MySQL" },
  { id: "rest api", label: "REST API" },
  { id: "javascript", label: "JavaScript" },
  { id: "html", label: "HTML & CSS" },
  { id: "jquery", label: "jQuery" },
  { id: "wordpress", label: "WordPress" },
  { id: "git", label: "Git" },
];
