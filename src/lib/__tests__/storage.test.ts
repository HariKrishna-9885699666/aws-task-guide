import { describe, expect, it } from "vitest";
import {
  DEFAULT_SETTINGS,
  applySettingsToCommand,
  extractPlaceholders,
  isDestructiveCommand,
  parseProgress,
  parseSettings,
} from "../storage";

describe("Storage & placeholder helpers", () => {
  it("falls back safely on missing or corrupted progress JSON", () => {
    expect(parseProgress(null)).toEqual({ version: 1, tasks: {} });
    expect(parseProgress("{bad json")).toEqual({ version: 1, tasks: {} });
    expect(parseProgress(JSON.stringify({ version: 99 }))).toEqual({
      version: 1,
      tasks: {},
    });
  });

  it("sanitizes settings and defaults region to ap-south-1", () => {
    const parsed = parseSettings(
      JSON.stringify({
        region: "us-east-1",
        accountId: "1234-5678-9012-extra",
        prefix: "My_App-1!",
        preferredView: "cli",
      }),
    );
    expect(parsed.region).toBe("us-east-1");
    expect(parsed.accountId).toBe("123456789012");
    expect(parsed.prefix).toBe("myapp-1");
    expect(parsed.preferredView).toBe("cli");

    expect(parseSettings(null).region).toBe("ap-south-1");
  });

  it("rejects arrays and invalid nested progress instead of treating them as a backup", () => {
    for (const tasks of [
      [],
      { demo: { steps: { first: { status: "bogus" } } } },
      { demo: { cleanup: { bucket: "false" } } },
    ]) {
      expect(parseProgress(JSON.stringify({ version: 1, tasks }))).toEqual({
        version: 1,
        tasks: {},
      });
    }
  });

  it("keeps version 1 backups with optional checklist maps compatible", () => {
    expect(
      parseProgress(
        JSON.stringify({
          version: 1,
          tasks: {
            demo: {
              steps: {
                first: {
                  status: "done",
                  completedAt: "2026-12-07T00:00:00.000Z",
                },
              },
            },
          },
        }),
      ),
    ).toEqual({
      version: 1,
      tasks: {
        demo: {
          steps: {
            first: { status: "done", completedAt: "2026-12-07T00:00:00.000Z" },
          },
          prerequisites: {},
          cleanup: {},
        },
      },
    });
  });

  it("does not enable hints from a truthy non-boolean setting", () => {
    expect(
      parseSettings('{"showHintsByDefault":"false"}').showHintsByDefault,
    ).toBe(false);
  });

  it("substitutes region, prefix, and accountId placeholders into CLI commands", () => {
    const cmd =
      "aws sqs send-message --queue-url https://sqs.<region>.amazonaws.com/<account-id>/<prefix>demo-queue";
    const resolved = applySettingsToCommand(cmd, {
      ...DEFAULT_SETTINGS,
      region: "ap-south-1",
      accountId: "123456789012",
      prefix: "hari-",
    });
    expect(resolved).toBe(
      "aws sqs send-message --queue-url https://sqs.ap-south-1.amazonaws.com/123456789012/hari-demo-queue",
    );
    expect(extractPlaceholders(resolved)).toEqual([]);
  });

  it("detects destructive AWS CLI commands", () => {
    expect(isDestructiveCommand("aws s3 rb s3://my-bucket --force")).toBe(true);
    expect(isDestructiveCommand("aws iam delete-user --user-name test")).toBe(
      true,
    );
    expect(isDestructiveCommand("aws s3 ls s3://my-bucket/")).toBe(false);
  });
});
