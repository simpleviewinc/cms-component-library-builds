/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import Image, { ImageProps } from './Image';

expect.extend(toHaveNoViolations);

// Arrange
const dummyData: ImageProps = {
	id: '138_3_10613',
	sources: [
		{
			imageUrl:
				'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_799,q_65,w_1920,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
			minScreenWidth: '1440px',
			imageFormat: 'avif',
		},
		{
			imageUrl:
				'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_webp,g_xy_center,h_799,q_65,w_1920,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
			minScreenWidth: '1440px',
			imageFormat: 'webp',
		},
		{
			imageUrl:
				'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,g_xy_center,h_799,q_65,w_1920,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
			minScreenWidth: '1440px',
			imageFormat: 'jpg',
		},
		{
			imageUrl:
				'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_599,q_65,w_1400,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
			minScreenWidth: '1024px',
			imageFormat: 'avif',
		},
		{
			imageUrl:
				'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_webp,g_xy_center,h_599,q_65,w_1400,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
			minScreenWidth: '1024px',
			imageFormat: 'webp',
		},
		{
			imageUrl:
				'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,g_xy_center,h_599,q_65,w_1400,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
			minScreenWidth: '1024px',
			imageFormat: 'jpg',
		},
		{
			imageUrl:
				'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_426,q_65,w_1024,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
			minScreenWidth: '640px',
			imageFormat: 'avif',
		},
		{
			imageUrl:
				'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_webp,g_xy_center,h_426,q_65,w_1024,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
			minScreenWidth: '640px',
			imageFormat: 'webp',
		},
		{
			imageUrl:
				'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,g_xy_center,h_426,q_65,w_1024,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
			minScreenWidth: '640px',
			imageFormat: 'jpg',
		},
		{
			imageUrl:
				'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_996,q_65,w_640,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
			imageFormat: 'avif',
		},
		{
			imageUrl:
				'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_webp,g_xy_center,h_996,q_65,w_640,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
			imageFormat: 'webp',
		},
	],
	defaultSource: {
		imageUrl:
			'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,g_xy_center,h_996,q_65,w_640,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
		width: 640,
		height: 996,
	},
	altText: 'SC Pride',
};

describe('Image', () => {
	it('renders <source> tags and an <img> tag', () => {
		// Act
		render(
			<Image
				id={dummyData.id}
				sources={dummyData.sources}
				defaultSource={dummyData.defaultSource}
				altText={dummyData.altText}
			/>,
		);
		// Assert
		const sources = document.querySelectorAll('source');
		const img = document.querySelector('img');
		expect(sources.length && img).toBeTruthy();
	});

	it("lazy-loads the image even if we don't pass it a loading prop", () => {
		// Act
		render(
			<Image
				id={dummyData.id}
				sources={dummyData.sources}
				defaultSource={dummyData.defaultSource}
				altText={dummyData.altText}
			/>,
		);
		// Assert
		const img = document.querySelector('img');
		expect(img?.getAttribute('loading') === 'lazy').toBeTruthy();
	});

	it('adds alt text', () => {
		// Act
		render(
			<Image
				id={dummyData.id}
				sources={dummyData.sources}
				defaultSource={dummyData.defaultSource}
				altText={dummyData.altText}
			/>,
		);
		// Assert
		const img = document.querySelector('img');
		expect(img?.getAttribute('alt') === 'SC Pride').toBeTruthy();
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<Image
				id={dummyData.id}
				sources={dummyData.sources}
				defaultSource={dummyData.defaultSource}
				altText={dummyData.altText}
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
