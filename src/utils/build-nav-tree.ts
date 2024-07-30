import { NavItem } from '../types/data-types';

type GetNavTreeArgs = {
	section: string;
	start: string;
	depth?: number;
	site?: string;
};

function buildQuery({
	section,
	start,
	depth = Infinity,
	site = 'primary',
}: GetNavTreeArgs) {
	const actualStart =
		depth !== Infinity
			? {
					$regex: `^${start}([^/]+/){0,${depth}}$`,
			  }
			: { $regex: `^${start}` };

	return {
		filter: {
			section,
			folderHref: actualStart,
			show_on_nav: true,
			active: true,
			published: true,
			site_name: site,
		},
		options: {
			castDocs: false,
			fields: {
				title: 1,
				new_window: 1,
				id: 1,
				href: 1,
				folderHref: 1,
				parent_id: 1,
				sortorder: 1,
			},
			sort: {
				sortorder: 1,
			},
		},
	};
}

function getNavTree(args: GetNavTreeArgs) {
	const endpoint = '/includes/rest_v2/plugins_nav_navitems/find/';
	const json = encodeURIComponent(JSON.stringify(buildQuery(args)));

	// TODO: need a way to get a simpleToken in order to fetch from the endpoint
}
