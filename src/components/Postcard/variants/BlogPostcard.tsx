import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import { SVComponent, HeadingType } from '../../../types/shared';
import { DataType } from '../../../types/data-types';
import { GenerateSourcesProps } from '../../../hooks';
import PostcardLayout from '../layout/PostcardLayout';
import styles from '../Postcard.module.css';

export type BlogPostcardProps = {
	data: DataType;
	heading?: HeadingType;
	assetFormat: Omit<GenerateSourcesProps, 'asset'>;
} & SVComponent &
	React.HTMLAttributes<HTMLElement>;

const BlogPostcard = forwardRef<HTMLElement, BlogPostcardProps>(
	function BlogPostcard(
		{
			data,
			heading = 2,
			assetFormat,
			className = '',
			...otherProps
		},
		ref,
	) {
		const classes = getClasses({
			classes: ['postcard-blog', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		return (
			<article
				className={classes}
				ref={ref}
				{...otherProps}
			>
				<PostcardLayout
					data={data}
					heading={heading}
					slideType='blog'
					hasTripBuilder={data.hasTripBuilder || false}
					showPhotoCredit
					assetFormat={assetFormat}
				>
					{/* detials */}
				</PostcardLayout>
			</article>
		);
	},
);

export default BlogPostcard;
