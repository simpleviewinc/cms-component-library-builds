import React, { forwardRef, useState, useEffect } from 'react';
import { SVComponent } from '../../../types/shared';
import { getClasses } from '../../../lib/componentLib';
import styles from './ActiveSlideIndicator.module.css';
import ErrorBoundary from '../../ErrorBoundary';

export type ActiveSlideIndicatorProps = {
	/**
	 * Sets the visual size of the indicator dots.
	 */
	size?: 'small' | 'medium' | 'large';
	/**
	 * Sets the total number of dots.
	 */
	totalSlides: number;
	/**
	 * Sets the color variant of the dots.
	 */
	colorVariant?: 'light' | 'dark';
	/**
	 * Sets the current active slide using a zero based index. The first slide is 0.
	 */
	activeSlide: number;
	/**
	 * A function that changes the state of isOpen based on a user event, like a click.
	 */
	setActiveSlide?: React.Dispatch<React.SetStateAction<number>>;
	handleIndicatorClick?: (
		e:
			| React.MouseEvent<HTMLElement>
			| React.KeyboardEvent<HTMLElement>,
	) => void;
} & SVComponent;

/**
 * The slide indicator component is intended to visually display a slide position and is not navigation.
 */
const ActiveSlideIndicator = forwardRef<
	HTMLDivElement,
	ActiveSlideIndicatorProps
>(function ActiveSlideIndicator(
	{
		className = '',
		size = 'small',
		activeSlide,
		totalSlides,
		colorVariant = 'light',
		setActiveSlide,
		handleIndicatorClick,
		...props
	},
	forwardedRef,
) {
	let activeSlideNum = activeSlide;
	const [dotTranslateValue, setDotTranslateValue] = useState(0);

	if (process.env.NODE_ENV !== 'production') {
		// Throw an error if activeSlide is out of bounds
		if (activeSlide < 0) {
			// eslint-disable-next-line no-console
			console.warn(
				'ActiveSlide: Active slide cannot be a negative number. ActiveSlide will be set to 0 instead.',
			);
			activeSlideNum = 0;
		}
		if (activeSlide >= totalSlides) {
			// eslint-disable-next-line no-console
			console.warn(
				`ActiveSlide: Active slide cannot be a number greater than the total slide count. ActiveSlide will be set to ${
					totalSlides - 1
				}`,
			);
			activeSlideNum = totalSlides - 1;
		}
	}

	const classes = getClasses({
		classes: [
			'slide-indicator',
			size,
			colorVariant,
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	const getClassVisibility = (currSlide: number) => {
		if (totalSlides <= 5) {
			return 'visible';
		}
		if (activeSlideNum < 3 && currSlide < 5) {
			return 'visible';
		}
		if (
			activeSlideNum > totalSlides - 4 &&
			currSlide > totalSlides - 6
		) {
			return 'visible';
		}
		if (
			currSlide >= activeSlideNum - 2 &&
			currSlide <= activeSlideNum + 2
		) {
			return 'visible';
		}
		return 'hidden';
	};

	const handleClick = (
		e:
			| React.MouseEvent<HTMLElement>
			| React.KeyboardEvent<HTMLElement>,
	) => {
		if (handleIndicatorClick) {
        handleIndicatorClick(e);
    } else {
			const targetEl = e.target as HTMLElement;
			if (setActiveSlide) {
				setActiveSlide(Number(targetEl.dataset?.slideNum));
			}
		}
	};

	const renderDots = () => {
		const dots: React.ReactNode[] = [];
		let slides = 0;
		while (slides < totalSlides && slides >= 0) {
			const classVisibility = getClassVisibility(slides);
			dots.push(
				// The dots are not keyboard naviagable as we determined
				// that would not provide a equal or enhanced user experience.
				// As such, the 'span.dot-wrapper' is not actually keyboard interactive.
				<span
					key={`indicator-dot-${slides}-${new Date()}`}
					className={`${styles['dot-wrapper']} ${
						styles[classVisibility]
					} ${slides === activeSlideNum && styles.active}`}
					data-slide-num={slides}
					aria-label={
						size === 'large'
							? `Slide ${slides + 1} of ${totalSlides}`
							: undefined
					}
					aria-hidden={classVisibility === 'hidden'}
					role={size === 'large' ? 'button' : ''}
					onClick={
						size === 'large'
							? (e) => handleClick(e)
							: undefined
					}
					// onKeyDown included to prevent Axe A11y errors
					onKeyDown={
						size === 'large'
							? (e) => {
									if (
										e.key === 'Enter' ||
										e.key === ' ' ||
										e.key === 'Space'
									) {
										handleClick(e);
									}
							  }
							: undefined
					}
				>
					<span className={styles.dot} />
				</span>,
			);
			slides += 1;
		}
		return dots;
	};

	useEffect(() => {
		const getTranslateValue = (slide: number) => {
			if (totalSlides <= 5) {
				return 0;
			}
			if (slide <= 2) {
				return 0;
			}
			if (slide > totalSlides - 3) {
				return totalSlides - 5;
			}
			return slide - 2;
		};
		const translateDot = getTranslateValue(activeSlideNum);
		setDotTranslateValue(translateDot);
	}, [activeSlideNum, totalSlides]);

	return (
		<ErrorBoundary name='ActiveSlideIndicator'>
			<div
				ref={forwardedRef}
				className={classes}
				{...props}
				style={
					{
						'--dot-container-count':
							totalSlides >= 5 ? 5 : totalSlides,
						'--dot-active-slide': activeSlideNum,
						'--dot-translate-value': `${dotTranslateValue}`,
					} as React.CSSProperties
				}
			>
				<div className={styles['contained-wrapper']}>
					<div className={styles['dot-container']}>
						{renderDots()}
					</div>
				</div>
			</div>
		</ErrorBoundary>
	);
});

export default ActiveSlideIndicator;
