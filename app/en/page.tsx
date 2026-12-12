import { HomePage } from "@/app/components/home-page";
import { pageMetadata } from "@/lib/content/seo";

export const metadata = pageMetadata("en", "home");

export default function Page() {
	return <HomePage locale="en" />;
}
