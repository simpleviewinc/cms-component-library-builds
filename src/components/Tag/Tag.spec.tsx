import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { LinkAsset } from '../Link';
import Tag from './Tag';

expect.extend(toHaveNoViolations);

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

	it('should not have any testable a11y violations', async () => {
		const title = 'Hello World';
		const link = {
			url: '/',
		} as LinkAsset;
		const { container } = render(
			<Tag
				title={title}
				link={link}
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
