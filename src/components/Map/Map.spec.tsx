import React from 'react';
import { render, screen } from '@testing-library/react';

import Map from './Map';

const errorMessage = /This is the Simpleview Map component./i;

describe('Map', () => {
	it('should render a message if no map provider was passed in', () => {
		render(<Map />);

		expect(screen.getByText(errorMessage)).toBeInTheDocument();
	});
});
