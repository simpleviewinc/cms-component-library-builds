import React, { forwardRef } from 'react';
import { SlimBillboardProps } from '../billboard-types';
import { getClasses } from '../../../lib/componentLib';
import BillboardLayoutTemplate, {
	BillboardSlide,
} from './BillboardLayoutTemplate';
import styles from '../Billboard.module.css';

const SlimBillboard = forwardRef<HTMLElement, SlimBillboardProps>(
	function SlimBillboard(
		{
			data,
			titleID,
			heading = 1,
			photoCredit = undefined,
			hidePhotoCreditIcon = false,
			className = '',
			...otherProps
		},
		ref,
	) {
		const classes = getClasses({
			classes: ['billboard-slim', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		return (
			<BillboardLayoutTemplate
				ref={ref}
				titleID={titleID}
				className={classes}
				{...otherProps}
			>
				<BillboardSlide
					data={data}
					titleID={titleID}
					heading={heading}
					photoCredit={photoCredit}
					hidePhotoCreditIcon={hidePhotoCreditIcon}
					variant='slim'
				/>
			</BillboardLayoutTemplate>
		);
	},
);

export default SlimBillboard;
