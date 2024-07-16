import React, { forwardRef } from 'react';
import { SVComponent, HeadingType } from '../../../types/shared';
import { DataType } from '../../../types/data-types';
import { getClasses } from '../../../lib/componentLib';
import BillboardLayoutTemplate from './BillboardLayoutTemplate';
import { Text } from '../../Text';
import styles from '../Billboard.module.css';

export type SlimBillboardProps = {
	data: DataType;
	heading?: HeadingType;
	photoCredit?: string;
	hidePhotoCreditIcon?: boolean;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLElement>;

const SlimBillboard = forwardRef<HTMLElement, SlimBillboardProps>(
	function SlimBillboard(
		{
			data,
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
				data={data}
				photoCredit={photoCredit}
				hidePhotoCreditIcon={hidePhotoCreditIcon}
				className={classes}
				{...otherProps}
			>
				<Text
					className={styles['billboard-title']}
					id={`${data._id}_title`}
					as={`h${heading}`}
					variant='displayXs'
					weight='semibold'
				>
					{data.title}
				</Text>
			</BillboardLayoutTemplate>
		);
	},
);

export default SlimBillboard;
