import { IconProps } from '../Icon';
export type SearchFilterBarFilterButton = {
    /**
     * Programmatic name
     */
    name: string;
    /**
     * User-friendly label
     */
    label: string;
    /**
     * Icon
     */
    icon?: Omit<IconProps, 'iconSize' | 'customSize' | 'widthType'>;
    /**
     * Results count
     */
    count?: number;
};
