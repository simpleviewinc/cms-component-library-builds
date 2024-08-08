import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import TagList from './TagList';

expect.extend(toHaveNoViolations);

describe('TagList', () => {
	// it('should show up to 3 tags', () => {
	// 	const tags = [
	// 		{
	// 			title: 'Hello World 1',
	// 		},
	// 		{
	// 			title: 'Hello World 2',
	// 		},
	// 		{
	// 			title: 'Hello World 3',
	// 		},
	// 		{
	// 			title: 'Hello World 4',
	// 		},
	// 	];
	// 	render(
	// 		<TagList
	// 			tags={tags}
	// 			itemsToShow={3}
	// 		/>,
	// 	);
	// 	const listItems = screen.getAllByRole('listitem');
	// 	const shownListItems = listItems.filter(
	// 		(li) => li.dataset.placement === 'shown',
	// 	);
	// 	const hiddenListItems = listItems.filter(
	// 		(li) => li.dataset.placement === 'overflow',
	// 	);
	// 	expect(shownListItems).toHaveLength(3);
	// 	expect(hiddenListItems).toHaveLength(1);
	// });

	it('should show all tags', () => {
		const tags = [
			{
				title: 'Hello World 1',
			},
			{
				title: 'Hello World 2',
			},
			{
				title: 'Hello World 3',
			},
			{
				title: 'Hello World 4',
			},
		];
		render(
			<TagList
				tags={tags}
				itemsToShow={Infinity}
			/>,
		);
		const listItems = screen.getAllByRole('listitem');
		const shownListItems = listItems.filter(
			(li) => li.dataset.placement === 'shown',
		);
		const hiddenListItems = listItems.filter(
			(li) => li.dataset.placement === 'overflow',
		);
		expect(shownListItems).toHaveLength(tags.length);
		expect(hiddenListItems).toHaveLength(0);
	});

	// it('should show 0 tags', () => {
	// 	const tags = [
	// 		{
	// 			title: 'Hello World 1',
	// 		},
	// 		{
	// 			title: 'Hello World 2',
	// 		},
	// 		{
	// 			title: 'Hello World 3',
	// 		},
	// 		{
	// 			title: 'Hello World 4',
	// 		},
	// 	];
	// 	render(
	// 		<TagList
	// 			tags={tags}
	// 			itemsToShow={0}
	// 		/>,
	// 	);
	// 	const listItems = screen.getAllByRole('listitem');
	// 	const shownListItems = listItems.filter(
	// 		(li) => li.dataset.placement === 'shown',
	// 	);
	// 	const hiddenListItems = listItems.filter(
	// 		(li) => li.dataset.placement === 'overflow',
	// 	);
	// 	expect(shownListItems).toHaveLength(0);
	// 	expect(hiddenListItems).toHaveLength(tags.length);
	// });

	it('should not have any testable a11y violations', async () => {
		const tags = [
			{
				title: 'Hello World 1',
			},
			{
				title: 'Hello World 2',
			},
			{
				title: 'Hello World 3',
			},
			{
				title: 'Hello World 4',
			},
		];
		const { container } = render(
			<TagList
				tags={tags}
				itemsToShow={Infinity}
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
