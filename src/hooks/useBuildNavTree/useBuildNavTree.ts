import {
	NavItemResultType,
	NavTreeType,
} from '../../types/navigation/NavigationType';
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
	 */
	args: {
		section: string;
		start: string;
	};
	/**
	 * A callback function to be executed after the nav tree has been constructed. The fully formatted nav tree created in `useBuildNavTree` is passed in as an argument.
	 */
	callback?: (arg: NavTreeType) => void;
};

function calculateDepths(depth: number, navItem: NavTreeType) {
	const returnItem = navItem;

	returnItem.depth = depth;
	returnItem.shownChildren?.forEach((child) =>
		calculateDepths(depth + 1, child),
	);

	return returnItem;
}

function buildNavTree({
	docs,
	args,
	callback = () => {},
}: BuildNavTreeArgs) {
	const topDoc =
		docs.find((doc) => doc.folderHref === args.start) ?? docs[0];
	const section: NavTreeType = {
		shownChildren: [],
		data: {
			id: topDoc.id,
			title: topDoc.title,
			href: topDoc.href,
		},
		href: topDoc.href,
	};
	const casted: NavTreeType[] = docs.map((doc) => {
		return {
			data: doc,
			shownChildren: [],
			isLazyLoaded: true,
			href: doc.href,
			target: doc.new_window ? '_blank' : '_self',
		};
	});
	const idIndex = indexArray(casted, ['data', 'id']);

	for (let i = 0; i < casted.length; i++) {
		const doc = casted[i];

		doc.section = args.section;

		if (!!doc.data.parent_id && !!idIndex[doc.data.parent_id]) {
			idIndex[doc.data.parent_id].shownChildren.push(doc);
		} else if (!doc.data.parent_id) {
			section.shownChildren?.push(doc);
		}
	}

	const rootItem = calculateDepths(
		1,
		casted.find(
			(doc) => doc.data.folderHref === args.start,
		) as NavTreeType,
	);
	const returnValue = args.start === '/' ? section : rootItem;

	returnValue.shownChildren = returnValue?.shownChildren?.sort(
		(a, b) => {
			if (a.data.sortorder && b.data.sortorder)
				return a.data.sortorder - b.data.sortorder;
			return 0;
		},
	);

	callback(returnValue);

	return returnValue;
}

/**
 * The `useBuildNavTree` hook returns a function which creates a fully formatted nav tree object for use in building site navigations
 */
export default function useBuildNavTree() {
	return buildNavTree;
}
