// The signed Meet-P APK is stored base64-encoded in the repo (binary files
// cannot go through the snapshot push used for this site). Decode it into
// public/ before every build so /meet-p.apk is served as a direct download.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const b64 = readFileSync(join(root, "downloads", "meet-p.apk.b64"), "utf8");
mkdirSync(join(root, "public"), { recursive: true });
writeFileSync(join(root, "public", "meet-p.apk"), Buffer.from(b64, "base64"));
console.log("meet-p.apk decoded to public/");
