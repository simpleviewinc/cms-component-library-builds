/* eslint-disable testing-library/no-node-access */
import React, { useState } from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import userEvent from '@testing-library/user-event';
import LightboxMedia from './LightboxMedia';
import { LightboxImageProps } from './LightboxImage';
import { LightboxSliderProps } from '../LightboxSlider';
import { LightboxVideoProps } from '../LightboxVideo';
import LightboxButton from '../LightboxButton';
import Image from '../Image';
import {
	mediaGallery,
	lodging,
	restaurant,
} from '../../utils/test-data';
import { getAssetUrl } from '../../utils/utils';

expect.extend(toHaveNoViolations);

jest.mock('react', () => ({
	...jest.requireActual('react'),
	useEffect: jest.fn(),
}));

export type DemoProps = {
	type: 'slider' | 'video' | 'image';
	media?:
		| LightboxSliderProps
		| LightboxVideoProps
		| LightboxImageProps;
};

describe('LightboxMedia', () => {
	const Demo = ({
		type = 'image',
		media = { id: '1', defaultSource: { url: '' } },
	}: DemoProps) => {
		const [lightBoxOpen, setLightBoxOpen] = useState<
			boolean | boolean[]
		>(false);
		return (
			<>
				<div
					style={{
						position: 'relative',
						width: '50%',
						height: '50%',
						margin: '5%',
					}}
				>
					<LightboxButton
						data-testid='lightbox-btn'
						isOpen={lightBoxOpen}
						setIsOpen={setLightBoxOpen}
					>
						<h5>{`Click me, I'm a LightboxMedia Component`}</h5>
						<Image
							id={mediaGallery.asset._id}
							defaultSource={{
								url: getAssetUrl({
									asset: mediaGallery.asset,
								}),
							}}
						/>
					</LightboxButton>
				</div>
				<LightboxMedia
					isOpen={lightBoxOpen}
					setIsOpen={setLightBoxOpen}
					type={type}
					media={media}
					data-testid='lightbox-media'
				/>
			</>
		);
	};

	it('renders the lightbox media component', () => {
		render(
			<Demo
				type='image'
				media={{
					id: '1',
					defaultSource: { url: '' },
				}}
			/>,
		);
		const component = screen.getByTestId('lightbox-media');
		expect(component).toBeInTheDocument();
	});

	it('renders video element and caption', async () => {
		const user = userEvent.setup();
		const testSource = 'https://youtu.be/UYvYYGDJ8Ko';
		const testCaption = 'Test caption';
		render(
			<Demo
				type='video'
				media={{
					source: testSource,
					caption: testCaption,
					isOpen: true,
				}}
			/>,
		);

		await user.click(screen.getByTestId('lightbox-btn'));
		const renderedCaption = screen.getByText(testCaption);
		expect(renderedCaption).toBeDefined();
	});

	it('renders slider source, credit, and caption', async () => {
		const user = userEvent.setup();
		const testUrl = getAssetUrl({ asset: mediaGallery.asset });
		const testCredit = 'Test credit';
		const testCaption = 'Test caption';
		render(
			<Demo
				type='image'
				media={{
					id: '1',
					defaultSource: { url: testUrl },
					credit: testCredit,
					caption: testCaption,
				}}
			/>,
		);
		await user.click(screen.getByTestId('lightbox-btn'));
		const imageComponent = screen.getByTestId('lightbox-media');
		const imageSource = imageComponent.querySelector('img');
		expect(imageSource).toHaveAttribute('src', testUrl);

		const renderedCredit = screen.getByText(testCredit);
		expect(renderedCredit).toBeDefined();

		const renderedCaption = screen.getByText(testCaption);
		expect(renderedCaption).toBeDefined();
	});

	it('renders slider sources and captions', async () => {
		const user = userEvent.setup();
		const testItems = [mediaGallery, lodging, restaurant];
		const mappedTestSliderItems = testItems.map((item) => ({
			_id: item._id,
			source: getAssetUrl({ asset: item.asset, isVideo: true }),
			type: item.asset.type,
			defaultImage: getAssetUrl({ asset: item.asset }),
			caption:
				'Lorem ipsum dolor sit amet, consectetur adipiscing elit',
		}));
		render(
			<Demo
				type='slider'
				media={{
					items: mappedTestSliderItems,
					showDots: true,
					isOpen: true,
				}}
			/>,
		);
		await user.click(screen.getByTestId('lightbox-btn'));
		const sliderComponent = screen.getByTestId('lightbox-media');
		const mediaSources =
			sliderComponent.querySelectorAll('img, video');
		mediaSources.forEach((source, i) => {
			expect(source).toHaveAttribute('src', testItems[i]?.source);
		});
		const mediaSlides = sliderComponent.querySelectorAll(
			'.swiper-slide > p',
		);
		mediaSlides.forEach((slide) => {
			expect(slide).toHaveTextContent(
				'Lorem ipsum dolor sit amet, consectetur adipiscing elit',
			);
		});
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<Demo
				type='image'
				media={{
					id: '1',
					defaultSource: { url: '' },
				}}
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
