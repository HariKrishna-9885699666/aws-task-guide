import type { Category, CostLabel, Difficulty } from "@/lib/task-schema";
import {
  CATEGORY_ICONS,
  COST_STYLES,
  DIFFICULTY_STYLES,
} from "@/config/badges";

export function DifficultyBadge({ difficulty }: { difficulty: Difficulty }) {
  return (
    <span className={`text-xs ${DIFFICULTY_STYLES[difficulty]}`}>
      {difficulty}
    </span>
  );
}
export function CostBadge({ costLabel }: { costLabel: CostLabel }) {
  return (
    <span className={`text-xs ${COST_STYLES[costLabel]}`}>{costLabel}</span>
  );
}
export function CategoryIcon({
  category,
  className = "h-4 w-4",
}: {
  category: Category;
  className?: string;
}) {
  const Icon = CATEGORY_ICONS[category];
  return <Icon className={className} aria-hidden="true" />;
}
