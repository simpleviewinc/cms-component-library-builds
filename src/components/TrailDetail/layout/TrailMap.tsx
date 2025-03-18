import React, { useState, forwardRef } from 'react';
import type { TrailData } from '../TrailDetail';
import ErrorBoundary from '../../ErrorBoundary';
import { SVComponent } from '../../../types/shared';
import { getClasses } from '../../../lib/componentLib';
import Map, { MapProviders } from '../../Map';
import MapPlaceholder from '../../MapPlaceholder';
import LightboxButton from '../../LightboxButton';
import ExpandButton from '../../ExpandButton';
import LightboxMedia  from '../../LightboxMedia/LightboxMedia';
import styles from '../TrailDetail.module.css';

export type TrailMapProps = {
	/**
	 * Show the Map Placholder before initializing the map.
	 */
	useMapPlaceholder?: boolean;
	/**
	 * Show the map expand button that will open the map in a lightbox.
	 */
	showMapExpandButton: boolean;
} & SVComponent &
	TrailData &
	React.HtmlHTMLAttributes<HTMLDivElement>;

const TrailMap = forwardRef<HTMLDivElement, TrailMapProps>(
	function TrailMap(
		{ data, useMapPlaceholder, showMapExpandButton, className = '', ...otherProps },
		ref,
	) {
		const classes = getClasses({
			classes: ['trail-map', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		const [isOpen, setIsOpen] = useState<boolean | boolean[]>(
			false,
		);

		return (
			<ErrorBoundary name='Trail Map'>
				<div
					ref={ref}
					className={classes}
					{...otherProps}
				>
					{useMapPlaceholder ? (
						<MapPlaceholder
							buttonText='View Map'
							placeholderImage={{
								altText: 'Map Placeholder',
								defaultSource: {
									height: 980,
									imageUrl:
										'https://images.unsplash.com/photo-1478860409698-8707f313ee8b?q=80&h=980&auto=format&fit=crop',
									width: 626,
								},
								id: 'placeholder',
							}}
							variant='primary'
							startIcon={{ name: 'expand' }}
						>
							<Map
								provider={MapProviders.google}
								centerPoint={{
									lat: data.geolocation
										.coordinates[1],
									long: data.geolocation
										.coordinates[0],
								}}
								zoom={14}
							/>
						</MapPlaceholder>
					) : (
						<>
							<Map
								provider={MapProviders.google}
								centerPoint={{
									lat: data.geolocation
										.coordinates[1],
									long: data.geolocation
										.coordinates[0],
								}}
								zoom={14}
							/>
              {showMapExpandButton !== false && (
                <>
                  <LightboxButton
                    className={
                      styles['lightbox-expand-button']
                    }
                    isOpen={isOpen}
                    setIsOpen={setIsOpen}
                    customButton={
                      <ExpandButton
                        icon={{
                          name: 'expand',
                          appearance: 'sharp-regular',
                        }}
                      />
                    }
                  >
                    View Trail Map
                  </LightboxButton>
                  <LightboxMedia
                    isOpen={isOpen}
                    setIsOpen={setIsOpen}
                    type='component'
                    media={
                      <Map
                        provider={MapProviders.google}
                        centerPoint={{
                          lat: data.geolocation
                            .coordinates[1],
                          long: data.geolocation
                            .coordinates[0],
                        }}
                        zoom={14}
                      />
                    }
                  />
                </>
              )}
						</>
					)}
				</div>
			</ErrorBoundary>
		);
	},
);

export default TrailMap;
