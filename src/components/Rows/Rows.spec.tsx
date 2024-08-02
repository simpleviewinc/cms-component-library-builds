/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { findByRole, render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import userEvent from '@testing-library/user-event';
import Rows from './Rows';
import * as testData from '../../utils/test-data';
import { act } from 'react';
import '@testing-library/jest-dom/jest-globals';
import '@testing-library/jest-dom';

expect.extend(toHaveNoViolations);

// TODO: Delete `userEvent` if not needed
// TODO: Delete all `TODO` comments in file.

describe('Rows', () => {
	it('should render rowtitle', async () => {
		render(
			<Rows
				dataArray={[
					testData.slide,
					{ hasTripBuilder: true, ...testData.accommodation },
				]}
				listingsCategoryMap={testData.listingsCategoryMap}
				componentType='card'
				rowTitle='Row Title'
				rowLink={{
					url: 'www.simpleviewinc.com',
					target: '_blank',
				}}
				data-testid='test-rows'
			/>,
		);
		// const card = screen.getByTestId('test-rows');
		const card = await screen.findByTestId('test-rows');

		// const t = card.querySelector('.row-wrapper');

		// console.log('card', t);

		// expect(
		// 	screen.getByText(/Default Slide Title/i),
		// ).toBeInTheDocument();

		expect(card).toBeInTheDocument();
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<Rows
				dataArray={[testData.slide]}
				listingsCategoryMap={testData.listingsCategoryMap}
				componentType='card'
				title='Row Title'
				rowTitle='Row Title'
				rowLink={{
					url: 'www.simpleviewinc.com',
					target: '_blank',
				}}
			/>,
		);

		await act(async () => {
			await new Promise((resolve) => setTimeout(resolve, 1000));
		});

		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
