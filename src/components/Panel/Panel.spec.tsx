/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { Panel, PanelColumn } from './Panel';

expect.extend(toHaveNoViolations);

// Arrange
const dummyData = {
	evenCol: (
		<PanelColumn size={6}>
			<h2>This is a size 6 column</h2>
			<p>
				Eventually, you do plan to have dinosaurs on your
				dinosaur tour, right? Remind me to thank John for a
				lovely weekend. You&apos;re a very talented young man,
				with your own clever thoughts and ideas. Do you need a
				manager? Hey, you know how I&apos;m, like, always trying
				to save the planet? Here&apos;s my chance.
			</p>
		</PanelColumn>
	),
	smallCol: (
		<PanelColumn size={4}>
			<h2>This is a size 4 column</h2>
			<p>
				Yeah, but your scientists were so preoccupied with
				whether or not they could, they didn&apos;t stop to
				think if they should. You really think you can fly that
				thing? You really think you can fly that thing?
				You&apos;re a very talented young man, with your own
				clever thoughts and ideas. Do you need a manager?
			</p>
		</PanelColumn>
	),
	largeCol: (
		<PanelColumn size={8}>
			<h2>This is a size 8 column</h2>
			<p>
				They&apos;re using our own satellites against us. And
				the clock is ticking. God creates dinosaurs. God
				destroys dinosaurs. God creates Man. Man destroys God.
				Man creates Dinosaurs. Yeah, but John, if The Pirates of
				the Caribbean breaks down, the pirates don&apos;t eat
				the tourists.
			</p>
		</PanelColumn>
	),
	fullCol: (
		<PanelColumn
			size={12}
			data-testid='full-width-column'
		>
			<h2>This is a size 12 column</h2>
			<p>
				They&apos;re using our own satellites against us. And
				the clock is ticking. God creates dinosaurs. God
				destroys dinosaurs. God creates Man. Man destroys God.
				Man creates Dinosaurs. Yeah, but John, if The Pirates of
				the Caribbean breaks down, the pirates don&apos;t eat
				the tourists.
			</p>
		</PanelColumn>
	),
};

describe('Panel', () => {
	it('renders a single, full-width column', () => {
		// Act
		render(<Panel>{dummyData.fullCol}</Panel>);
		// Assert
		const panelCol = screen.getByTestId('full-width-column');
		expect(
			getComputedStyle(panelCol).getPropertyValue(
				'--col-size',
			) === '12',
		).toBeTruthy();
	});

	it('renders a section tag', () => {
		// Act
		render(
			<Panel
				as='section'
				data-testid='test-panel'
			>
				{dummyData.fullCol}
			</Panel>,
		);
		// Assert
		const panel = screen.getByTestId('test-panel');
		expect(panel.tagName.toLowerCase() === 'section').toBeTruthy();
	});

	it('renders two even columns', () => {
		// Act
		render(
			<Panel data-testid='test-panel'>
				{dummyData.evenCol}
				{dummyData.evenCol}
			</Panel>,
		);
		// Assert
		const columns = Array.from(
			screen.getByTestId('test-panel').children,
		);
		expect(
			columns.every(
				(col) =>
					getComputedStyle(col).getPropertyValue(
						'--col-size',
					) === '6',
			),
		).toBeTruthy();
	});

	it('renders a small column first and a large column second', () => {
		// Act
		render(
			<Panel data-testid='test-panel'>
				{dummyData.smallCol}
				{dummyData.largeCol}
			</Panel>,
		);
		// Assert
		const columns = Array.from(
			screen.getByTestId('test-panel').children,
		);
		expect(
			getComputedStyle(columns[0]).getPropertyValue(
				'--col-size',
			) === '4' &&
				getComputedStyle(columns[1]).getPropertyValue(
					'--col-size',
				) === '8',
		).toBeTruthy();
	});

	it('renders a large column first and a small column second', () => {
		// Act
		render(
			<Panel data-testid='test-panel'>
				{dummyData.largeCol}
				{dummyData.smallCol}
			</Panel>,
		);
		// Assert
		const columns = Array.from(
			screen.getByTestId('test-panel').children,
		);
		expect(
			getComputedStyle(columns[0]).getPropertyValue(
				'--col-size',
			) === '8' &&
				getComputedStyle(columns[1]).getPropertyValue(
					'--col-size',
				) === '4',
		).toBeTruthy();
	});

	it('adds custom classes to the panel and column(s)', () => {
		// Act
		render(
			<Panel
				className='custom-panel-class'
				data-testid='test-panel'
			>
				<PanelColumn
					size={12}
					className='custom-column-class'
					data-testid='test-column'
				>
					<h2>This is a size 12 column</h2>
					<p>
						They&apos;re using our own satellites against
						us. And the clock is ticking. God creates
						dinosaurs. God destroys dinosaurs. God creates
						Man. Man destroys God. Man creates Dinosaurs.
						Yeah, but John, if The Pirates of the Caribbean
						breaks down, the pirates don&apos;t eat the
						tourists.
					</p>
				</PanelColumn>
			</Panel>,
		);
		// Assert
		const panel = screen.getByTestId('test-panel');
		const column = screen.getByTestId('test-column');
		expect(
			panel.classList.contains('custom-panel-class') &&
				column.classList.contains('custom-column-class'),
		).toBeTruthy();
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<Panel
				className='custom-panel-class'
				data-testid='test-panel'
			>
				<PanelColumn
					size={12}
					className='custom-column-class'
					data-testid='test-column'
				>
					<h2>This is a size 12 column</h2>
					<p>
						They&apos;re using our own satellites against
						us. And the clock is ticking. God creates
						dinosaurs. God destroys dinosaurs. God creates
						Man. Man destroys God. Man creates Dinosaurs.
						Yeah, but John, if The Pirates of the Caribbean
						breaks down, the pirates don&apos;t eat the
						tourists.
					</p>
				</PanelColumn>
			</Panel>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
