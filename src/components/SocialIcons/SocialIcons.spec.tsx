/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import SocialIcons from './SocialIcons';
import { socialMedia } from '../../utils/test-data';
import Link from '../Link';
import Icon from '../Icon';
import styles from './SocialIcons.module.css';

const links = socialMedia.map((link) => {
	const siteName = link.social_network.split(/[-_]/)[0];

	return (
		<li
			key={link.id}
			className={styles.item}
		>
			<Link
				className={styles.link}
				to={link.link}
				variant='inherit'
				aria-label={`visit our ${siteName} page`}
			>
				<Icon
					className={styles.icon}
					iconSize='md'
					aria-hidden='true'
					{...link.icon}
				/>
			</Link>
		</li>
	);
});

expect.extend(toHaveNoViolations);

describe('SocialIcons', () => {
	it('should render each link', () => {
		render(
			<SocialIcons data-testid='social-links'>
				{links}
			</SocialIcons>,
		);
		const socialLinks = screen.getByTestId('social-links');
		const items = Array.from(
			socialLinks.querySelectorAll(`.${styles.link}`),
		);

		expect(items.length === socialMedia.length).toBeTruthy();
	});

	it('should not render an icon if there is no link', () => {
		const someLinksAreMissing = socialMedia
			.map((sm, index) => {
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
			})
			.map((link) => (
				<li
					key={link.id}
					className={styles.item}
				>
					<Link
						className={styles.link}
						to={link.link}
						variant='inherit'
					>
						<Icon
							className={styles.icon}
							iconSize='md'
							aria-hidden='true'
							{...link.icon}
						/>
					</Link>
				</li>
			));
		render(
			<SocialIcons data-testid='social-links'>
				{someLinksAreMissing}
			</SocialIcons>,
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
				title='Test Title'
				data-testid='social-links'
			>
				{links}
			</SocialIcons>,
		);
		const socialLinks = screen.getByTestId('social-links');
		const title = socialLinks.querySelector(`.${styles.title}`);

		expect(title).toHaveTextContent('Test Title');
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<SocialIcons>{links}</SocialIcons>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
