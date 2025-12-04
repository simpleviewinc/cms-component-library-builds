/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { faCactus } from '@fortawesome/pro-solid-svg-icons';
import FooterHighlights from './FooterHighlights';
import { ImageType } from '../Image';
import Icon from '../Icon';

expect.extend(toHaveNoViolations);

const asset: ImageType = {
	id: 'image-id',
	altText: 'dummy text',
	sources: [
		{
			imageUrl:
				'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_550,q_65,w_400,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
			minScreenWidth: '400px',
		},
		{
			imageUrl:
				'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_550,q_65,w_600,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
			minScreenWidth: '600px',
		},
		{
			imageUrl:
				'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_550,q_65,w_938,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
			minScreenWidth: '900px',
		},
	],
	defaultSource: {
		imageUrl:
			'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_550,q_65,w_938,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
	},
};

const icon: React.FunctionComponentElement<typeof Icon> = (
	<Icon
		data-testid='icon'
		def={faCactus}
		widthType='inherit'
		iconSize='custom'
		style={{ fontSize: '63px', color: 'white' }}
	/>
);

const slide = {
	title: 'Call to Action Title',
	description:
		'Lorem ipsum dolor sit amet, consectetur adipiscing elit',
	image: asset,
	link: {
		url: 'https://simpleviewinc.com',
	},
	icon,
};

describe('FooterHighlights', () => {
	it('should display the title with link, description, icon, and background image', () => {
		render(<FooterHighlights slides={[slide]} />);

		expect(screen.getByText(slide.title)).toBeVisible();
		expect(
			screen
				.getByRole('link', { name: slide.title })
				.getAttribute('href'),
		).toBe(slide.link.url);
		expect(screen.getByText(slide.description)).toBeVisible();
		expect(screen.getByTestId('icon')).toBeVisible();
		expect(
			screen.getByRole('img', {
				name: asset.altText,
			}),
		).toBeVisible();
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<FooterHighlights slides={[slide]} />,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
