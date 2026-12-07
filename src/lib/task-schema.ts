import { z } from "zod";
import { CATEGORIES, DIFFICULTIES, COST_LABELS } from "@/config/tasks";
export { CATEGORIES, DIFFICULTIES, COST_LABELS } from "@/config/tasks";

export const TaskInputSchema = z.object({
  placeholder: z.string().min(1),
  description: z.string().min(1),
  sampleValue: z.string().min(1),
  settingKey: z.enum(["region", "accountId", "prefix"]).optional(),
});

export const CommonErrorSchema = z.object({
  message: z.string().min(1),
  cause: z.string().min(1),
  fix: z.string().min(1),
});

export const StepSchema = z.object({
  id: z
    .string()
    .min(1)
    .regex(/^[a-z0-9-]+$/, "Step id must be URL-safe kebab-case"),
  title: z.string().min(1),
  whatThisDoes: z.string().min(1),
  whyItMatters: z.string().min(1),
  consolePath: z.array(z.string().min(1)).min(1),
  consoleInstructions: z.array(z.string().min(1)).min(1),
  consoleLink: z.string().url(),
  cliCommand: z.string().min(1),
  cliCommandPowerShell: z.string().min(1).optional(),
  expectedResult: z.object({
    console: z.string().min(1),
    cli: z.string().min(1),
  }),
  hint: z.string().min(1),
  commonError: CommonErrorSchema,
  costNote: z.string().min(1).optional(),
  isDestructive: z.boolean().optional(),
  placeholdersUsed: z.array(z.string()).default([]),
});

export const CleanupItemSchema = z.object({
  id: z.string().min(1),
  resource: z.string().min(1),
  description: z.string().min(1),
  cliCommand: z.string().min(1),
  cliCommandPowerShell: z.string().min(1).optional(),
  consolePath: z.array(z.string().min(1)).min(1),
  consoleVerify: z.string().min(1),
});

export const PrerequisiteSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  linkUrl: z.string().url().optional(),
  linkText: z.string().optional(),
});

export const InterviewSummarySchema = z.object({
  oneLiner: z.string().min(1),
  flowSteps: z.array(z.string().min(1)).min(1),
  keyTalkingPoints: z.array(z.string().min(1)).min(1),
});

export const TaskSchema = z
  .object({
    id: z
      .string()
      .min(1)
      .regex(/^[a-z0-9-]+$/, "Task id must be URL-safe kebab-case"),
    order: z.number().int().positive(),
    title: z.string().min(1),
    category: z.enum(CATEGORIES),
    goal: z.string().min(1),
    whatYouWillBuild: z.string().min(1),
    difficulty: z.enum(DIFFICULTIES),
    estimatedMinutes: z.number().int().positive(),
    costLabel: z.enum(COST_LABELS),
    costNote: z.string().min(1).optional(),
    services: z.array(z.string().min(1)).min(1),
    prerequisites: z.array(PrerequisiteSchema).min(1),
    inputs: z.array(TaskInputSchema).default([]),
    steps: z.array(StepSchema).min(1),
    cleanup: z.array(CleanupItemSchema).min(1),
    interviewSummary: InterviewSummarySchema.optional(),
    lastVerified: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, "lastVerified must be YYYY-MM-DD"),
  })
  .superRefine((task, ctx) => {
    if (task.costLabel === "May cost money" && !task.costNote) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'costNote is required when costLabel is "May cost money"',
        path: ["costNote"],
      });
    }
    const stepIds = new Set<string>();
    for (const step of task.steps) {
      if (stepIds.has(step.id)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: `Duplicate step id "${step.id}" in task "${task.id}"`,
          path: ["steps"],
        });
      }
      stepIds.add(step.id);
    }
  });

export type Category = (typeof CATEGORIES)[number];
export type Difficulty = (typeof DIFFICULTIES)[number];
export type CostLabel = (typeof COST_LABELS)[number];
export type TaskInput = z.infer<typeof TaskInputSchema>;
export type TaskStep = z.infer<typeof StepSchema>;
export type CleanupItem = z.infer<typeof CleanupItemSchema>;
export type Prerequisite = z.infer<typeof PrerequisiteSchema>;
export type Task = z.infer<typeof TaskSchema>;
