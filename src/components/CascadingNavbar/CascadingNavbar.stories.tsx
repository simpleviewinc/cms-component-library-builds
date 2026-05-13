import React, { useState, useEffect } from 'react';
import { Meta, StoryFn } from '@storybook/react-webpack5';
import CascadingNavbar, {
	type CascadingNavbarProps,
} from './CascadingNavbar';
import {
	navTree,
	navTreeTheSecond,
} from '../../utils/test-data/navigation/NavTestData';
import DemoSvgWhite from '../NavLogo/DemoSvgWhite';
import FavoriteCounter from '../FavoriteCounter';
import NavigationSearch from '../NavigationSearch';
import Weather from '../Weather';
import Link from '../Link';
import { socialMedia, weather } from '../../utils/test-data';
import { useLocalStorage } from '../../hooks';
import { FavoritesData } from '../FavoriteButton';
import SearchInput from '../SearchInput';

export default {
	title: 'Widgets/Navbar/Cascading Navbar',
	component: CascadingNavbar,
} as Meta<typeof CascadingNavbar>;

const Template: StoryFn<typeof CascadingNavbar> = (
	args: CascadingNavbarProps,
) => {
	return (
		<div style={{ containerType: 'inline-size' }}>
			<CascadingNavbar {...args} />
		</div>
	);
};

const CTAChildren = () => {
	const [totalInLocalStorage, setTotalInLocalStorage] = useState(0);
	const [localStorageItems] = useLocalStorage<FavoritesData>({
		key: 'tripbuilder_tripItems',
		defaultValue: {},
	});

	useEffect(() => {
		let totalCount = 0;
		Object.keys(localStorageItems).forEach((lsKey) => {
			const currentKeyLength = localStorageItems[lsKey].length;
			totalCount += currentKeyLength;
		});
		setTotalInLocalStorage(totalCount);
	}, [localStorageItems]);

	return (
		<>
			<div className='hide-on-mobile'>
				<Weather
					style={{ display: 'flex' }}
					currentWeather={weather.data.current}
					link={{
						url: 'https://www.simpleviewinc.com',
						target: '_blank',
					}}
				/>
			</div>
			<FavoriteCounter numberOfFavorites={totalInLocalStorage} />
		</>
	);
};

const CTAChildrenFooter = () => {
	return (
		<Link
			to={{
				url: 'https://simpleviewinc.com',
				target: '_blank',
			}}
			size='small'
			variant='primaryWhite'
		>
			Button CTA
		</Link>
	);
};

const HeaderWidgetsDesktop = ({
	hideSearch = false,
}: {
	hideSearch?: boolean;
}) => {
	const [totalInLocalStorage, setTotalInLocalStorage] = useState(0);
	const [localStorageItems] = useLocalStorage<FavoritesData>({
		key: 'tripbuilder_tripItems',
		defaultValue: {},
	});

	useEffect(() => {
		let totalCount = 0;
		Object.keys(localStorageItems).forEach((lsKey) => {
			const currentKeyLength = localStorageItems[lsKey].length;
			totalCount += currentKeyLength;
		});
		setTotalInLocalStorage(totalCount);
	}, [localStorageItems]);

	return (
		<>
			<Link
				to={{
					url: 'https://simpleviewinc.com',
					target: '_blank',
				}}
				size='small'
				variant='primaryWhite'
			>
				Button CTA
			</Link>
			<Weather
				style={{ display: 'flex' }}
				currentWeather={weather.data.current}
				link={{
					url: 'https://www.simpleviewinc.com',
					target: '_blank',
				}}
			/>
			<FavoriteCounter numberOfFavorites={totalInLocalStorage} />
			{!hideSearch && <NavigationSearch />}
		</>
	);
};

export const Default = Template.bind({});
Default.parameters = {
	layout: 'fullscreen',
};
Default.args = {
	navLists: [
		{ items: navTree, id: 'nav-tree-1' },
		{
			items: navTreeTheSecond,
			id: 'nav-tree-2',
			type: 'secondary',
		},
	],
	showSecondaryNav: true,
	logoAsset: <DemoSvgWhite />,
	logoLabel: 'Home',
	logoLink: { url: '/' },
	socialMedia,
	ctaChildrenMobileHeader: <CTAChildren />,
	ctaChildrenMobileFooter: <CTAChildrenFooter />,
	headerWidgetsDesktop: <HeaderWidgetsDesktop />,
	mobileSearchElement: (
		<SearchInput
			labelHidden
			label='mobile-search'
			name='mobile-search'
			placeholder='Search...'
		/>
	),
};
