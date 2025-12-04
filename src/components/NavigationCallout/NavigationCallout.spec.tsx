/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { faHelicopterSymbol } from '@fortawesome/pro-solid-svg-icons';
import Icon from '../Icon';
import NavigationCallout from './NavigationCallout';
import '@testing-library/jest-dom';

expect.extend(toHaveNoViolations);

const asset = {
	id: 'image-id',
	sources: [
		{
			imageUrl:
				'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_455,q_65,w_330,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
			minScreenWidth: '330px',
		},
	],
	defaultSource: {
		imageUrl:
			'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_455,q_65,w_330,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
		width: 330,
		height: 455,
	},
	credits: 'Some credit',
};

const iconComponent: React.FunctionComponentElement<typeof Icon> = (
	<Icon
		def={faHelicopterSymbol}
		widthType='inherit'
		iconSize='custom'
		style={{ fontSize: '5rem', color: 'white' }}
	/>
);

describe('NavigationCallout', () => {
	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<NavigationCallout
				title='title'
				buttonLabel='buttonLabel'
				buttonUrl='buttonUrl'
				icon={iconComponent}
				image={asset}
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
	it('should render the title', () => {
		const title = 'Some title';
		render(
			<NavigationCallout
				title={title}
				buttonLabel='buttonLabel'
				buttonUrl='buttonUrl'
				icon={iconComponent}
				image={asset}
			/>,
		);
		expect(screen.getByText(title)).toBeVisible();
	});
	it('should render the button', () => {
		render(
			<NavigationCallout
				title='title'
				buttonLabel='buttonLabel'
				buttonUrl='buttonUrl'
				icon={iconComponent}
				image={asset}
			/>,
		);
		expect(screen.getByText('buttonLabel')).toBeVisible();
	});
	it('should render the icon', () => {
		const icon: React.FunctionComponentElement<typeof Icon> = (
			<Icon
				def={faHelicopterSymbol}
				widthType='inherit'
				iconSize='custom'
				style={{ fontSize: '5rem', color: 'white' }}
				data-testid='icon'
			/>
		);
		render(
			<NavigationCallout
				title='title'
				buttonLabel='buttonLabel'
				buttonUrl='buttonUrl'
				icon={icon}
				image={asset}
			/>,
		);
		expect(screen.getByTestId('icon')).toBeVisible();
	});
	it('should render the image', () => {
		const altText = 'Some alt text';
		const image = {
			id: 'image-id',
			sources: [
				{
					imageUrl:
						'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_455,q_65,w_330,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					minScreenWidth: '330px',
				},
			],
			defaultSource: {
				imageUrl:
					'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_455,q_65,w_330,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
				width: 330,
				height: 455,
			},
			credits: 'Some credit',
			altText,
		};
		render(
			<NavigationCallout
				title='title'
				buttonLabel='buttonLabel'
				buttonUrl='buttonUrl'
				icon={iconComponent}
				image={image}
			/>,
		);
		expect(
			screen.getByRole('img', { name: altText }),
		).toBeVisible();
	});
});
