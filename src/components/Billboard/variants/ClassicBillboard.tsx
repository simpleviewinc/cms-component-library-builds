import React from 'react';
import { getClasses } from '../../../lib/componentLib';
import { ClassicBillboardProps } from '../billboard-types';
import BillboardLayoutTemplate, {
	BillboardSlide,
} from './BillboardLayoutTemplate';
import styles from '../Billboard.module.css';

const ClassicBillboard = ({
	data,
	titleID,
	heading = 1,
	photoCredit = undefined,
	hidePhotoCreditIcon = false,
	hideButtonLink = false,
	buttonText = 'Learn More',
	hideSubtitle = false,
	hideDescription = false,
	className = '',
	ref,
	...otherProps
}: ClassicBillboardProps) => {
	const classes = getClasses({
		classes: [
			'billboard-classic',
			data.sponsored ? 'dtn' : '',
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
				hideButtonLink={hideButtonLink}
				buttonText={buttonText}
				hideSubtitle={hideSubtitle}
				hideDescription={hideDescription}
			/>
		</BillboardLayoutTemplate>
	);
};

export default ClassicBillboard;
