import type { NavTab } from "@/types/navigation";

export const navData: NavTab[] = [
  {
    id: "product",
    title: "Product",
    dropdown: [
      {
        category: "Platform",
        items: [
          {
            label: "Overview",
            href: "/product",
            description: "Explore the platform",
          },
          {
            label: "Features",
            href: "/features",
            description: "Powerful capabilities",
          },
          {
            label: "Integrations",
            href: "/integrations",
          },
          {
            label: "API",
            href: "/api",
            badge: "New",
          },
        ],
      },
      {
        category: "Solutions",
        items: [
          {
            label: "Automation",
            href: "/automation",
          },
          {
            label: "Analytics",
            href: "/analytics",
          },
          {
            label: "Security",
            href: "/security",
          },
        ],
      },
    ],
  },

  {
    id: "solutions",
    title: "Solutions",
    dropdown: [
      {
        category: "By Team",
        items: [
          {
            label: "Engineering",
            href: "/solutions/engineering",
          },
          {
            label: "Marketing",
            href: "/solutions/marketing",
          },
          {
            label: "Sales",
            href: "/solutions/sales",
          },
          {
            label: "Support",
            href: "/solutions/support",
          },
        ],
      },
      {
        category: "By Industry",
        items: [
          {
            label: "Healthcare",
            href: "/industries/healthcare",
          },
          {
            label: "Finance",
            href: "/industries/finance",
          },
          {
            label: "Education",
            href: "/industries/education",
          },
        ],
      },
    ],
  },

  {
    id: "resources",
    title: "Resources",
    dropdown: [
      {
        category: "Learn",
        items: [
          {
            label: "Documentation",
            href: "/docs",
          },
          {
            label: "Blog",
            href: "/blog",
          },
          {
            label: "Help Center",
            href: "/help",
          },
          {
            label: "Community",
            href: "/community",
          },
        ],
      },
    ],
  },

  {
    id: "pricing",
    title: "Pricing",
    href: "/pricing",
  },

  {
    id: "company",
    title: "Company",
    dropdown: [
      {
        category: "About",
        items: [
          {
            label: "About Us",
            href: "/about",
          },
          {
            label: "Careers",
            href: "/careers",
          },
          {
            label: "Contact",
            href: "/contact",
          },
        ],
      },
    ],
  },
];
