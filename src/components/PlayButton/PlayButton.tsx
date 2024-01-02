import React, { forwardRef } from 'react';

import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import styles from './PlayButton.module.css';

export type PlayButtonProps = SVComponent &
	React.HtmlHTMLAttributes<HTMLDivElement>;

const PlayButton = forwardRef<HTMLDivElement, PlayButtonProps>(
	function PlayButton({ className = '', ...args }, ref) {
		const classes = getClasses({
			classes: ['play-button', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		return (
			<div
				ref={ref}
				className={classes}
				{...args}
			/>
		);
	},
);

export default PlayButton;
