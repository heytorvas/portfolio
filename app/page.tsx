import { HomePage } from "@/app/components/home-page";
import { pageMetadata } from "@/lib/content/seo";

export const metadata = pageMetadata("pt", "home");

export default function Page() {
	return <HomePage locale="pt" />;
}
