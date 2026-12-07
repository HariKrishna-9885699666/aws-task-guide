import { z } from "zod";
import { DEFAULT_SETTINGS, SHELL_MODES, VIEW_MODES } from "@/config/settings";
export { DEFAULT_SETTINGS, COMMON_AWS_REGIONS } from "@/config/settings";
export { PROGRESS_STORAGE_KEY, SETTINGS_STORAGE_KEY } from "@/config/settings";

export type ViewMode = "both" | "console" | "cli";
export type ShellMode = "posix" | "powershell";
export type StepStatus = "not_started" | "done";

export interface StepProgress {
  status: StepStatus;
  completedAt?: string;
}

export interface TaskProgress {
  steps: Record<string, StepProgress>;
  prerequisites: Record<string, boolean>;
  cleanup: Record<string, boolean>;
  cleanedUpAt?: string;
}

export interface LastVisited {
  taskId: string;
  stepId?: string;
  visitedAt: string;
}

export interface ProgressState {
  version: 1;
  tasks: Record<string, TaskProgress>;
  lastVisited?: LastVisited;
}

export interface UserSettings {
  version: 1;
  region: string;
  accountId: string;
  prefix: string;
  preferredView: ViewMode;
  shell: ShellMode;
  showHintsByDefault: boolean;
}

export const ProgressSchema = z.object({
  version: z.literal(1),
  tasks: z.record(
    z.object({
      steps: z
        .record(
          z.object({
            status: z.enum(["not_started", "done"]),
            completedAt: z.string().datetime().optional(),
          }),
        )
        .default({}),
      prerequisites: z.record(z.boolean()).default({}),
      cleanup: z.record(z.boolean()).default({}),
      cleanedUpAt: z.string().datetime().optional(),
    }),
  ),
  lastVisited: z
    .object({
      taskId: z.string().min(1),
      stepId: z.string().optional(),
      visitedAt: z.string().datetime(),
    })
    .optional(),
});

const SettingsInputSchema = z.object({
  region: z.unknown().optional(),
  accountId: z.unknown().optional(),
  prefix: z.unknown().optional(),
  preferredView: z.unknown().optional(),
  shell: z.unknown().optional(),
  showHintsByDefault: z.unknown().optional(),
});

export function createEmptyProgress(): ProgressState {
  return {
    version: 1,
    tasks: {},
  };
}

export function createEmptyTaskProgress(): TaskProgress {
  return {
    steps: {},
    prerequisites: {},
    cleanup: {},
  };
}

export function parseProgress(raw: string | null): ProgressState {
  if (!raw) return createEmptyProgress();
  try {
    return ProgressSchema.parse(JSON.parse(raw));
  } catch {
    return createEmptyProgress();
  }
}

export function parseSettings(raw: string | null): UserSettings {
  if (!raw) return { ...DEFAULT_SETTINGS };
  try {
    const parsed = SettingsInputSchema.parse(JSON.parse(raw));
    return {
      version: 1,
      region:
        typeof parsed.region === "string" && parsed.region.trim().length > 0
          ? parsed.region.trim()
          : DEFAULT_SETTINGS.region,
      accountId:
        typeof parsed.accountId === "string"
          ? parsed.accountId.replace(/[^\d]/g, "").slice(0, 12)
          : "",
      prefix:
        typeof parsed.prefix === "string"
          ? parsed.prefix.replace(/[^a-z0-9-]/gi, "").toLowerCase()
          : DEFAULT_SETTINGS.prefix,
      preferredView:
        z.enum(VIEW_MODES).safeParse(parsed.preferredView).data ??
        DEFAULT_SETTINGS.preferredView,
      shell:
        z.enum(SHELL_MODES).safeParse(parsed.shell).data ??
        DEFAULT_SETTINGS.shell,
      showHintsByDefault:
        typeof parsed.showHintsByDefault === "boolean"
          ? parsed.showHintsByDefault
          : false,
    };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export function applySettingsToCommand(
  command: string,
  settings: UserSettings,
): string {
  let result = command;
  if (settings.region) {
    result = result.replaceAll("<region>", settings.region);
  }
  if (settings.accountId) {
    result = result.replaceAll("<account-id>", settings.accountId);
  }
  if (settings.prefix) {
    result = result.replaceAll("<prefix>", settings.prefix);
  }
  return result;
}

const DESTRUCTIVE_PATTERN =
  /\b(delete-[a-z0-9-]+|terminate-[a-z0-9-]+|purge-[a-z0-9-]+|s3\s+rb|s3\s+rm|remove-[a-z0-9-]+|detach-[a-z0-9-]+)\b/i;

export function isDestructiveCommand(command: string): boolean {
  return DESTRUCTIVE_PATTERN.test(command);
}

export function extractPlaceholders(text: string): string[] {
  const matches = text.match(/<[a-z0-9-]+>/gi) ?? [];
  return Array.from(new Set(matches));
}
