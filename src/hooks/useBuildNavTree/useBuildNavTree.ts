import { NavItemResultType, NavTreeType } from '../../types/data-types';
import { indexArray } from '../../lib/arrayLib';

export type BuildNavTreeArgs = {
	/**
	 * The raw nav data fetched from the API. Typically `docs` is nested inside a `data` object.
	 */
	docs: NavItemResultType[];
	/**
	 * Additional arguments for formatting the raw nav data.
	 * - `section`: The CMS nav section the nav data is fetched from, e.g. `'main'`
	 * - `start`: The URL path for the top-level ancestor of the nav data, e.g. `'/restaurants/'`
	 * - `depth`: The depth of the nav data tree, e.g. `3`
	 */
	args: {
		section: string;
		start: string;
		depth: number;
	};
	/**
	 * A callback function to be executed after the nav tree has been constructed. The fully formatted nav tree created in `useBuildNavTree` is passed in as an argument.
	 */
	callback?: (arg: NavTreeType) => void;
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
	docs,
	args,
	callback = () => {},
}: BuildNavTreeArgs): NavTreeType {
	const casted: NavTreeType[] = docs.map((doc) => ({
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

	returnValue.shownChildren =
		returnValue?.shownChildren?.sort((a, b) => {
			if (a.data.sortorder && b.data.sortorder)
				return a.data.sortorder - b.data.sortorder;
			if (
				a.data.title &&
				b.data.title &&
				a.data.title < b.data.title
			)
				return -1;
			if (
				a.data.title &&
				b.data.title &&
				a.data.title > b.data.title
			)
				return 1;
			return 0;
		}) || [];
	returnValue.data = returnValue.data || {};

	callback(returnValue);

	return returnValue;
}
