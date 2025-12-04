import React, { forwardRef } from 'react';
import { faCircle } from '@fortawesome/pro-solid-svg-icons';
import { IconProps } from '../Icon';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import Sticker from '../Sticker';
import styles from './DifficultySticker.module.css';
import ErrorBoundary from '../ErrorBoundary';

export enum DifficultyLevel {
	easy = 'difficulty-easy',
	moderate = 'difficulty-moderate',
	difficult = 'difficulty-difficult',
}

export type DifficultyStickerProps = {
	/**
	 * Sets the difficulty level and associated styling.
	 */
	level: keyof typeof DifficultyLevel;
	/**
	 * Sets the label of the sticker. Will default to display the selected level.
	 */
	label?: string;
	/**
	 * The Font Awesome icon definition
	 */
	startIcon?: IconProps["def"]
} & SVComponent &
	React.HTMLAttributes<HTMLSpanElement>;

const DifficultySticker = forwardRef<
	HTMLSpanElement,
	DifficultyStickerProps
>(function Difficulty(
	{
		className = '',
		level,
		label,
		startIcon = faCircle,
		...props
	},
	ref,
) {
	const classes = getClasses({
		classes: [
			'difficulty-sticker',
			DifficultyLevel[level],
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	const defaultLabel = {
		easy: 'Easy',
		moderate: 'Moderate',
		difficult: 'Difficult',
	};

	return (
		<ErrorBoundary name='Difficulty Sticker'>
			<span
				ref={ref}
				className={classes}
				aria-label={`${level} difficulty`}
				{...props}
			>
				<Sticker
					title={label || defaultLabel[level]}
					startIcon={{
						def: startIcon
					}}
				/>
			</span>
		</ErrorBoundary>
	);
});
export default DifficultySticker;
