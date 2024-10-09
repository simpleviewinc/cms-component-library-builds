import React, { useState, useEffect } from 'react';
import { Meta, StoryFn } from '@storybook/react';
import Navigation from './Navigation';
import {
	NavigationProps,
	NavigationVariants,
} from './navigation-types';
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

export default {
	title: 'Widgets/Navigation',
	component: Navigation,
} as Meta<typeof Navigation>;

const Template: StoryFn<typeof Navigation> = (
	args: NavigationProps,
) => {
	return <Navigation {...args} />;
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

const CTAChildrenDesktop = ({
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

export const Cascading = Template.bind({});
Cascading.parameters = {
	layout: 'fullscreen',
};
Cascading.args = {
	type: NavigationVariants.cascading,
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
	ctaChildrenDesktop: <CTAChildrenDesktop />,
};

export const Combo = Template.bind({});
Combo.parameters = {
	layout: 'fullscreen',
};
Combo.args = {
	type: NavigationVariants.combo,
	navLists: [
		{ items: navTree, id: 'nav-tree-1' },
		{
			items: navTreeTheSecond,
			id: 'nav-tree-2',
			type: 'secondary',
		},
	],
	navLinks: [
		{
			link: {
				url: '/',
			},
			title: 'Shortcut Link',
		},
		{
			link: {
				url: '/',
			},
			title: 'Shortcut Link',
		},
		{
			link: {
				url: '/',
			},
			title: 'Shortcut Link',
		},
		{
			link: {
				url: '/',
			},
			title: 'Shortcut Link',
		},
		{
			link: {
				url: '/',
			},
			title: 'Shortcut Link',
		},
	],
	showSecondaryNav: true,
	logoAsset: <DemoSvgWhite />,
	logoLabel: 'Home',
	logoLink: { url: '/' },
	socialMedia,
	ctaChildrenMobileHeader: <CTAChildren />,
	ctaChildrenMobileFooter: <CTAChildrenFooter />,
	ctaChildrenDesktop: <CTAChildrenDesktop hideSearch />,
};
