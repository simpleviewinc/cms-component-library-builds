import React, { forwardRef } from 'react';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import styles from './Difficulty.module.css';
import ErrorBoundary from '../ErrorBoundary';

export enum DifficultyLevel {
	easy = 'difficulty-easy',
	moderate = 'difficulty-moderate',
	hard = 'difficulty-hard',
}

export type DifficultyProps = {
	level: keyof typeof DifficultyLevel;
} & SVComponent &
	React.HTMLAttributes<HTMLSpanElement>;

const Difficulty = forwardRef<HTMLSpanElement, DifficultyProps>(
	function Difficulty({ className = '', level, ...props }, ref) {
		const classes = getClasses({
			classes: [
				'difficulty',
				DifficultyLevel[level],
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});

		const label = {
			easy: 'Easy',
			moderate: 'Moderate',
			hard: 'Hard',
		};

		return (
			<ErrorBoundary name='Difficulty'>
				<span
					ref={ref}
					className={classes}
					aria-label={`${level} difficulty`}
					{...props}
				>
					{label[level]}
				</span>
			</ErrorBoundary>
		);
	},
);
export default Difficulty;
