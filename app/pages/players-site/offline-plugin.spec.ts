import { describe, expect, it } from "vitest";
import { workerText } from "./offline-plugin.js";

const files = [
  { name: "index.html", content: "<p>" },
  { name: "assets/a.js", content: "1" },
];
const version = (text: string) => /VERSION = "(\w+)"/.exec(text)?.[1];

describe("workerText", () => {
  it("lists every built file relative to the worker, the page as its folder", () => {
    expect(workerText(files, "code")).toContain('FILES = ["./assets/a.js","./"];\ncode');
  });

  it("changes version when a file's content changes, not when the order does", () => {
    const was = version(workerText(files, "code"));
    expect(version(workerText([...files].reverse(), "code"))).toBe(was);
    expect(version(workerText([files[0], { ...files[1], content: "2" }], "code"))).not.toBe(was);
  });
});
