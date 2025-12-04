import React, { forwardRef } from 'react';
import {
	faAngleLeft as faAngleLeftSolid,
	faAngleRight as faAngleRightSolid,
} from '@fortawesome/pro-solid-svg-icons';
import {
	faAngleLeft as faAngleLeftRegular,
	faAngleRight as faAngleRightRegular,
} from '@fortawesome/pro-regular-svg-icons';
import Icon, { IconProps } from '../../Icon';
import { SVComponent } from '../../../types/shared';
import { getClasses } from '../../../lib/componentLib';
import ErrorBoundary from '../../ErrorBoundary';
import styles from './CarouselArrows.module.css';

export type CarouselArrowsProps = {
	/**
	 * Sets the visual size of the button.
	 */
	size?: 'small' | 'large';
	/**
	 * Sets the visual style of the button
	 */
	variant?: 'primary' | 'outline' | 'transparent';
	/**
	 * Takes an HTML element or React Element that renders out an icon in the `previous` button.
	 */
	prevIcon?: IconProps;
	/**
	 * Takes an HTML element or React Element that renders out an icon in the `next` button.
	 */
	nextIcon?: IconProps;
	/**
	 * Indicates whether the previous button should be disabled.
	 */
	isPrevDisabled?: boolean;
	/**
	 * Indicates whether the next button should be disabled.
	 */
	isNextDisabled?: boolean;
	/**
	 * Function to be called when the previous/next buttons are clicked.
	 */
	onButtonClick: (dir: string) => void;
} & SVComponent;

/**
 * The slide pagination component is used to add previous and next buttons to an array of viewable data such as slides.
 * This component does not house logic and is just a navigaton piece with a function that will return either a `prev` or `next` string depending on the button clicked.
 */
const CarouselArrows = forwardRef<HTMLDivElement, CarouselArrowsProps>(
	function CarouselArrows(
		{
			className = '',
			size = 'small',
			variant = 'primary',
			prevIcon = {
				def:
					size === 'small'
						? faAngleLeftRegular
						: faAngleLeftSolid,
			},
			nextIcon = {
				def:
					size === 'small'
						? faAngleRightRegular
						: faAngleRightSolid,
			},
			isPrevDisabled,
			isNextDisabled,
			onButtonClick,
			...props
		},
		forwardedRef,
	) {
		const classes = getClasses({
			classes: [
				'carousel-arrows',
				size,
				variant,
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});

		const handleButtonClick = (
			e: React.MouseEvent<HTMLButtonElement>,
		) => {
			const buttonTarget = e.target as HTMLButtonElement;
			if (
				buttonTarget.dataset.btnDirection === 'next' ||
				buttonTarget.dataset.btnDirection === 'prev'
			) {
				onButtonClick(buttonTarget.dataset.btnDirection);
			}
		};

		return (
			<ErrorBoundary name='CarouselArrows'>
				<div
					ref={forwardedRef}
					className={classes}
					{...props}
				>
					<button
						className={styles['previous-button']}
						aria-label='Previous Slide'
						data-btn-direction='prev'
						disabled={isPrevDisabled}
						onClick={(e) => handleButtonClick(e)}
					>
						<Icon
							{...prevIcon}
							className={styles['previous-icon']}
							widthType='fixed'
							iconSize='md'
						/>
					</button>
					<button
						className={styles['next-button']}
						aria-label='Next Slide'
						data-btn-direction='next'
						disabled={isNextDisabled}
						onClick={(e) => handleButtonClick(e)}
					>
						<Icon
							{...nextIcon}
							className={styles['next-icon']}
							widthType='fixed'
							iconSize='md'
						/>
					</button>
				</div>
			</ErrorBoundary>
		);
	},
);

export default CarouselArrows;
