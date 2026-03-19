import React from 'react';
import { getClasses } from '../../../lib/componentLib';
import { MosaicBillboardProps } from '../billboard-types';
import BillboardLayoutTemplate, {
	BillboardSlide,
} from './BillboardLayoutTemplate';
import Marquee, { MarqueeProps } from '../../Marquee';
import styles from '../Billboard.module.css';

const MosaicBillboard = ({
	data,
	titleID,
	heading = 2,
	hideSubtitle = false,
	className = '',
	ref,
	...otherProps
}: MosaicBillboardProps) => {
	const dataArray = data.slice(0, 5);
	const marqueeLayout =
		`billboard${dataArray.length}` as MarqueeProps['variant'];
	const classes = getClasses({
		classes: [
			'billboard-mosaic',
			`grid-${dataArray.length}`,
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
			<Marquee variant={marqueeLayout}>
				{dataArray.map((item, index) => {
					return (
						<BillboardSlide
							key={item.id}
							titleID={index === 0 ? titleID : undefined}
							data={item}
							heading={heading}
							hideButtonLink
							hideSubtitle={hideSubtitle}
							hideDescription
							variant='mosaic'
							className={`slide-${index + 1}`}
						/>
					);
				})}
			</Marquee>
		</BillboardLayoutTemplate>
	);
};

export default MosaicBillboard;
