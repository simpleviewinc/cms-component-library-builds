import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import LEOSlideLayout, {
	LEOSlideMapLayoutProps,
} from '../layout/LEOSlideLayout';
import LEOSlideMapButton from './LEOSlideMapButton';
import styles from '../LEOSlide.module.css';

const LodgingSlide = forwardRef<HTMLDivElement, LEOSlideMapLayoutProps>(
	function LodgingSlide(
		{
			data,
			heading,
			imageAspectRatio,
			pageLayoutType,
			onMapButtonClickHandler,
			className = '',
			...otherProps
		},
		ref,
	) {
		const classes = getClasses({
			classes: [
				'leo-slide-lodging',
				'lodging',
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});
		return (
			<LEOSlideLayout
				ref={ref}
				data={data}
				imageAspectRatio={imageAspectRatio}
				heading={heading}
				{...otherProps}
				className={classes}
			>
				{/* Add children here */}
				{pageLayoutType === 'map' &&
					onMapButtonClickHandler && (
						<LEOSlideMapButton
							slideId={data._id}
							onMapButtonClickHandler={
								onMapButtonClickHandler
							}
						/>
					)}
			</LEOSlideLayout>
		);
	},
);

export default LodgingSlide;
