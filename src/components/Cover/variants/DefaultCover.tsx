import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import CoverLayoutTemplate, {
	CoverLayoutTemplateProps,
} from './CoverLayoutTemplate';
import { Text } from '../../Text';
import PhotoCredit from '../../PhotoCredit';
import LineClamp from '../../LineClamp';
import styles from '../Cover.module.css';

export type DefaultCoverProps = {
	photoCredit?: boolean;
	hidePhotoCreditIcon?: boolean;
} & CoverLayoutTemplateProps;

const DefaultCover = forwardRef<HTMLElement, DefaultCoverProps>(
	function DefaultCover(
		{
			data,
			sizeVariant = 'md',
			photoCredit = false,
			hidePhotoCreditIcon = false,
			heading = 2,
			className = '',
			...otherProps
		},
		ref,
	) {
		const classes = getClasses({
			classes: ['cover-default', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		return (
			<CoverLayoutTemplate
				ref={ref}
				data={data}
				heading={heading}
				sizeVariant={sizeVariant}
				{...otherProps}
				className={classes}
			>
				{!!data.description?.trim().length && (
					<LineClamp maxLine={sizeVariant === 'md' ? 2 : 3}>
						<Text
							className={styles.description}
							as='p'
							variant={
								sizeVariant === 'md'
									? 'bodyXs'
									: 'bodyMd'
							}
							weight='medium'
						>
							{data.description}
						</Text>
					</LineClamp>
				)}
				{!!data.credit && !!photoCredit && (
					<PhotoCredit
						className={styles['cover-photo-tag']}
						hideIcon={hidePhotoCreditIcon}
						variant='contained'
						title={data.credit}
					/>
				)}
			</CoverLayoutTemplate>
		);
	},
);

export default DefaultCover;
