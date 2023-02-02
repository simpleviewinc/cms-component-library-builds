/* eslint-disable testing-library/no-node-access */
import { render, screen } from '@testing-library/react';
// import userEvent from '@testing-library/user-event';
import React from 'react';
import { Demo } from './useExpander.stories';

describe('useExpander', () => {
	it('should default to closed', async () => {
		// const user = userEvent.setup();
		render(<Demo />);
		// await user.click(screen.getByTestId('button'));
		expect(
			screen.getByTestId('animated-container').offsetHeight,
		).toBe(200);
	});
});
