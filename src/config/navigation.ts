import { Brain, Compass, Settings, type LucideIcon } from "lucide-react";

interface NavigationItem {
  href: string;
  label: string;
  icon: LucideIcon;
  matchPrefixes: readonly string[];
}
export const NAVIGATION: readonly NavigationItem[] = [
  {
    href: "/",
    label: "Task Catalog",
    icon: Compass,
    matchPrefixes: ["/tasks"],
  },
  {
    href: "/cheat-sheet/",
    label: "Interview Prep",
    icon: Brain,
    matchPrefixes: ["/cheat-sheet"],
  },
  {
    href: "/settings/",
    label: "Settings",
    icon: Settings,
    matchPrefixes: ["/settings"],
  },
];
