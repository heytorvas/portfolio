import educationsJson from "@/public/api/educations.json";
import type { Education } from "@/lib/content/types";
import { assertEducations } from "@/lib/content/validate";

export const educations = assertEducations(educationsJson as Education[]);
