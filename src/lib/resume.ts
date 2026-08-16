import fs from "node:fs";
import path from "node:path";

export const resumeHref = "/resume.pdf";

export function hasResume(): boolean {
  return fs.existsSync(path.join(process.cwd(), "public", "resume.pdf"));
}
