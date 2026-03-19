import React from 'react';
import { MapMarkerIcon } from '../types';
import Icon from '../../Icon';
import MapMarkerDefaultSVG from '../MapMarkerDefaultSVG';

interface GoogleMapMarkerIconProps {
	icon?: MapMarkerIcon;
}

export const GoogleMapMarkerIcon = ({
	icon,
}: GoogleMapMarkerIconProps) => {
	if (typeof icon === 'object' && icon !== null && 'def' in icon) {
		return (
			<Icon
				className='sv-map-marker-icon'
				{...icon}
				iconSize='custom'
				customSize={undefined}
				widthType='fixed'
			/>
		);
	}

	return (
		<div className='sv-map-marker-component'>
			{icon || MapMarkerDefaultSVG}
		</div>
	);
};
