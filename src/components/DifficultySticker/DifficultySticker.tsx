import React, { forwardRef } from 'react';
import { IconName } from '@fortawesome/fontawesome-svg-core';
import { IconPrefixes } from '../Icon';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import Sticker from '../Sticker';
import styles from './DifficultySticker.module.css';
import ErrorBoundary from '../ErrorBoundary';

export enum DifficultyLevel {
	easy = 'difficulty-easy',
	moderate = 'difficulty-moderate',
	hard = 'difficulty-hard',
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
	 * Sets the name of the icon as it appears in the Font Awesome library (https://fontawesome.com/icons/)
	 */
	startIconName?: IconName;
	/**
	 * Sets the weight or appearance of the icon
	 */
	appearance?: keyof typeof IconPrefixes;
} & SVComponent &
	React.HTMLAttributes<HTMLSpanElement>;

const DifficultySticker = forwardRef<HTMLSpanElement, DifficultyStickerProps>(
	function Difficulty({ className = '', level, label, startIconName = 'circle', appearance = 'solid', ...props }, ref) {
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
			hard: 'Hard',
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
							appearance,
							name: startIconName,
							iconSize: 'xs'
						}}
					/>
				</span>
			</ErrorBoundary>
		);
	},
);
export default DifficultySticker;
