import fs from "node:fs";
import path from "node:path";
import { BASE } from "@/data/site";

// Runs at build time only. Looks for self-hosted encodes in /public/videos,
// named by Vimeo ID (see scripts/encode-videos.sh):
//   <id>-480.mp4   <id>-720.mp4   <id>.jpg (poster)
export type LocalMedia = { v480?: string; v720?: string; poster?: string };

const dir = path.join(process.cwd(), "public", "videos");

export function localMedia(id: string | null): LocalMedia {
  if (!id) return {};
  const has = (f: string) => fs.existsSync(path.join(dir, f));
  const m: LocalMedia = {};
  if (has(`${id}-480.mp4`)) m.v480 = `${BASE}/videos/${id}-480.mp4`;
  if (has(`${id}-720.mp4`)) m.v720 = `${BASE}/videos/${id}-720.mp4`;
  if (has(`${id}.jpg`)) m.poster = `${BASE}/videos/${id}.jpg`;
  return m;
}
