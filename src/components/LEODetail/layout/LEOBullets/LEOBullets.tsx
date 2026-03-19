import React, { forwardRef } from 'react';
import ErrorBoundary from '../../../ErrorBoundary';
import { BulletsType, SVComponent } from '../../../../types/shared';
import { getClasses } from '../../../../lib/componentLib';
import styles from './LEOBullets.module.css';
import LEOBulletsItem from './LEOBulletsItem';

export type LEOBulletsProps = BulletsType &
	SVComponent &
	React.HtmlHTMLAttributes<HTMLTableElement>;

const LEOBullets = forwardRef<HTMLTableElement, LEOBulletsProps>(
	function LEOBullets({ items, className = '', ...otherProps }, ref) {
		const classes = getClasses({
			classes: ['leo-bullets', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		return (
			<ErrorBoundary name='LEOBullets'>
				<table
					ref={ref}
					className={classes}
					{...otherProps}
				>
					{items.map(({ id, groups }) => (
						<LEOBulletsItem
							key={id}
							groups={groups}
						/>
					))}
				</table>
			</ErrorBoundary>
		);
	},
);

export default LEOBullets;
