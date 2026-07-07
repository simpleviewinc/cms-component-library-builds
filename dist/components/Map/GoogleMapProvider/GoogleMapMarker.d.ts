import React from 'react';
import { MapPoi } from '../types';
import { MapPinSlideProps } from '../../MapPinSlide';
export type MarkerProps = Pick<MapPoi, 'icon' | 'id' | 'title'> & {
    setSelectedPOI: React.Dispatch<React.SetStateAction<MapPoi['id'] | undefined>>;
    handler: (id: MapPoi['id']) => void;
    isSelected?: boolean;
    slideProps?: Omit<Partial<MapPinSlideProps>, 'title'>;
} & Omit<React.HTMLAttributes<HTMLElement>, 'id' | 'title'>;
declare const Marker: ({ icon, setSelectedPOI, handler, id, isSelected, title, slideProps, }: MarkerProps) => React.JSX.Element;
export default Marker;
