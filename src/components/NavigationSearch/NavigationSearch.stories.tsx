import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import NavigationSearch, {
	type NavigationSearchProps,
} from './NavigationSearch';

export default {
	title: 'Widgets/Navigation Search',
	component: NavigationSearch,
} as Meta<typeof NavigationSearch>;

const Template: StoryFn<typeof NavigationSearch> = (
	args: NavigationSearchProps,
) => {
	return (
		<div
			style={{
				minHeight: '9.625rem',
			}}
		>
			<div
				style={
					{
						'--nav-search-space-bottom': 'var(--space-5)',
						'--nav-search-space-right': 'var(--space-5)',
						display: 'flex',
						justifyContent: 'end',
						width: '100%',
						maxWidth: '26rem',
						padding:
							'var(--nav-search-space-bottom) var(--nav-search-space-right)',
						background: 'var(--brand-600)',
					} as React.CSSProperties
				}
			>
				<NavigationSearch {...args} />
			</div>
		</div>
	);
};

export const Default = Template.bind({});
Default.args = {};
