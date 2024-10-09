import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import { SVComponent } from '../../../types/shared';
import { Text } from '../../Text';
import PostcardLayout, {
	PostcardLayoutProps,
} from '../layout/PostcardLayout';
import LineClamp from '../../LineClamp';
import styles from './DefaultPostcard.module.css';

export type DefaultPostcardProps = SVComponent &
	Omit<PostcardLayoutProps, 'slideType'> &
	React.HTMLAttributes<HTMLElement>;

const DefaultPostcard = forwardRef<
	HTMLDivElement,
	DefaultPostcardProps
>(function DefaultPostcard(
	{
		data,
		heading = 2,
		hidePhotoCredit,
		hidePhotoCreditIcon,
		className = '',
		...otherProps
	},
	ref,
) {
	const classes = getClasses({
		classes: [
			'postcard-default',
			data.isDTN ? 'dtn' : '',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	return (
		<PostcardLayout
			ref={ref}
			className={classes}
			data={data}
			slideType='slide'
			heading={heading}
			hidePhotoCredit={hidePhotoCredit}
			hidePhotoCreditIcon={hidePhotoCreditIcon}
			{...otherProps}
		>
			<div className={styles['text-content']}>
				{!!data.description && (
					<LineClamp maxLine={2}>
						<Text
							className={styles.description}
							variant='bodySm'
							weight='medium'
						>
							{data.description}
						</Text>
					</LineClamp>
				)}
			</div>
		</PostcardLayout>
	);
});

export default DefaultPostcard;
