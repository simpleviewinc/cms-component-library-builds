import React, { forwardRef } from 'react';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import Icon from '../Icon';
import { Text } from '../Text';
import styles from './StarScale.module.css';

export type StarRatingType = 1 | 1.5 | 2 | 2.5 | 3 | 3.5 | 4 | 4.5 | 5;

export type StarScaleProps = {
	/**
	 * Defines the number of stars
	 */
	level: StarRatingType;
} & SVComponent &
	React.HTMLAttributes<HTMLSpanElement>;

/**
 * The `StarScale` component takes a `level` property and renders that number of stars in a row.
 */
const StarScale = forwardRef<HTMLSpanElement, StarScaleProps>(
	function StarScale({ level, className = '', ...otherProps }, ref) {
		const classes = getClasses({
			classes: ['star-scale', ...className.trim().split(' ')],
			cssModules: [styles],
		});
		const integer = Math.floor(level);
		const guid = Date.now();
		let iterator = 0;

		return (
			<Text
				as='span'
				className={classes}
				ref={ref}
				{...otherProps}
			>
				{[...new Array(integer)].map((_) => {
					iterator++;

					return (
						<Icon
							key={`${guid}-${iterator}`}
							name='star'
						/>
					);
				})}
				{level - integer > 0 && <Icon name='star-half' />}
			</Text>
		);
	},
);

export default StarScale;
