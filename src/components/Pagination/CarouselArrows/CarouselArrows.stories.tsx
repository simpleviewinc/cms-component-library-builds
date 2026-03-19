import { Meta, StoryFn } from '@storybook/react-webpack5';
import React, { useEffect, useState } from 'react';

import CarouselArrows from './CarouselArrows';
import ActiveSlideIndicator from '../ActiveSlideIndicator';

export default {
	title: 'System Assets/Pagination/Carousel Arrows',
	component: CarouselArrows,
} as Meta<typeof CarouselArrows>;

const Template: StoryFn<typeof CarouselArrows> = (args) => {
	const {
		size,
		variant,
		prevIcon,
		nextIcon,
		isNextDisabled,
		isPrevDisabled,
	} = args;

	const handleButtonClick = (dir: string) => {
		// eslint-disable-next-line no-console
		console.log({ dir });
	};

	return (
		<div style={{ display: 'flex' }}>
			<div
				style={{
					width: '100%',
					padding: '1rem',
					backgroundColor: '#fff',
					height: '12rem',
				}}
			>
				<div
					style={{
						width: '6rem',
						display: 'flex',
						flexDirection: 'column',
					}}
				>
					<CarouselArrows
						size={size}
						variant={variant}
						prevIcon={prevIcon}
						nextIcon={nextIcon}
						onButtonClick={handleButtonClick}
						isNextDisabled={isNextDisabled}
						isPrevDisabled={isPrevDisabled}
					/>
				</div>
			</div>
			<div
				style={{
					width: '100%',
					padding: '1rem',
					backgroundColor: '#F4F5F7',
					height: '12rem',
				}}
			>
				<div
					style={{
						width: '6rem',
						display: 'flex',
						flexDirection: 'column',
					}}
				>
					<CarouselArrows
						size={size}
						variant={variant}
						prevIcon={prevIcon}
						nextIcon={nextIcon}
						onButtonClick={handleButtonClick}
						isNextDisabled={isNextDisabled}
						isPrevDisabled={isPrevDisabled}
					/>
				</div>
			</div>
			<div
				style={{
					width: '100%',
					padding: '1rem',
					backgroundColor: '#000',
					height: '12rem',
				}}
			>
				<div
					style={{
						width: '6rem',
						display: 'flex',
						flexDirection: 'column',
					}}
				>
					<CarouselArrows
						size={size}
						variant={variant}
						prevIcon={prevIcon}
						nextIcon={nextIcon}
						onButtonClick={handleButtonClick}
						isNextDisabled={isNextDisabled}
						isPrevDisabled={isPrevDisabled}
					/>
				</div>
			</div>
		</div>
	);
};

export const StandardButtons = Template.bind({});
StandardButtons.args = {
	size: 'small',
	variant: 'primary',
};

const FunctionalTemplate: StoryFn<typeof CarouselArrows> = (args) => {
	const { size, variant, prevIcon, nextIcon } = args;
	const backgroundColors = [
		'#e9d7fe',
		'#d6bbfb',
		'#b692f6',
		'#9e77ed',
		'#7f56d9',
		'#6941c6',
		'#53389e',
		'#42307d',
		'#2c1c5f',
		'#000',
	];

	const [activeSlide, setActiveSlide] = useState(0);
	const [prevDisabled, setPrevDisabled] = useState(true);
	const [nextDisabled, setNextDisabled] = useState(false);

	const handleButtonClick = (dir: string) => {
		if (dir === 'prev') {
			if (activeSlide - 1 === 0) {
				setPrevDisabled(true);
				setNextDisabled(false);
			} else {
				setPrevDisabled(false);
				setNextDisabled(false);
			}
			setActiveSlide((prev) => prev - 1);
		}
		if (dir === 'next') {
			if (activeSlide + 1 === backgroundColors.length - 1) {
				setNextDisabled(true);
				setPrevDisabled(false);
			} else {
				setNextDisabled(false);
				setPrevDisabled(false);
			}
			setActiveSlide((prev) => prev + 1);
		}
	};

	useEffect(() => {
		if (activeSlide === 0) {
			setPrevDisabled(true);
		} else if (activeSlide === backgroundColors.length - 1) {
			setNextDisabled(true);
		} else {
			setPrevDisabled(false);
			setNextDisabled(false);
		}
	}, [activeSlide, backgroundColors.length]);

	return (
		<div
			style={{
				maxWidth: '500px',
				aspectRatio: 5 / 3,
				padding: '0 1rem',
				height: '100%',
				backgroundColor: backgroundColors[activeSlide],
				display: 'flex',
				flexDirection: 'column',
			}}
		>
			<div
				style={{
					display: 'flex',
					flexGrow: '1',
					maxHeight: '95%',
				}}
			>
				<CarouselArrows
					size={size}
					variant={variant}
					prevIcon={prevIcon}
					nextIcon={nextIcon}
					isPrevDisabled={prevDisabled}
					isNextDisabled={nextDisabled}
					onButtonClick={handleButtonClick}
				/>
			</div>
			<ActiveSlideIndicator
				style={{ flexShrink: '0' }}
				size={size}
				activeSlide={activeSlide}
				totalSlides={backgroundColors.length}
				setActiveSlide={setActiveSlide}
			/>
		</div>
	);
};

export const FunctioningWithDots = FunctionalTemplate.bind({});
FunctioningWithDots.args = {
	size: 'small',
	variant: 'primary',
};
