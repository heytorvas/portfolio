import About from "@/app/components/about";
import Educations from "@/app/components/educations";
import Experiences from "@/app/components/experiences";
import { htmlLang, type Locale } from "@/lib/content/locale";

export function HomePage({ locale }: { locale: Locale }) {
	return (
		<main
			id="content"
			tabIndex={-1}
			lang={htmlLang(locale)}
			className="mx-auto flex w-full max-w-[960px] flex-1 flex-col gap-12 px-6 pt-8 pb-12 outline-none md:gap-16 md:px-8 md:pb-16"
		>
			<About locale={locale} />
			<Experiences locale={locale} />
			<Educations locale={locale} />
		</main>
	);
}
