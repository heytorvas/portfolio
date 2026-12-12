import { ContactView } from "@/app/components/contact-view";
import { pageMetadata } from "@/lib/content/seo";

export const metadata = pageMetadata("pt", "contact");

export default function ContactPage() {
	return <ContactView locale="pt" />;
}
