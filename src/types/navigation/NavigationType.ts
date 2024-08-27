import type { LinkAsset } from '../../components';

export type NavItemResultType = {
	id: string;
	label?: string;
	name?: string;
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
	isShown?: boolean;
	href?: string;
	depth?: number;
	section?: string;
	target?: LinkAsset['target'];
	isLazyLoaded?: boolean;
	shownChildren?: NavTreeType[];
};

export type NavListType = {
	id: string;
	items: NavTreeType[];
	type?: 'primary' | 'secondary';
};
