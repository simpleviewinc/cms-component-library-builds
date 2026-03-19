import React, { ComponentProps } from 'react';
import LEOBullets from './LEOBullets/LEOBullets';
import Map, { MapProviders } from '../../Map';
import Postcard from '../../Postcard';
import { injectDangerousHtml } from '../../../utils/utils';
import {
	BulletsType,
	SVSharedCollectionTypeBase,
	DangerousHtml,
} from '../../../types/shared';
import { AccordionTab } from '../../Accordion';
import styles from '../LEODetail.module.css';

function isAccordionTab(
	tab?: unknown,
): tab is ComponentProps<typeof AccordionTab> {
	return (
		typeof tab === 'object' &&
		tab !== null &&
		'id' in tab &&
		'label' in tab &&
		'children' in tab
	);
}

export function cleanAccordionTabs(tabs?: unknown | unknown[]) {
	const result: ComponentProps<typeof AccordionTab>[] = [];

	if (!Array.isArray(tabs)) {
		if (isAccordionTab(tabs)) {
			result.push(tabs);
		}
	} else {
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
	overview: ({ description }: { description?: DangerousHtml }) =>
		cleanAccordionTabs(
			description && {
				id: 'overview',
				label: 'Overview',
				children: (
					<span
						data-inner-html
						{...injectDangerousHtml(description)}
					/>
				),
			},
		),
	map: ({
		id,
		longitude,
		latitude,
	}: {
		id?: string | number;
		longitude?: number;
		latitude?: number;
	}) =>
		cleanAccordionTabs(
			longitude &&
				latitude && {
					id: 'map',
					label: 'Map',
					children: (
						<Map
							provider={MapProviders.google}
							pois={[{ id, latitude, longitude }]}
							zoom={15}
							defaultCenter={{
								latitude,
								longitude,
							}}
							height='400px'
						/>
					),
				},
		),
	amenities: ({ amenities }: { amenities?: BulletsType['items'] }) =>
		cleanAccordionTabs(
			amenities && {
				id: 'amenities',
				label: 'Amenities',
				children: <LEOBullets items={amenities} />,
			},
		),
	meetingFacilities: ({
		meetingFacilities,
	}: {
		meetingFacilities?: BulletsType['items'];
	}) =>
		cleanAccordionTabs(
			meetingFacilities && {
				id: 'meetingfacilities',
				label: 'Meeting Facilities',
				children: <LEOBullets items={meetingFacilities} />,
			},
		),
	similar: ({
		similar,
	}: {
		similar?: SVSharedCollectionTypeBase['similar'];
	}) =>
		cleanAccordionTabs(
			similar &&
				similar.map(({ id, subtitle, items }) => ({
					id,
					label: subtitle,
					children: (
						<div className={styles['events-offers']}>
							{items.map((item) => (
								<Postcard
									key={item.id}
									{...item}
								/>
							))}
						</div>
					),
				})),
		),
};
