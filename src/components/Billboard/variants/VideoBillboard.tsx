import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import { VideoBillboardProps } from '../billboard-types';
import BillboardLayoutTemplate, {
	BillboardSlide,
} from './BillboardLayoutTemplate';
import styles from '../Billboard.module.css';

const VideoBillboard = forwardRef<HTMLElement, VideoBillboardProps>(
	function VideoBillboard(
		{
			data,
			titleID,
			heading = 1,
			photoCredit = undefined,
			hidePhotoCreditIcon = false,
			titleGraphic = undefined,
			hideButtonLink = false,
			buttonText = 'Learn More',
			hideSubtitle = false,
			hideDescription = false,
			video = undefined,
			className = '',
			...otherProps
		},
		ref,
	) {
		const classes = getClasses({
			classes: [
				'billboard-video',
				...className.trim().split(' '),
			],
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
					titleGraphic={titleGraphic}
					hideButtonLink={hideButtonLink}
					buttonText={buttonText}
					hideSubtitle={hideSubtitle}
					hideDescription={hideDescription}
					video={video}
					variant='video'
				/>
			</BillboardLayoutTemplate>
		);
	},
);

export default VideoBillboard;
