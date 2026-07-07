import React, { useMemo } from 'react';
import GoogleMap from 'google-map-react';
import Marker from './GoogleMapMarker';
import styles from './GoogleMapProvider.module.css';
const GoogleMapProvider = ({ apiKey = '', defaultCenter, zoom, onPanHandler, pois, markerIcon, onPOISelectHandler, defaultSelectedPOI, selectedPOI: selectedPOIArg, setSelectedPOI: setSelectedPOIArg, width = '100%', height = '100svh', ref, ...otherProps }) => {
    const [selectedPOIFallback, setSelectedPOIFallback] = React.useState(defaultSelectedPOI || selectedPOIArg);
    // use the provided state setter or fallback to internal state
    const selectedPOI = setSelectedPOIArg
        ? selectedPOIArg
        : selectedPOIFallback;
    const setSelectedPOI = setSelectedPOIArg || setSelectedPOIFallback;
    const validPois = useMemo(() => pois.filter(({ latitude, longitude }) => latitude >= -90 &&
        latitude <= 90 &&
        longitude >= -180 &&
        longitude <= 180), [pois]);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- This is the type from the google-map-react library
    function getMapBounds(map, maps) {
        const bounds = new maps.LatLngBounds();
        validPois.forEach(({ latitude, longitude }) => {
            bounds.extend(new maps.LatLng(latitude, longitude));
        });
        return bounds;
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- This is the type from the google-map-react library
    function bindResizeListener(map, maps, bounds) {
        maps.event.addDomListenerOnce(map, 'idle', () => {
            maps.event.addDomListener(window, 'resize', () => {
                map.fitBounds(bounds);
            });
        });
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- This is the type from the google-map-react library
    function apiIsLoaded(map, maps) {
        if (!defaultCenter && pois.length > 0) {
            const bounds = getMapBounds(map, maps);
            map.fitBounds(bounds);
            bindResizeListener(map, maps, bounds);
        }
        map.addListener('center_changed', onPanHandler);
    }
    const resolvedDefaultCenter = useMemo(() => {
        if (defaultCenter) {
            return defaultCenter;
        }
        if (pois.length > 0) {
            return {
                latitude: pois.reduce((acc, poi) => acc + poi.latitude, 0) /
                    pois.length,
                longitude: pois.reduce((acc, poi) => acc + poi.longitude, 0) /
                    pois.length,
            };
        }
        return {
            latitude: 0,
            longitude: 0,
        };
    }, [defaultCenter, pois]);
    return (React.createElement("div", { className: `${styles.container} map-container`, style: {
            '--map-width': width,
            '--map-height': height,
            ...otherProps.style,
        }, ref: ref, ...otherProps },
        React.createElement(GoogleMap, { bootstrapURLKeys: { key: apiKey }, defaultCenter: {
                lat: resolvedDefaultCenter.latitude,
                lng: resolvedDefaultCenter.longitude,
            }, defaultZoom: zoom || 1, yesIWantToUseGoogleMapApiInternals: true, options: {
                clickableIcons: false,
            }, onGoogleApiLoaded: ({ map, maps }) => apiIsLoaded(map, maps) }, validPois.map(({ id, icon, title, slideProps, latitude, longitude, }) => {
            return (React.createElement(Marker, { id: id, key: id, 
                // @ts-expect-error - Lat/lng is used by the intermediary component put in place by Google maps I guess...
                lat: latitude, lng: longitude, icon: icon || markerIcon, handler: onPOISelectHandler, isSelected: Boolean(selectedPOI && selectedPOI === id), setSelectedPOI: setSelectedPOI, title: title, slideProps: slideProps }));
        }))));
};
export default GoogleMapProvider;
