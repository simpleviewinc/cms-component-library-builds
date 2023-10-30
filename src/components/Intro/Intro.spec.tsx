/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import Intro from './Intro';
import styles from './Intro.module.css';

expect.extend(toHaveNoViolations);

const title = 'Welcome To Our Destination';
const body = `Just my luck, no ice. Yeah, but John, if The Pirates of the Caribbean breaks down, the pirates don't eat the tourists. Do you have any idea how long it takes those cups to decompose. Yeah, but John, if The Pirates of the Caribbean breaks down, the pirates don't eat the tourists.`;

describe('Intro', () => {
	it('renders a title, body, and call to action', () => {
		render(
			<Intro
				title={title}
				body={body}
				ctaText='Is Button'
				ctaLink={{ url: '/' }}
				data-testid='test-intro'
			/>,
		);
		const intro = screen.getByTestId('test-intro');
		const thisTitle = intro.querySelector(
			`.${styles['intro-title']}`,
		);
		const titleIsH1 = thisTitle?.tagName === 'H1';
		const thisBody = intro.querySelector(
			`.${styles['intro-body']}`,
		);
		const cta = intro.querySelector(`.${styles['intro-cta']}`);

		expect(thisTitle).toBeTruthy();
		expect(titleIsH1).toBeTruthy();
		expect(thisBody).toBeTruthy();
		expect(cta).toBeTruthy();
	});

	it('renders an h2 tag', () => {
		render(
			<Intro
				title={title}
				body={body}
				heading={2}
				data-testid='test-intro'
			/>,
		);
		const intro = screen.getByTestId('test-intro');
		const thisTitle = intro.querySelector(
			`.${styles['intro-title']}`,
		);
		const titleIsH2 = thisTitle?.tagName === 'H2';

		expect(titleIsH2).toBeTruthy();
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<Intro
				title={title}
				body={body}
				heading={2}
				data-testid='test-intro'
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
