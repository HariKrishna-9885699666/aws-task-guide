import type { Category, CostLabel, Difficulty } from "@/lib/task-schema";
import {
  Activity,
  Cpu,
  HardDrive,
  Mail,
  Network,
  Shield,
  Trash2,
  type LucideIcon,
} from "lucide-react";

export const DIFFICULTY_STYLES: Record<Difficulty, string> = {
  Beginner: "text-slate-400",
  Intermediate: "text-slate-400",
  Advanced: "text-slate-400",
};
export const COST_STYLES: Record<CostLabel, string> = {
  Free: "text-slate-400",
  "Free tier eligible": "text-slate-400",
  "May cost money": "text-amber-300",
};
export const CATEGORY_ICONS: Record<Category, LucideIcon> = {
  Storage: HardDrive,
  Compute: Cpu,
  Networking: Network,
  Security: Shield,
  Messaging: Mail,
  Monitoring: Activity,
  "Cost Cleanup": Trash2,
};
