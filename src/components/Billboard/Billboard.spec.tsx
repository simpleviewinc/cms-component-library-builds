/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import Billboard from './Billboard';
import * as testData from '../../utils/test-data';
import styles from './Billboard.module.css';

expect.extend(toHaveNoViolations);

describe('Billboard', () => {
	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<Billboard data={testData.slide} />,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});

	it('renders a "classic" billboard by default', () => {
		render(
			<Billboard
				data={testData.slide}
				data-testid='test-billboard'
			/>,
		);
		const billboard = screen.getByTestId('test-billboard');

		expect(
			billboard.classList.contains(styles['billboard-classic']),
		).toBeTruthy();
	});

	it('renders a slim billboard when "variant" is set to "slim"', () => {
		render(
			<Billboard
				data={testData.slide}
				variant='slim'
				data-testid='test-billboard'
			/>,
		);
		const billboard = screen.getByTestId('test-billboard');

		expect(
			billboard.classList.contains(styles['billboard-slim']),
		).toBeTruthy();
	});

	it('renders a carousel billboard when "variant" is set to "carousel"', () => {
		render(
			<Billboard
				data={[
					testData.slide,
					testData.navItem,
					testData.blog,
					testData.accommodation,
				]}
				variant='carousel'
				data-testid='test-billboard'
			/>,
		);
		const billboard = screen.getByTestId('test-billboard');

		expect(
			billboard.classList.contains(styles['billboard-carousel']),
		).toBeTruthy();
	});

	it('renders a "Sponsored" subtitle when "isDTN" is true', () => {
		render(
			<Billboard
				data={{
					...testData.slide,
					isDTN: true,
				}}
				data-testid='test-billboard'
			/>,
		);
		const billboard = screen.getByTestId('test-billboard');
		const subtitle = billboard.querySelector(
			`.${styles['billboard-subtitle']}`,
		);

		expect(subtitle).toHaveTextContent('Sponsored');
	});

	it('renders an "h2" tag if "heading" is set to 2', () => {
		render(
			<Billboard
				data={testData.slide}
				heading={2}
				data-testid='test-billboard'
			/>,
		);
		const billboard = screen.getByTestId('test-billboard');
		const title = billboard.querySelector(
			`.${styles['billboard-title']}`,
		) as HTMLHeadingElement;

		expect(title.tagName === 'H2').toBeTruthy();
	});

	it('hides the button link when "hideButtonLink" is set to true', () => {
		render(
			<Billboard
				data={testData.slide}
				hideButtonLink
				data-testid='test-billboard'
			/>,
		);
		const billboard = screen.getByTestId('test-billboard');
		const button = billboard.querySelector(
			`.${styles['billboard-button']}`,
		);

		expect(button).toBeNull();
	});

	it('changes button text when "buttonText" is set', () => {
		const buttonText = 'Life, uh, finds a way';

		render(
			<Billboard
				data={testData.slide}
				buttonText={buttonText}
				data-testid='test-billboard'
			/>,
		);
		const billboard = screen.getByTestId('test-billboard');
		const button = billboard.querySelector(
			`.${styles['billboard-button']}`,
		);

		expect(button).toHaveTextContent(buttonText);
	});

	it('hides the subtitle when "hideSubtitle" is set to true', () => {
		render(
			<Billboard
				data={testData.slide}
				hideSubtitle
				data-testid='test-billboard'
			/>,
		);
		const billboard = screen.getByTestId('test-billboard');
		const subtitle = billboard.querySelector(
			`.${styles['billboard-subtitle']}`,
		);

		expect(subtitle).toBeNull();
	});

	it('shows "Sponsored" subtitle when "isDTN" is true, even if "hideSubtitle" is set to true', () => {
		render(
			<Billboard
				data={{
					...testData.slide,
					isDTN: true,
				}}
				hideSubtitle
				data-testid='test-billboard'
			/>,
		);
		const billboard = screen.getByTestId('test-billboard');
		const subtitle = billboard.querySelector(
			`.${styles['billboard-subtitle']}`,
		);

		expect(subtitle).toBeInTheDocument();
		expect(subtitle).toHaveTextContent('Sponsored');
	});
});
