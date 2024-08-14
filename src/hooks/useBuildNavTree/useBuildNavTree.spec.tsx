import { renderHook } from '@testing-library/react';
import { NavTreeType } from '../../types/navigation/NavigationType';
import { rawNavData } from '../../utils/test-data/navigation/NavTestData';
import useBuildNavTree from './useBuildNavTree';

const correctNavTreeResultForComparison = {
	data: {
		title: 'Restaurants',
		new_window: false,
		id: '5e74f9e777eca40125f63a9e',
		href: '/restaurants/',
		folderHref: '/restaurants/',
		sortorder: 4,
	},
	shownChildren: [
		{
			data: {
				title: 'Mexican',
				new_window: true,
				id: '5ea75ffe5c34192cb9e7788c',
				href: '/restaurants/mexican/',
				folderHref: '/restaurants/mexican/',
				parent_id: '5e74f9e777eca40125f63a9e',
				sortorder: 0,
			},
			shownChildren: [],
			isLazyLoaded: true,
			href: '/restaurants/mexican/',
			target: '_blank',
			section: 'main',
			depth: 2,
		},
		{
			data: {
				title: 'Italian',
				new_window: false,
				id: '5ea760095c34192cb9e7789e',
				href: '/restaurants/italian/',
				folderHref: '/restaurants/italian/',
				parent_id: '5e74f9e777eca40125f63a9e',
				sortorder: 2,
			},
			shownChildren: [
				{
					data: {
						title: 'Pizza',
						new_window: false,
						id: '5ea760105c34192cb9e778af',
						href: '/restaurants/italian/pizza/',
						folderHref: '/restaurants/italian/pizza/',
						parent_id: '5ea760095c34192cb9e7789e',
						sortorder: 0,
					},
					shownChildren: [
						{
							data: {
								title: 'another level',
								new_window: false,
								id: '60f88c5325f8eb4f5426a7da',
								href: '/restaurants/italian/pizza/another-level/',
								folderHref:
									'/restaurants/italian/pizza/another-level/',
								parent_id: '5ea760105c34192cb9e778af',
								sortorder: 0,
							},
							shownChildren: [],
							isLazyLoaded: true,
							href: '/restaurants/italian/pizza/another-level/',
							target: '_self',
							section: 'main',
							depth: 4,
						},
					],
					isLazyLoaded: true,
					href: '/restaurants/italian/pizza/',
					target: '_self',
					section: 'main',
					depth: 3,
				},
				{
					data: {
						title: 'Pasta',
						new_window: false,
						id: '5ea760185c34192cb9e778c0',
						href: '/restaurants/italian/pasta/',
						folderHref: '/restaurants/italian/pasta/',
						parent_id: '5ea760095c34192cb9e7789e',
						sortorder: 1,
					},
					shownChildren: [],
					isLazyLoaded: true,
					href: '/restaurants/italian/pasta/',
					target: '_self',
					section: 'main',
					depth: 3,
				},
				{
					data: {
						title: 'Cannoli',
						new_window: false,
						id: '6385205eae522670d7a328cb',
						href: '/restaurants/italian/cannoli/',
						folderHref: '/restaurants/italian/cannoli/',
						parent_id: '5ea760095c34192cb9e7789e',
						sortorder: 2,
					},
					shownChildren: [],
					isLazyLoaded: true,
					href: '/restaurants/italian/cannoli/',
					target: '_self',
					section: 'main',
					depth: 3,
				},
				{
					data: {
						title: 'Gelato',
						new_window: false,
						id: '63852087ae522670d7a328f4',
						href: '/restaurants/italian/gelato/',
						folderHref: '/restaurants/italian/gelato/',
						parent_id: '5ea760095c34192cb9e7789e',
						sortorder: 3,
					},
					shownChildren: [],
					isLazyLoaded: true,
					href: '/restaurants/italian/gelato/',
					target: '_self',
					section: 'main',
					depth: 3,
				},
			],
			isLazyLoaded: true,
			href: '/restaurants/italian/',
			target: '_self',
			section: 'main',
			depth: 2,
		},
		{
			data: {
				title: 'Nightlife',
				new_window: false,
				id: '61007bea39620237f52938b4',
				href: '/restaurants/nightlife/',
				folderHref: '/restaurants/nightlife/',
				parent_id: '5e74f9e777eca40125f63a9e',
				sortorder: 3,
			},
			shownChildren: [],
			isLazyLoaded: true,
			href: '/restaurants/nightlife/',
			target: '_self',
			section: 'main',
			depth: 2,
		},
	],
	isLazyLoaded: true,
	href: '/restaurants/',
	target: '_self',
	section: 'main',
	depth: 1,
};

describe('useBuildNavTree', () => {
	it('should return a formatted nav tree', () => {
		let navTree: NavTreeType | null | undefined;

		renderHook(() => {
			const buildNavTree = useBuildNavTree();

			navTree = buildNavTree({
				docs: rawNavData.docs,
				args: {
					section: 'main',
					start: '/restaurants/',
				},
			});
		});

		expect(JSON.stringify(navTree)).toEqual(
			JSON.stringify(correctNavTreeResultForComparison),
		);
	});
});
