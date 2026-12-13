import aboutJson from "@/public/api/about.json";
import type { About } from "@/lib/content/types";
import { assertAbout } from "@/lib/content/validate";

export const about = assertAbout(aboutJson as About);
