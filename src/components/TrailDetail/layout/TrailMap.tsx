import React, { useState } from 'react';
import { faExpand } from '@fortawesome/sharp-regular-svg-icons';
import ErrorBoundary from '../../ErrorBoundary';
import { SVComponentWithRef } from '../../../types/shared';
import { getClasses } from '../../../lib/componentLib';
import Map, { MapProps, MapProviders } from '../../Map';
import MapPlaceholder, {
	MapPlaceholderProps,
} from '../../MapPlaceholder';
import LightboxButton from '../../LightboxButton';
import ExpandButton, { ExpandButtonProps } from '../../ExpandButton';
import LightboxMedia from '../../LightboxMedia/LightboxMedia';
import styles from '../TrailDetail.module.css';

export type TrailMapProps = {
	/**
	 * Latitude coordinate to center the map.
	 */
	latitude: number;
	/**
	 * Longitude coordinate to center the map.
	 */
	longitude: number;
	/**
	 * Show the Map Placholder before initializing the map.
	 */
	useMapPlaceholder?: boolean;
	/**
	 * Show the map expand button that will open the map in a lightbox.
	 */
	hideMapExpandButton?: boolean;
	/**
	 * Text overrride for the map's expand button.
	 */
	mapExpandButtonText?: string;
	/**
	 * Icon overrride for the map's expand button.
	 */
	mapExpandButtonIcon?: ExpandButtonProps['icon'];
	/**
	 * Props to overrride the map defaults.
	 */
	mapProps?: MapProps;
	/**
	 * Props to overrride the map placeholder defaults.
	 */
	mapPlaceholderProps?: MapPlaceholderProps;
} & SVComponentWithRef;

const TrailMap = ({
	latitude,
	longitude,
	useMapPlaceholder,
	hideMapExpandButton = false,
	mapProps = {
		provider: MapProviders.google,
		defaultCenter: {
			latitude,
			longitude,
		},
		zoom: 14,
	},
	mapExpandButtonText,
	mapExpandButtonIcon,
	mapPlaceholderProps = {
		buttonText: 'View Map',
		placeholderImage: {
			altText: 'Map Placeholder',
			defaultSource: {
				url: 'https://images.unsplash.com/photo-1478860409698-8707f313ee8b?q=80&h=980&auto=format&fit=crop',
			},
			id: 'placeholder',
		},
		variant: 'primary',
		startIcon: { def: faExpand },
	},
	className = '',
	ref,
	...otherProps
}: TrailMapProps) => {
	const classes = getClasses({
		classes: ['trail-map', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	const [isOpen, setIsOpen] = useState<boolean | boolean[]>(false);

	const mapComponent = <Map {...mapProps} />;

	const lightboxComponent = (
		<>
			<LightboxButton
				className={styles['lightbox-expand-button']}
				isOpen={isOpen}
				setIsOpen={setIsOpen}
				customButton={
					<ExpandButton
						icon={mapExpandButtonIcon || faExpand}
					/>
				}
			>
				{`${mapExpandButtonText || 'View Trail Map'}`}
			</LightboxButton>
			<LightboxMedia
				isOpen={isOpen}
				setIsOpen={setIsOpen}
				type='component'
				media={mapComponent}
			/>
		</>
	);

	return (
		<ErrorBoundary name='Trail Map'>
			<div
				ref={ref}
				className={classes}
				{...otherProps}
			>
				{useMapPlaceholder ? (
					<MapPlaceholder {...mapPlaceholderProps}>
						{mapComponent}
						{hideMapExpandButton !== true &&
							lightboxComponent}
					</MapPlaceholder>
				) : (
					<>
						{mapComponent}
						{hideMapExpandButton !== true &&
							lightboxComponent}
					</>
				)}
			</div>
		</ErrorBoundary>
	);
};
export default TrailMap;
