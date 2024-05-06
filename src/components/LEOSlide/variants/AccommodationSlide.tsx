import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import LEOSlideLayout, {
	LEOSlideMapLayoutProps,
} from '../layout/LEOSlideLayout';
import LEOSlideMapButton from './LEOSlideMapButton';
import styles from '../LEOSlide.module.css';

const AccommodationSlide = forwardRef<
	HTMLDivElement,
	LEOSlideMapLayoutProps
>(function AccommodationSlide(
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
			'leo-slide-accommodation',
			'accommodation',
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
			{pageLayoutType === 'map' && onMapButtonClickHandler && (
				<LEOSlideMapButton
					slideId={data._id}
					onMapButtonClickHandler={onMapButtonClickHandler}
				/>
			)}
		</LEOSlideLayout>
	);
});

export default AccommodationSlide;
