/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { List, ListItem } from './List';
import styles from './List.module.css';

expect.extend(toHaveNoViolations);

// Arrange
const dummyData = [
	{
		id: 'li1',
		text: `Life, uh, finds a way.`,
	},
	{
		id: 'li2',
		text: `I gave it a cold? I gave it a virus. A computer virus. Checkmate...`,
	},
	{
		id: 'li3',
		text: `You're a very talented young man, with your own clever thoughts and ideas. Do you need a manager?`,
	},
	{
		id: 'li4',
		text: `Must go faster.`,
	},
	{
		id: 'li5',
		text: `Some text that covers more than one line. Do you have any idea how long it takes those cups to decompose. Remind me to thank John for a lovely weekend. Must go faster. I gave it a cold? I gave it a virus. A computer virus. Did he just throw my cat out of the window? Yeah, but John, if The Pirates of the Caribbean breaks down, the pirates don't eat the tourists. I was part of something special. Hey, you know how I'm, like, always trying to save the planet? Here's my chance. God creates dinosaurs. God destroys dinosaurs. God creates Man. Man destroys God. Man creates Dinosaurs. Is this my espresso machine? Wh-what is-h-how did you get my espresso machine?`,
	},
];
const children = dummyData.map((item) => (
	<ListItem key={item.id}>{item.text}</ListItem>
));
const subChildren = dummyData.slice(0, 2).map((item, index) => {
	return (
		<ListItem key={item.id}>
			{item.text}
			{index === 1 && (
				<List>
					{dummyData.slice(2, 4).map((subItem) => (
						<ListItem key={subItem.id}>
							{subItem.text}
						</ListItem>
					))}
				</List>
			)}
		</ListItem>
	);
});
const childrenWithSubchildren = dummyData.map((item, index) => {
	return (
		<ListItem key={item.id}>
			{item.text}
			{index === 2 && <List>{subChildren}</List>}
		</ListItem>
	);
});

describe('List', () => {
	it('renders an unordered list', () => {
		// Act
		render(<List showListMarkers>{children}</List>);
		// Assert
		const ul = document.querySelector('ul');
		expect(ul).toBeTruthy();
	});

	it('renders an ordered list', () => {
		// Act
		render(
			<List
				type='ordered'
				showListMarkers
			>
				{children}
			</List>,
		);
		// Assert
		const ol = document.querySelector('ol');
		expect(ol).toBeTruthy();
	});

	it('renders a list without markers', () => {
		// Act
		render(<List>{children}</List>);
		// Assert
		const list = document.querySelector('ul') as HTMLUListElement;
		const hasNoMarkers = !list.classList.contains(
			styles['list--show-markers'],
		);

		expect(hasNoMarkers).toBeTruthy();
	});

	it('renders a list with sublists', () => {
		// Act
		render(
			<List
				type='ordered'
				showListMarkers
			>
				{childrenWithSubchildren}
			</List>,
		);
		// Assert
		const list = document.querySelector('ol') as HTMLOListElement;
		const sublist = list.querySelector('ul') as HTMLUListElement;
		const subSublist = sublist.querySelector(
			'ul',
		) as HTMLUListElement;
		expect(!!sublist && !!subSublist).toBeTruthy();
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(<List />);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
