import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import SocialIconContainer, {
	type SocialIconContainerProps,
} from './SocialIconContainer';
import { socialMedia } from '../../utils/test-data';
import SocialIcon, { SocialTypes } from '../SocialIcon/SocialIcon';
import styles from './SocialIconContainer.module.css';

type SocialIconContainerStoryArgs = SocialIconContainerProps & {
	width?: number;
};

const widthControl = {
	width: {
		control: {
			type: 'number',
			min: 200,
			max: 1000,
			step: 50,
		},
		description:
			'For Storybook testing only and is not a part of the Social Icons compponent. Sets the max-width (px) of the parent container.',
	},
};

export default {
	title: 'Widgets/Social Media Icon Container',
	component: SocialIconContainer,
} as Meta<SocialIconContainerStoryArgs>;

const Template: StoryFn<SocialIconContainerStoryArgs> = (
	args: SocialIconContainerStoryArgs,
) => {
	const { width = 400, children, ...rest } = args;

	return (
		<div
			style={
				{
					'--social-icon-title-color-override':
						'var(--base-white)',
					maxWidth: `${width}px`,
					backgroundColor: 'var(--brand-600)',
				} as React.CSSProperties
			}
		>
			<SocialIconContainer {...rest}>
				{children}
			</SocialIconContainer>
		</div>
	);
};

const defaultStorySocials = socialMedia.map((item) => {
	return (
		<li
			key={item.id}
			className={styles.item}
		>
			<SocialIcon
				socialName={
					item.social_network as keyof typeof SocialTypes
				}
				sizeVariant='md'
				link={item.link}
			/>
		</li>
	);
});

export const Default = Template.bind({});
Default.args = {
	width: 400,
	children: defaultStorySocials,
};
Default.argTypes = widthControl;

export const WithTitle = Template.bind({});
WithTitle.args = {
	title: 'Follow Us',
	width: 600,
	children: defaultStorySocials,
};
WithTitle.argTypes = widthControl;
