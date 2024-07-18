import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import NavMenuButton, { NavMenuButtonProps } from './NavMenuButton';
import { useToggle } from '../../hooks';

export default {
	title: 'UI Controls/Nav Menu Button',
	component: NavMenuButton,
} as Meta<typeof NavMenuButton>;

type MenuButtonStoryArgs = Omit<
	NavMenuButtonProps,
	'menuOpen' | 'setMenuOpen'
> & {
	menuOpen?: boolean;
	setMenuOpen?: React.Dispatch<React.SetStateAction<boolean>>;
};

const Template: StoryFn<typeof NavMenuButton> = ({
	menuOpen = undefined,
	setMenuOpen = undefined,
	...otherProps
}: MenuButtonStoryArgs) => {
	const [storyMenuOpen, storySetMenuOpen] = useToggle();
	const componentMenuOpen =
		menuOpen !== undefined ? menuOpen : storyMenuOpen;
	const componentSetMenuOpen =
		setMenuOpen !== undefined ? setMenuOpen : storySetMenuOpen;

	return (
		<NavMenuButton
			menuOpen={componentMenuOpen}
			setMenuOpen={componentSetMenuOpen}
			{...otherProps}
		/>
	);
};

export const Default = Template.bind({});
Default.args = {};
