import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import LEOSlideLayout, {
	LEOSlideLayoutProps,
} from '../layout/LEOSlideLayout';
import styles from '../LEOSlide.module.css';

const TrailSlide = forwardRef<HTMLDivElement, LEOSlideLayoutProps>(
	function TrailSlide(
		{
			data,
			heading,
			imageAspectRatio,
			className = '',
			...otherProps
		},
		ref,
	) {
		const classes = getClasses({
			classes: [
				'leo-slide-trail',
				'trail',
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
			</LEOSlideLayout>
		);
	},
);

export default TrailSlide;
