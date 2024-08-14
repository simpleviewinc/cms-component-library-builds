/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import SocialIcon, { SocialTypes } from './SocialIcon';
import { socialMedia } from '../../utils/test-data';

expect.extend(toHaveNoViolations);

describe('SocialIcons', () => {
	it('should render each link', () => {
		render(
			<SocialIcon
				data-testid='social-icon'
				socialName={
					socialMedia[0]
						.social_network as keyof typeof SocialTypes
				}
			/>,
		);
		const socialIcon = screen.getByTestId('social-icon');
		expect(socialIcon).toBeInTheDocument();
	});

	it('renders an icon', () => {
		render(
			<SocialIcon
				data-testid='social-icon'
				socialName={
					socialMedia[0]
						.social_network as keyof typeof SocialTypes
				}
			/>,
		);
		const socialIcon = screen.getByTestId('social-icon');
		const iconClassName =
			SocialTypes[
				socialMedia[0]
					.social_network as keyof typeof SocialTypes
			];
		const icon = socialIcon.querySelector(
			`[data-icon=${iconClassName}]`,
		);

		expect(icon).toBeInTheDocument();
	});

	it('renders a span', () => {
		render(
			<SocialIcon
				data-testid='social-icon'
				socialName={
					socialMedia[0]
						.social_network as keyof typeof SocialTypes
				}
			/>,
		);
		const socialIcon = screen.getByTestId('social-icon');

		expect(socialIcon).toHaveProperty('tagName', 'SPAN');
	});

	it('renders a link', () => {
		render(
			<SocialIcon
				data-testid='social-icon'
				socialName={
					socialMedia[0]
						.social_network as keyof typeof SocialTypes
				}
				link={socialMedia[0].link}
			/>,
		);
		const socialIcon = screen.getByTestId('social-icon');

		expect(socialIcon).toBeInTheDocument();
		expect(socialIcon).toHaveAttribute(
			'href',
			socialMedia[0].link.url,
		);
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<SocialIcon
				data-testid='social-icon'
				socialName={
					socialMedia[0]
						.social_network as keyof typeof SocialTypes
				}
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
