import { error } from '@sveltejs/kit';
import { findUnit, sections } from '#lib/content/index.ts';
import type { PageLoad } from './$types';

export const entries = () => {
	const params: { section: string; unit: string }[] = [];
	for (const s of sections) {
		for (const u of s.units) {
			if (!u.comingSoon) params.push({ section: s.id, unit: u.id });
		}
	}
	return params;
};

export const load: PageLoad = ({ params }) => {
	const found = findUnit(params.section, params.unit);
	if (!found || found.unit.comingSoon) error(404, 'Unit not found');
	return found;
};
