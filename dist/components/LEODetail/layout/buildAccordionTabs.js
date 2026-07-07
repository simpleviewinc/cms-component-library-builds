import React from 'react';
import LEOBullets from './LEOBullets/LEOBullets';
import Map, { MapProviders } from '../../Map';
import Postcard from '../../Postcard';
import { injectDangerousHtml } from '../../../utils/utils';
import styles from '../LEODetail.module.css';
function isAccordionTab(tab) {
    return (typeof tab === 'object' &&
        tab !== null &&
        'id' in tab &&
        'label' in tab &&
        'children' in tab);
}
export function cleanAccordionTabs(tabs) {
    const result = [];
    if (!Array.isArray(tabs)) {
        if (isAccordionTab(tabs)) {
            result.push(tabs);
        }
    }
    else {
        // eslint-disable-next-line no-restricted-syntax
        for (const tab of tabs) {
            if (isAccordionTab(tab)) {
                result.push(tab);
            }
        }
    }
    return result;
}
export const accordionTabFactory = {
    overview: ({ description }) => cleanAccordionTabs(description && {
        id: 'overview',
        label: 'Overview',
        children: (React.createElement("span", { "data-inner-html": true, ...injectDangerousHtml(description) })),
    }),
    map: ({ id, longitude, latitude, }) => cleanAccordionTabs(longitude &&
        latitude && {
        id: 'map',
        label: 'Map',
        children: (React.createElement(Map, { provider: MapProviders.google, pois: [{ id, latitude, longitude }], zoom: 15, defaultCenter: {
                latitude,
                longitude,
            }, height: '400px' })),
    }),
    amenities: ({ amenities }) => cleanAccordionTabs(amenities && {
        id: 'amenities',
        label: 'Amenities',
        children: React.createElement(LEOBullets, { items: amenities }),
    }),
    meetingFacilities: ({ meetingFacilities, }) => cleanAccordionTabs(meetingFacilities && {
        id: 'meetingfacilities',
        label: 'Meeting Facilities',
        children: React.createElement(LEOBullets, { items: meetingFacilities }),
    }),
    similar: ({ similar, }) => cleanAccordionTabs(similar &&
        similar.map(({ id, subtitle, items }) => ({
            id,
            label: subtitle,
            children: (React.createElement("div", { className: styles['events-offers'] }, items.map((item) => (React.createElement(Postcard, { key: item.id, ...item }))))),
        }))),
};
