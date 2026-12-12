import { ContactView } from "@/app/components/contact-view";
import { pageMetadata } from "@/lib/content/seo";

export const metadata = pageMetadata("en", "contact");

export default function Page() {
	return <ContactView locale="en" />;
}
