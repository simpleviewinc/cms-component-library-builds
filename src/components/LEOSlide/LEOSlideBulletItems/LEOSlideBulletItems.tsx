import React from 'react';
import {
	SVComponent,
	SVSharedCollectionTypeBase,
} from '../../../types/shared';
import AmenityLabel from '../../AmenityLabel';

type LEOSlideBulletItemsProps = Required<
	Pick<SVSharedCollectionTypeBase, 'bulletItems'>
> &
	SVComponent;

const LEOSlideBulletItems = ({
	className,
	bulletItems,
}: LEOSlideBulletItemsProps) => {
	if (!bulletItems.length) {
		return null;
	}

	return (
		<div className={className}>
			{bulletItems.slice(0, 3).map(({ value, id, icon }) => (
				<AmenityLabel
					aria-hidden='false'
					key={id}
					title={value}
					icon={icon}
				/>
			))}
		</div>
	);
};

export default LEOSlideBulletItems;
