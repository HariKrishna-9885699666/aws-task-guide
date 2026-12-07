import type { UserSettings } from "@/lib/storage";
export const PROGRESS_STORAGE_KEY = "aws-task-guide:progress:v1";
export const SETTINGS_STORAGE_KEY = "aws-task-guide:settings:v1";
export const BACKUP_FILENAME_PREFIX = "aws-task-guide-progress";

export const VIEW_MODES = ["both", "console", "cli"] as const;
export const SHELL_MODES = ["posix", "powershell"] as const;
export const COMMON_AWS_REGIONS = [
  { value: "ap-south-1", label: "ap-south-1 (Asia Pacific - Mumbai)" },
  { value: "us-east-1", label: "us-east-1 (US East - N. Virginia)" },
  { value: "us-west-2", label: "us-west-2 (US West - Oregon)" },
  { value: "eu-west-1", label: "eu-west-1 (Europe - Ireland)" },
  { value: "eu-central-1", label: "eu-central-1 (Europe - Frankfurt)" },
  {
    value: "ap-southeast-1",
    label: "ap-southeast-1 (Asia Pacific - Singapore)",
  },
  { value: "ap-northeast-1", label: "ap-northeast-1 (Asia Pacific - Tokyo)" },
] as const;

export const DEFAULT_SETTINGS: UserSettings = {
  version: 1,
  region: "ap-south-1",
  accountId: "",
  prefix: "awsguide-",
  preferredView: "both",
  shell: "posix",
  showHintsByDefault: false,
};
