/* eslint-disable testing-library/no-node-access */
import React, { Fragment } from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, toHaveNoViolations } from 'jest-axe';
import { faGameConsoleHandheld } from '@fortawesome/pro-solid-svg-icons';
import { Text } from '../Text';
import Accordion from './Accordion';
import AccordionTab from './Tab/AccordionTab';
import styles from './Accordion.module.css';

expect.extend(toHaveNoViolations);

const content = (
	<Text>
		Eventually, you do plan to have dinosaurs on your dinosaur tour,
		right? Yeah, but John, if The Pirates of the Caribbean breaks
		down, the pirates don&apos;t eat the tourists. Eventually, you
		do plan to have dinosaurs on your dinosaur tour, right?
	</Text>
);
const idPrefix = Date.now();
const accordionChildren = (
	<>
		<AccordionTab
			id={`${idPrefix}-1`}
			label='So you dig up, dig up dinosaurs?'
			data-testid='test-accordion-tab-1'
		>
			{content}
		</AccordionTab>
		<AccordionTab
			id={`${idPrefix}-2`}
			label='So you two dig up, dig up dinosaurs?'
			data-testid='test-accordion-tab-2'
		>
			{content}
		</AccordionTab>
		<AccordionTab
			id={`${idPrefix}-3`}
			label='So you three dig up, dig up dinosaurs?'
			data-testid='test-accordion-tab-3'
		>
			{content}
		</AccordionTab>
	</>
);

describe('Accordion', () => {
	it('renders an accordion with all tabs closed', async () => {
		render(
			<Accordion data-testid='test-accordion'>
				{accordionChildren}
			</Accordion>,
		);
		const children = [
			screen.getByTestId('test-accordion-tab-1'),
			screen.getByTestId('test-accordion-tab-2'),
			screen.getByTestId('test-accordion-tab-3'),
		];

		await waitFor(() => {
			expect(
				children.every(
					(child) => !child.classList.contains('open'),
				),
			).toBeTruthy();
		});
	});

	it('renders an accordion with all tabs open', async () => {
		render(
			<Accordion
				defaultOpen='all'
				data-testid='test-accordion'
			>
				{accordionChildren}
			</Accordion>,
		);
		const children = [
			screen.getByTestId('test-accordion-tab-1'),
			screen.getByTestId('test-accordion-tab-2'),
			screen.getByTestId('test-accordion-tab-3'),
		];

		await waitFor(() => {
			expect(
				children.every((child) =>
					child.classList.contains('open'),
				),
			).toBeTruthy();
		});
	});

	it('renders an accordion with only the first tab open', async () => {
		render(
			<Accordion
				defaultOpen={`${idPrefix}-1`}
				data-testid='test-accordion'
			>
				{accordionChildren}
			</Accordion>,
		);
		const children = [
			screen.getByTestId('test-accordion-tab-1'),
			screen.getByTestId('test-accordion-tab-2'),
			screen.getByTestId('test-accordion-tab-3'),
		];

		await waitFor(() => {
			expect(children[0].classList.contains('open')).toBeTruthy();
		});

		expect(
			[children[1], children[2]].every(
				(child) => !child.classList.contains('open'),
			),
		).toBeTruthy();
	});

	it('renders an accordion with only the first and second tabs open', async () => {
		render(
			<Accordion
				defaultOpen={[`${idPrefix}-1`, `${idPrefix}-2`]}
				data-testid='test-accordion'
			>
				{accordionChildren}
			</Accordion>,
		);
		const children = [
			screen.getByTestId('test-accordion-tab-1'),
			screen.getByTestId('test-accordion-tab-2'),
			screen.getByTestId('test-accordion-tab-3'),
		];

		await waitFor(() => {
			expect(children[0].classList.contains('open')).toBeTruthy();
		});

		await waitFor(() => {
			expect(children[1].classList.contains('open')).toBeTruthy();
		});

		expect(
			[children[2]].every(
				(child) => !child.classList.contains('open'),
			),
		).toBeTruthy();
	});

	it('opens an accordion tab when clicked', async () => {
		render(
			<Accordion data-testid='test-accordion'>
				{accordionChildren}
			</Accordion>,
		);
		const firstChild = screen.getByTestId('test-accordion-tab-1');
		const firstChildButton = firstChild.querySelector(
			`.${styles['accordion-trigger']}`,
		) as HTMLButtonElement;
		const user = userEvent.setup();

		await user.click(firstChildButton);

		expect(firstChild.classList.contains('open')).toBeTruthy();
	});

	it('renders a Game Boy icon as the "open" icon', () => {
		const iconName = 'game-console-handheld';

		render(
			<Accordion data-testid='test-accordion'>
				<AccordionTab
					openIcon={faGameConsoleHandheld}
					id={`${idPrefix}-1`}
					label='So you two dig up, dig up dinosaurs?'
					data-testid='test-accordion-tab-1'
				>
					{content}
				</AccordionTab>
			</Accordion>,
		);
		const tab = screen.getByTestId('test-accordion-tab-1');
		const openIcon = tab.querySelector(
			`.${styles['open-icon']} svg`,
		) as HTMLElement;

		expect(openIcon?.getAttribute('data-icon')).toBe(iconName);
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<Accordion data-testid='test-accordion'>
				{accordionChildren}
			</Accordion>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
