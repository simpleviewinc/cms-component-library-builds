import { ReactNode } from 'react';
import { MapPinSlideProps } from '../MapPinSlide';
import { IconProps } from '../Icon';
export type Coordinates = {
    longitude: number;
    latitude: number;
};
export type MapMarkerIconProps = Omit<IconProps, 'iconSize' | 'customSize' | 'widthType'>;
export type MapMarkerIcon = ReactNode | MapMarkerIconProps;
export interface MapPoi extends Coordinates {
    id?: string | number;
    title?: string;
    icon?: MapMarkerIcon;
    slideProps?: Omit<Partial<MapPinSlideProps>, 'title'>;
}
