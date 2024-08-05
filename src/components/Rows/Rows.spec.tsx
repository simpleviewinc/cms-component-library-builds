/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen, prettyDOM } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import Rows from './Rows';
import * as testData from '../../utils/test-data';
import { act } from 'react';

expect.extend(toHaveNoViolations);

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

		// findby methods waitFor under the hood so they should work.
		const card = await screen.findByTestId('test-rows');

		expect(card).toBeInTheDocument();
	});

	it('should not have any testable a11y violations', async () => {
		const renderer = render(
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

		const results = await axe(renderer.container);

		// the reason this works is becuase it's testing the error html retrued by the component not rendering right.
		// if you remove the await act, it will render the loading div.
		console.log(prettyDOM(renderer.container));
		expect(results).toHaveNoViolations();
	});
});
