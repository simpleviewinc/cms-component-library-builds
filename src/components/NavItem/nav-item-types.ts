import { SVComponent } from '../../types/shared';
import { NavTreeType } from '../../types/data-types';
import { IconProps } from '../Icon';

export type NavItemType = NavTreeType & {
	/**
	 * Option to use a custom "open" icon for the dropdown toggle
	 */
	openIcon: IconProps;
	/**
	 * Option to use a custom "close" icon for the dropdown toggle
	 */
	closeIcon: IconProps;
};

export type NavItemProps = NavItemType &
	SVComponent &
	React.HtmlHTMLAttributes<HTMLLIElement>;

export type DropdownMenuProps = Omit<NavItemType, 'href' | 'section'> &
	SVComponent &
	React.HtmlHTMLAttributes<HTMLDivElement>;

export type NavItemControlProps = NavItemType &
	SVComponent &
	React.HtmlHTMLAttributes<HTMLDivElement>;
