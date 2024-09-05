import type { LinkAsset } from '../../components';

export type NavItemResultType = {
	label?: string;
	name?: string;
	id?: string;
	title?: string;
	href?: string;
	folderHref?: string;
	section?: string;
	isSection?: boolean;
	parent_id?: string;
	new_window?: boolean;
	sortorder?: number;
};

export type NavTreeType = {
	data: NavItemResultType;
	href?: string;
	depth?: number;
	section?: string;
	target?: LinkAsset['target'];
	isLazyLoaded?: boolean;
	shownChildren?: NavTreeType[];
};
