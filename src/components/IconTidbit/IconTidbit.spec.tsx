/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import IconTidbit from './IconTidbit';

expect.extend(toHaveNoViolations);

describe('IconTidbit', () => {
	it('should apply the heading prop correctly', () => {
		render(
			<IconTidbit
				heading={6}
				title='TestHeading'
			/>,
		);
		expect(
			screen.getByRole('heading', { level: 6 }),
		).toHaveTextContent('TestHeading');
	});

	it('should render the title text', () => {
		render(<IconTidbit title='Title' />);
		expect(screen.getByText('Title')).toBeInTheDocument();
	});

	it('should render the description text', () => {
		render(<IconTidbit description='Description' />);
		expect(screen.getByText('Description')).toBeInTheDocument();
	});

	it('should render the icon label text', () => {
		render(
			<IconTidbit
				iconLabel='Paw icon'
				icon={{ name: 'paw', appearance: 'solid' }}
			/>,
		);
		expect(screen.getByLabelText('Paw icon')).toBeInTheDocument();
	});

	it('should render the title text with a link', () => {
		render(
			<IconTidbit
				title='Title'
				link={{ url: 'https://simpleviewinc.com' }}
			/>,
		);
		expect(screen.getByText('Title')).toBeInTheDocument();
	});

	it('should render the description text with a link', () => {
		render(
			<IconTidbit
				description='Description'
				link={{ url: 'https://simpleviewinc.com' }}
			/>,
		);
		expect(screen.getByText('Description')).toBeInTheDocument();
	});

	it('should render the icon label text with a link', () => {
		render(
			<IconTidbit
				iconLabel='Paw icon'
				icon={{ name: 'paw', appearance: 'solid' }}
				link={{ url: 'https://simpleviewinc.com' }}
			/>,
		);
		expect(screen.getByLabelText('Paw icon')).toBeInTheDocument();
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<IconTidbit
				title='Title'
				description='Description'
				icon={{ name: 'paw', appearance: 'solid' }}
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});

	it('should not have any testable a11y violations with a link', async () => {
		const { container } = render(
			<IconTidbit
				title='Title'
				description='Description'
				icon={{ name: 'paw', appearance: 'solid' }}
				link={{ url: 'https://simpleviewinc.com' }}
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
