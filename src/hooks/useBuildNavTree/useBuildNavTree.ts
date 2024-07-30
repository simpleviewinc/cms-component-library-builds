import { NavItemResultType, NavTreeType } from '../../types/data-types';
import { indexArray } from '../../lib/arrayLib';

type BuildNavTreeArgs = {
	data: {
		docs: NavItemResultType[];
	};
	args: {
		section: string;
		start: string;
		depth: number;
	};
	callback?: (arg: object) => void;
};

function calclulateDepths(depth: number, navItem: NavTreeType) {
	const returnItem = navItem;

	returnItem.depth = depth;
	returnItem.shownChildren?.forEach((child) =>
		calclulateDepths(depth + 1, child),
	);

	return returnItem;
}

/**
 * The `useBuildNavTree` hook returns a fully formatted nav tree object for use in building site navigations
 */
export default function useBuildNavTree({
	data,
	args,
	callback = () => {},
}: BuildNavTreeArgs): NavTreeType {
	const casted: NavTreeType[] = data.docs.map((doc) => ({
		data: doc,
		shownChildren: [],
		isLazyLoaded: true,
		href: doc.href || '',
		target: doc.new_window
			? '_blank'
			: ('_self' as NavTreeType['target']),
	}));
	const idIndex = indexArray(casted, ['data', 'id']);
	const section: NavTreeType = {
		shownChildren: [],
		data: {},
	};
	const rootItem = calclulateDepths(
		1,
		// eslint-disable-next-line @typescript-eslint/no-non-null-assertion
		casted.find((doc) => doc.data.folderHref === args.start)!,
	);

	for (let i = 0; i < casted.length; i++) {
		const doc = casted[i];

		doc.section = args.section;

		if (!!doc.data.parent_id && !!idIndex[doc.data.parent_id]) {
			idIndex[doc.data.parent_id].shownChildren.push(doc);
		} else if (!doc.data.parent_id)
			section.shownChildren?.push(doc);
	}

	const returnValue = args.start === '/' ? section : rootItem;
	const shownChildren = returnValue?.shownChildren?.sort((a, b) => {
		if (a.data.sortorder && b.data.sortorder)
			return a.data.sortorder - b.data.sortorder;
		if (a.data.title && b.data.title && a.data.title < b.data.title)
			return -1;
		if (a.data.title && b.data.title && a.data.title > b.data.title)
			return 1;
		return 0;
	});

	returnValue.shownChildren = shownChildren;
	returnValue.data = returnValue.data || {};

	callback(returnValue);

	return returnValue;
}
