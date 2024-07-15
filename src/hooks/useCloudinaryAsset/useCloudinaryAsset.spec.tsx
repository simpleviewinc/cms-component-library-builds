/* eslint-disable testing-library/no-node-access */
import useCloudinaryAsset, {
	GenerateSourcesProps,
} from './useCloudinaryAsset';

describe('useCloudinaryAsset', () => {
	it('generates sources from an image ID', () => {
		const args: GenerateSourcesProps = {
			asset: 'crm/demo/unnamed_82D106F1-5056-A36A-098DEBAD3FCE4495-82cf049f5056a36_82d2c2cb-5056-a36a-09d3f91e1d72d2c3',
			defaultSize: {
				width: 768,
				aspect: 3 / 2,
			},
			sizes: [
				{
					minScreenWidth: '1024px',
					width: 2160,
					aspect: 21 / 9,
				},
				{
					minScreenWidth: '768px',
					width: 1024,
					aspect: 16 / 9,
				},
			],
			defaultFormat: 'jpg',
			formats: ['avif', 'webp', 'jpg'],
			gravity: { x: 1100, y: 600 },
		};

		const { generateSources } = useCloudinaryAsset();
		const { defaultSource, sources } = generateSources(args);

		expect(defaultSource).toMatchObject({
			imageUrl:
				'https://res.cloudinary.com/simpleview/image/upload/c_fill,g_xy_center,h_926,w_2160,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_576,w_1024,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_512,w_768,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_926,w_2160,x_1100,y_600/f_webp/q_65/c_fill,g_xy_center,h_576,w_1024,x_1100,y_600/f_webp/q_65/c_fill,g_xy_center,h_512,w_768,x_1100,y_600/f_webp/q_65/c_fill,g_xy_center,h_926,w_2160,x_1100,y_600/f_jpg/q_65/c_fill,g_xy_center,h_576,w_1024,x_1100,y_600/f_jpg/q_65/c_fill,g_xy_center,h_512,w_768,x_1100,y_600/f_jpg/q_65/c_fill,g_xy_center,h_512,w_768,x_1100,y_600/f_jpg/q_65/v1/crm/demo/unnamed_82D106F1-5056-A36A-098DEBAD3FCE4495-82cf049f5056a36_82d2c2cb-5056-a36a-09d3f91e1d72d2c3?_a=DATAdtAAZAA0',
			width: 768,
			height: 512,
		});

		expect(sources).toMatchObject([
			{
				imageUrl:
					'https://res.cloudinary.com/simpleview/image/upload/c_fill,g_xy_center,h_926,w_2160,x_1100,y_600/f_avif/q_65/v1/crm/demo/unnamed_82D106F1-5056-A36A-098DEBAD3FCE4495-82cf049f5056a36_82d2c2cb-5056-a36a-09d3f91e1d72d2c3?_a=DATAdtAAZAA0',
				imageFormat: 'avif',
				minScreenWidth: '1024px',
			},
			{
				imageUrl:
					'https://res.cloudinary.com/simpleview/image/upload/c_fill,g_xy_center,h_926,w_2160,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_576,w_1024,x_1100,y_600/f_avif/q_65/v1/crm/demo/unnamed_82D106F1-5056-A36A-098DEBAD3FCE4495-82cf049f5056a36_82d2c2cb-5056-a36a-09d3f91e1d72d2c3?_a=DATAdtAAZAA0',
				imageFormat: 'avif',
				minScreenWidth: '768px',
			},
			{
				imageUrl:
					'https://res.cloudinary.com/simpleview/image/upload/c_fill,g_xy_center,h_926,w_2160,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_576,w_1024,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_512,w_768,x_1100,y_600/f_avif/q_65/v1/crm/demo/unnamed_82D106F1-5056-A36A-098DEBAD3FCE4495-82cf049f5056a36_82d2c2cb-5056-a36a-09d3f91e1d72d2c3?_a=DATAdtAAZAA0',
				imageFormat: 'avif',
			},
			{
				imageUrl:
					'https://res.cloudinary.com/simpleview/image/upload/c_fill,g_xy_center,h_926,w_2160,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_576,w_1024,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_512,w_768,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_926,w_2160,x_1100,y_600/f_webp/q_65/v1/crm/demo/unnamed_82D106F1-5056-A36A-098DEBAD3FCE4495-82cf049f5056a36_82d2c2cb-5056-a36a-09d3f91e1d72d2c3?_a=DATAdtAAZAA0',
				imageFormat: 'webp',
				minScreenWidth: '1024px',
			},
			{
				imageUrl:
					'https://res.cloudinary.com/simpleview/image/upload/c_fill,g_xy_center,h_926,w_2160,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_576,w_1024,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_512,w_768,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_926,w_2160,x_1100,y_600/f_webp/q_65/c_fill,g_xy_center,h_576,w_1024,x_1100,y_600/f_webp/q_65/v1/crm/demo/unnamed_82D106F1-5056-A36A-098DEBAD3FCE4495-82cf049f5056a36_82d2c2cb-5056-a36a-09d3f91e1d72d2c3?_a=DATAdtAAZAA0',
				imageFormat: 'webp',
				minScreenWidth: '768px',
			},
			{
				imageUrl:
					'https://res.cloudinary.com/simpleview/image/upload/c_fill,g_xy_center,h_926,w_2160,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_576,w_1024,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_512,w_768,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_926,w_2160,x_1100,y_600/f_webp/q_65/c_fill,g_xy_center,h_576,w_1024,x_1100,y_600/f_webp/q_65/c_fill,g_xy_center,h_512,w_768,x_1100,y_600/f_webp/q_65/v1/crm/demo/unnamed_82D106F1-5056-A36A-098DEBAD3FCE4495-82cf049f5056a36_82d2c2cb-5056-a36a-09d3f91e1d72d2c3?_a=DATAdtAAZAA0',
				imageFormat: 'webp',
			},
			{
				imageUrl:
					'https://res.cloudinary.com/simpleview/image/upload/c_fill,g_xy_center,h_926,w_2160,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_576,w_1024,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_512,w_768,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_926,w_2160,x_1100,y_600/f_webp/q_65/c_fill,g_xy_center,h_576,w_1024,x_1100,y_600/f_webp/q_65/c_fill,g_xy_center,h_512,w_768,x_1100,y_600/f_webp/q_65/c_fill,g_xy_center,h_926,w_2160,x_1100,y_600/f_jpg/q_65/v1/crm/demo/unnamed_82D106F1-5056-A36A-098DEBAD3FCE4495-82cf049f5056a36_82d2c2cb-5056-a36a-09d3f91e1d72d2c3?_a=DATAdtAAZAA0',
				imageFormat: 'jpg',
				minScreenWidth: '1024px',
			},
			{
				imageUrl:
					'https://res.cloudinary.com/simpleview/image/upload/c_fill,g_xy_center,h_926,w_2160,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_576,w_1024,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_512,w_768,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_926,w_2160,x_1100,y_600/f_webp/q_65/c_fill,g_xy_center,h_576,w_1024,x_1100,y_600/f_webp/q_65/c_fill,g_xy_center,h_512,w_768,x_1100,y_600/f_webp/q_65/c_fill,g_xy_center,h_926,w_2160,x_1100,y_600/f_jpg/q_65/c_fill,g_xy_center,h_576,w_1024,x_1100,y_600/f_jpg/q_65/v1/crm/demo/unnamed_82D106F1-5056-A36A-098DEBAD3FCE4495-82cf049f5056a36_82d2c2cb-5056-a36a-09d3f91e1d72d2c3?_a=DATAdtAAZAA0',
				imageFormat: 'jpg',
				minScreenWidth: '768px',
			},
			{
				imageUrl:
					'https://res.cloudinary.com/simpleview/image/upload/c_fill,g_xy_center,h_926,w_2160,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_576,w_1024,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_512,w_768,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_926,w_2160,x_1100,y_600/f_webp/q_65/c_fill,g_xy_center,h_576,w_1024,x_1100,y_600/f_webp/q_65/c_fill,g_xy_center,h_512,w_768,x_1100,y_600/f_webp/q_65/c_fill,g_xy_center,h_926,w_2160,x_1100,y_600/f_jpg/q_65/c_fill,g_xy_center,h_576,w_1024,x_1100,y_600/f_jpg/q_65/c_fill,g_xy_center,h_512,w_768,x_1100,y_600/f_jpg/q_65/v1/crm/demo/unnamed_82D106F1-5056-A36A-098DEBAD3FCE4495-82cf049f5056a36_82d2c2cb-5056-a36a-09d3f91e1d72d2c3?_a=DATAdtAAZAA0',
				imageFormat: 'jpg',
			},
		]);
	});

	it('generates sources from an image URL', () => {
		const args: GenerateSourcesProps = {
			asset: 'https://assets.simpleviewinc.com/simpleview/image/upload/c_limit,h_250,q_75,w_300/v1/clients/base/2024_Simpleview_MKE_086__99ada467-2f7d-4424-bee0-5ec080a7e9b6.jpg',
			defaultSize: {
				width: 768,
				aspect: 3 / 2,
			},
			sizes: [
				{
					minScreenWidth: '1024px',
					width: 2160,
					aspect: 21 / 9,
				},
				{
					minScreenWidth: '768px',
					width: 1024,
					aspect: 16 / 9,
				},
			],
			defaultFormat: 'jpg',
			formats: ['avif', 'webp', 'jpg'],
			gravity: { x: 1100, y: 600 },
		};

		const { generateSources } = useCloudinaryAsset();
		const { defaultSource, sources } = generateSources(args);

		expect(defaultSource).toMatchObject({
			imageUrl:
				'https://res.cloudinary.com/simpleview/image/fetch/c_fill,g_xy_center,h_926,w_2160,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_576,w_1024,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_512,w_768,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_926,w_2160,x_1100,y_600/f_webp/q_65/c_fill,g_xy_center,h_576,w_1024,x_1100,y_600/f_webp/q_65/c_fill,g_xy_center,h_512,w_768,x_1100,y_600/f_webp/q_65/c_fill,g_xy_center,h_926,w_2160,x_1100,y_600/f_jpg/q_65/c_fill,g_xy_center,h_576,w_1024,x_1100,y_600/f_jpg/q_65/c_fill,g_xy_center,h_512,w_768,x_1100,y_600/f_jpg/q_65/c_fill,g_xy_center,h_512,w_768,x_1100,y_600/f_jpg/q_65/https://assets.simpleviewinc.com/simpleview/image/upload/c_limit%2Ch_250%2Cq_75%2Cw_300/v1/clients/base/2024_Simpleview_MKE_086__99ada467-2f7d-4424-bee0-5ec080a7e9b6.jpg?_a=DATAdtAAZAA0',
			width: 768,
			height: 512,
		});

		expect(sources).toMatchObject([
			{
				imageUrl:
					'https://res.cloudinary.com/simpleview/image/fetch/c_fill,g_xy_center,h_926,w_2160,x_1100,y_600/f_avif/q_65/https://assets.simpleviewinc.com/simpleview/image/upload/c_limit%2Ch_250%2Cq_75%2Cw_300/v1/clients/base/2024_Simpleview_MKE_086__99ada467-2f7d-4424-bee0-5ec080a7e9b6.jpg?_a=DATAdtAAZAA0',
				imageFormat: 'avif',
				minScreenWidth: '1024px',
			},
			{
				imageUrl:
					'https://res.cloudinary.com/simpleview/image/fetch/c_fill,g_xy_center,h_926,w_2160,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_576,w_1024,x_1100,y_600/f_avif/q_65/https://assets.simpleviewinc.com/simpleview/image/upload/c_limit%2Ch_250%2Cq_75%2Cw_300/v1/clients/base/2024_Simpleview_MKE_086__99ada467-2f7d-4424-bee0-5ec080a7e9b6.jpg?_a=DATAdtAAZAA0',
				imageFormat: 'avif',
				minScreenWidth: '768px',
			},
			{
				imageUrl:
					'https://res.cloudinary.com/simpleview/image/fetch/c_fill,g_xy_center,h_926,w_2160,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_576,w_1024,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_512,w_768,x_1100,y_600/f_avif/q_65/https://assets.simpleviewinc.com/simpleview/image/upload/c_limit%2Ch_250%2Cq_75%2Cw_300/v1/clients/base/2024_Simpleview_MKE_086__99ada467-2f7d-4424-bee0-5ec080a7e9b6.jpg?_a=DATAdtAAZAA0',
				imageFormat: 'avif',
			},
			{
				imageUrl:
					'https://res.cloudinary.com/simpleview/image/fetch/c_fill,g_xy_center,h_926,w_2160,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_576,w_1024,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_512,w_768,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_926,w_2160,x_1100,y_600/f_webp/q_65/https://assets.simpleviewinc.com/simpleview/image/upload/c_limit%2Ch_250%2Cq_75%2Cw_300/v1/clients/base/2024_Simpleview_MKE_086__99ada467-2f7d-4424-bee0-5ec080a7e9b6.jpg?_a=DATAdtAAZAA0',
				imageFormat: 'webp',
				minScreenWidth: '1024px',
			},
			{
				imageUrl:
					'https://res.cloudinary.com/simpleview/image/fetch/c_fill,g_xy_center,h_926,w_2160,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_576,w_1024,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_512,w_768,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_926,w_2160,x_1100,y_600/f_webp/q_65/c_fill,g_xy_center,h_576,w_1024,x_1100,y_600/f_webp/q_65/https://assets.simpleviewinc.com/simpleview/image/upload/c_limit%2Ch_250%2Cq_75%2Cw_300/v1/clients/base/2024_Simpleview_MKE_086__99ada467-2f7d-4424-bee0-5ec080a7e9b6.jpg?_a=DATAdtAAZAA0',
				imageFormat: 'webp',
				minScreenWidth: '768px',
			},
			{
				imageUrl:
					'https://res.cloudinary.com/simpleview/image/fetch/c_fill,g_xy_center,h_926,w_2160,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_576,w_1024,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_512,w_768,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_926,w_2160,x_1100,y_600/f_webp/q_65/c_fill,g_xy_center,h_576,w_1024,x_1100,y_600/f_webp/q_65/c_fill,g_xy_center,h_512,w_768,x_1100,y_600/f_webp/q_65/https://assets.simpleviewinc.com/simpleview/image/upload/c_limit%2Ch_250%2Cq_75%2Cw_300/v1/clients/base/2024_Simpleview_MKE_086__99ada467-2f7d-4424-bee0-5ec080a7e9b6.jpg?_a=DATAdtAAZAA0',
				imageFormat: 'webp',
			},
			{
				imageUrl:
					'https://res.cloudinary.com/simpleview/image/fetch/c_fill,g_xy_center,h_926,w_2160,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_576,w_1024,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_512,w_768,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_926,w_2160,x_1100,y_600/f_webp/q_65/c_fill,g_xy_center,h_576,w_1024,x_1100,y_600/f_webp/q_65/c_fill,g_xy_center,h_512,w_768,x_1100,y_600/f_webp/q_65/c_fill,g_xy_center,h_926,w_2160,x_1100,y_600/f_jpg/q_65/https://assets.simpleviewinc.com/simpleview/image/upload/c_limit%2Ch_250%2Cq_75%2Cw_300/v1/clients/base/2024_Simpleview_MKE_086__99ada467-2f7d-4424-bee0-5ec080a7e9b6.jpg?_a=DATAdtAAZAA0',
				imageFormat: 'jpg',
				minScreenWidth: '1024px',
			},
			{
				imageUrl:
					'https://res.cloudinary.com/simpleview/image/fetch/c_fill,g_xy_center,h_926,w_2160,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_576,w_1024,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_512,w_768,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_926,w_2160,x_1100,y_600/f_webp/q_65/c_fill,g_xy_center,h_576,w_1024,x_1100,y_600/f_webp/q_65/c_fill,g_xy_center,h_512,w_768,x_1100,y_600/f_webp/q_65/c_fill,g_xy_center,h_926,w_2160,x_1100,y_600/f_jpg/q_65/c_fill,g_xy_center,h_576,w_1024,x_1100,y_600/f_jpg/q_65/https://assets.simpleviewinc.com/simpleview/image/upload/c_limit%2Ch_250%2Cq_75%2Cw_300/v1/clients/base/2024_Simpleview_MKE_086__99ada467-2f7d-4424-bee0-5ec080a7e9b6.jpg?_a=DATAdtAAZAA0',
				imageFormat: 'jpg',
				minScreenWidth: '768px',
			},
			{
				imageUrl:
					'https://res.cloudinary.com/simpleview/image/fetch/c_fill,g_xy_center,h_926,w_2160,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_576,w_1024,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_512,w_768,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_926,w_2160,x_1100,y_600/f_webp/q_65/c_fill,g_xy_center,h_576,w_1024,x_1100,y_600/f_webp/q_65/c_fill,g_xy_center,h_512,w_768,x_1100,y_600/f_webp/q_65/c_fill,g_xy_center,h_926,w_2160,x_1100,y_600/f_jpg/q_65/c_fill,g_xy_center,h_576,w_1024,x_1100,y_600/f_jpg/q_65/c_fill,g_xy_center,h_512,w_768,x_1100,y_600/f_jpg/q_65/https://assets.simpleviewinc.com/simpleview/image/upload/c_limit%2Ch_250%2Cq_75%2Cw_300/v1/clients/base/2024_Simpleview_MKE_086__99ada467-2f7d-4424-bee0-5ec080a7e9b6.jpg?_a=DATAdtAAZAA0',
				imageFormat: 'jpg',
			},
		]);
	});
});
