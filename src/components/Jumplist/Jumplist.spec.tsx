/**
 * @jest-environment-options {"url": "https://granicus.com"}
 */

import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import Jumplist from './Jumplist';
import { Text } from '../Text';
import JumplistItem from './JumplistItem';
import { slugify } from '../../lib/urlLib';

expect.extend(toHaveNoViolations);

const DummyContent = () => (
	<Text
		as='p'
		variant='bodyLg'
		weight='regular'
	>
		At vero eos et accusamus et iusto odio dignissimos ducimus qui
		blanditiis praesentium voluptatum deleniti atque corrupti quos
		dolores et quas molestias excepturi sint occaecati cupiditate
		non provident, similique sunt in culpa qui officia deserunt
		mollitia animi, id est laborum et dolorum fuga. Et harum quidem
		rerum facilis est et expedita distinctio.
		<br />
		<br />
		Nam libero tempore, cum soluta nobis est eligendi optio cumque
		nihil impedit quo minus id quod maxime placeat facere possimus,
		omnis voluptas assumenda est, omnis dolor repellendus.
		Temporibus autem quibusdam et aut officiis debitis aut rerum
		necessitatibus saepe eveniet ut et voluptates repudiandae.
	</Text>
);

const items = [
	<JumplistItem
		key='2'
		title='Heading Style 2'
		titleVariant='displayMd'
	>
		<DummyContent />
	</JumplistItem>,
	<JumplistItem
		key='3'
		title='Heading Style 3'
		titleVariant='displaySm'
	>
		<DummyContent />
	</JumplistItem>,
	<JumplistItem
		key='4'
		title='Heading Style 4'
		titleVariant='displayXs'
	>
		<DummyContent />
	</JumplistItem>,
];

describe('Jumplist', () => {
	it('should display the title, nav with correct links, and content', () => {
		render(
			<Jumplist
				title='test-title'
				items={items}
			/>,
		);

		const link = screen.getByRole('link', {
			name: 'Heading Style 2',
		});

		expect(screen.getByText('test-title')).toBeVisible();
		expect(link).toBeVisible();
		expect((link as HTMLAnchorElement).href).toBe(
			`https://granicus.com/#${slugify('Heading Style 2')}`,
		);
		expect(
			screen.getByRole('heading', { name: 'Heading Style 2' }),
		).toBeVisible();
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<Jumplist
				title='test-title'
				items={items}
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
