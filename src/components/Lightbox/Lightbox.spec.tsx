/* eslint-disable testing-library/no-node-access */
import { render } from '@testing-library/react';
import React from 'react';
import Lightbox from './Lightbox';

describe('Image', () => {
	it('renders <source> tags and an <img> tag', () => {
		render(
			<Lightbox isOpen={false} setIsOpen={() => function() {}}/>
		);
	});

});
