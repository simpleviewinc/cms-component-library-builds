/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import SocialIcons from './SocialIcons';
import { socialMedia } from '../../utils/test-data';
import styles from './SocialIcons.module.css';

expect.extend(toHaveNoViolations);

describe('SocialIcons', () => {
	it('should render each link', () => {
		render(
			<SocialIcons
				links={socialMedia}
				data-testid='social-links'
			/>,
		);
		const socialLinks = screen.getByTestId('social-links');
		const items = Array.from(
			socialLinks.querySelectorAll(`.${styles.link}`),
		);

		expect(items.length === socialMedia.length).toBeTruthy();
	});

	it('should not render an icon if there is no link', () => {
		const someLinksAreMissing = socialMedia.map((sm, index) => {
			const magic8BallSaysYes = index % 2 === 1;

			if (magic8BallSaysYes) {
				return {
					...sm,
					link: {
						url: '',
					},
				};
			}
			return sm;
		});
		render(
			<SocialIcons
				links={someLinksAreMissing}
				data-testid='social-links'
			/>,
		);
		const socialLinks = screen.getByTestId('social-links');
		const items = Array.from(
			socialLinks.querySelectorAll(`.${styles.link}`),
		);

		expect(items.length !== socialMedia.length).toBeTruthy();
	});

	it('renders a title', () => {
		render(
			<SocialIcons
				links={socialMedia}
				title='Test Title'
				data-testid='social-links'
			/>,
		);
		const socialLinks = screen.getByTestId('social-links');
		const title = socialLinks.querySelector(`.${styles.title}`);

		expect(title).toHaveTextContent('Test Title');
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<SocialIcons links={socialMedia} />,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
