// Lets Node resolve the extensionless imports that Next.js accepts.
import { register } from "node:module";

register("./resolve.mjs", import.meta.url);
