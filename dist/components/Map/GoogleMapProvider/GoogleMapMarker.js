import React from 'react';
import MapPinSlide from '../../MapPinSlide';
import styles from './GoogleMapMarker.module.css';
import { GoogleMapMarkerIcon } from './GoogleMapMarkerIcon';
const Marker = ({ icon, setSelectedPOI, handler, id, isSelected, title, slideProps, }) => {
    const markerRef = React.useRef(null);
    const btnRef = React.useRef(null);
    function handleClick() {
        var _a;
        if (isSelected) {
            setSelectedPOI(undefined);
            (_a = btnRef.current) === null || _a === void 0 ? void 0 : _a.focus();
            return;
        }
        setSelectedPOI(id);
        handler(id);
    }
    React.useEffect(() => {
        function handleEscape(e) {
            var _a, _b;
            if (e.key === 'Escape' &&
                (((_a = markerRef.current) === null || _a === void 0 ? void 0 : _a.contains(document.activeElement)) ||
                    btnRef.current === document.activeElement)) {
                setSelectedPOI(undefined);
                (_b = btnRef.current) === null || _b === void 0 ? void 0 : _b.focus();
            }
        }
        if (isSelected) {
            document.addEventListener('keydown', handleEscape);
        }
        return () => document.removeEventListener('keydown', handleEscape);
    }, [btnRef, markerRef, setSelectedPOI, isSelected]);
    return (React.createElement("div", { ref: markerRef, className: `${styles.marker} ${isSelected && styles.active}`, "data-map-marker": true },
        React.createElement("button", { ref: btnRef, "aria-label": `Show information about ${title}`, className: styles.btn, onClick: handleClick },
            React.createElement("span", { "aria-hidden": 'true' },
                React.createElement(GoogleMapMarkerIcon, { icon: icon }))),
        isSelected && title && (React.createElement("div", { className: styles.info },
            React.createElement(MapPinSlide, { title: title, ...slideProps })))));
};
export default Marker;
