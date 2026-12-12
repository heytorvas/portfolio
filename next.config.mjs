/** @type {import('next').NextConfig} */
const nextConfig = {
	reactStrictMode: true,
	poweredByHeader: false,
	// Vercel traces the deployment itself. standalone + Next 16 Turbopack
	// omits .next/next-server.js.nft.json and fails onBuildComplete.
	...(process.env.VERCEL ? {} : { output: "standalone" }),
	distDir: process.env.NEXT_DIST_DIR || ".next",
	redirects: async () => [
		{
			source: "/profile",
			destination: "/",
			permanent: true,
		},
		{
			source: "/pt",
			destination: "/",
			permanent: true,
		},
		{
			source: "/pt/contact",
			destination: "/contact",
			permanent: true,
		},
	],
	headers: async () => [
		{
			source: "/(.*)",
			headers: [
				{ key: "X-Content-Type-Options", value: "nosniff" },
				{ key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
				{ key: "X-Frame-Options", value: "DENY" },
				{
					key: "Permissions-Policy",
					value: "camera=(), microphone=(), geolocation=()",
				},
			],
		},
		{
			source: "/resume.pdf",
			headers: [
				{
					key: "Content-Disposition",
					value: 'attachment; filename="Heytor-Victor-Resume.pdf"',
				},
				{ key: "X-Content-Type-Options", value: "nosniff" },
				{ key: "Cache-Control", value: "public, max-age=3600" },
			],
		},
		{
			source: "/curriculo.pdf",
			headers: [
				{
					key: "Content-Disposition",
					value: 'attachment; filename="Heytor-Victor-Curriculo.pdf"',
				},
				{ key: "X-Content-Type-Options", value: "nosniff" },
				{ key: "Cache-Control", value: "public, max-age=3600" },
			],
		},
	],
};

export default nextConfig;
