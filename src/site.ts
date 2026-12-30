// Edit your name, intro and links here; every page reads from this file.
export const SITE = {
	name: 'Tinglu Zhang',
	title: 'Tinglu Zhang · CFD, machine learning and AI agents',
	description:
		'Projects and writing on CFD, machine learning and AI agents, and on building models and agents people can trust.',
	tagline:
		'I build projects that combine CFD, machine learning and AI agents.',
	location: 'London, UK',
	links: {
		github: 'https://github.com/TingluZ',
		linkedin: '', // TODO: add your LinkedIn URL
		email: '', // TODO: add the email you want public
	},
};

/** Prefix an internal path with the deploy base (needed on GitHub Pages project sites). */
export function url(path = '/'): string {
	const base = import.meta.env.BASE_URL.replace(/\/$/, '');
	return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}
