/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import NavLogo from './NavLogo';
import { LinkAsset } from '../Link';
import { ImageProps } from '../Image';

import DemoSvg from './DemoSvg';

expect.extend(toHaveNoViolations);

const linkProp: LinkAsset = { url: '/', target: '_self' };
const assetProp: ImageProps = {
	id: 'logo',
	defaultSource: {
		imageUrl:
			'https://www.simpleviewinc.com/includes/public/assets/shared/logos/logo-simpleview.svg',
	},
	altText: 'Simpleview Logo',
	loading: 'eager',
};

describe('NavLogo', () => {
	it('renders an image asset logo', () => {
		render(
			<NavLogo
				link={linkProp}
				asset={assetProp}
			/>,
		);

		expect(
			screen.getByAltText('Simpleview Logo'),
		).toBeInTheDocument();
	});

	it('renders an SVG asset logo', () => {
		render(
			<NavLogo
				link={linkProp}
				asset={<DemoSvg />}
			/>,
		);

		expect(screen.getByTestId('demo-svg')).toBeInTheDocument();
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<NavLogo
				link={linkProp}
				asset={assetProp}
			/>,
		);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});
});
