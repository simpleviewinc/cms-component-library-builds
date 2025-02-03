/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import listingData, {
	listingsCategoryMapping,
} from '../../utils/test-data/LEO/ListingTestData';
import LEODetail from './LEODetail';

expect.extend(toHaveNoViolations);

describe('LEO Detail', () => {

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<LEODetail
				data={listingData[0]}
				listingsCategoryMap={listingsCategoryMapping}
				data-testid='test-slide'
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
