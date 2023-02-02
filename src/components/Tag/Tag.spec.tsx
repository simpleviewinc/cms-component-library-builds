import { render, screen } from '@testing-library/react';
import React from 'react';
import { LinkAsset } from '../Link';

import Tag from './Tag';

describe('Tag', () => {
	it('should render title', () => {
		const title = 'Hello World';
		render(<Tag title={title} />);
		expect(screen.getByText(title)).toBeInTheDocument();
	});

	it('should render link', () => {
		const title = 'Hello World';
		const link = {
			url: '/',
		} as LinkAsset;
		render(
			<Tag
				title={title}
				link={link}
			/>,
		);
		const a = screen.getByRole('link');
		expect(a).toHaveAttribute('href', link.url);
	});
});
