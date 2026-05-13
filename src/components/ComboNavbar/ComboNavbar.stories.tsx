import React, { useState, useEffect } from 'react';
import { Meta, StoryFn } from '@storybook/react-webpack5';
import {
	faCactus,
	faPlateWheat,
} from '@fortawesome/pro-solid-svg-icons';
import ComboNavbar, { type ComboNavbarProps } from './ComboNavbar';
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
import NavigationCallout from '../NavigationCallout';
import Icon from '../Icon';
import SearchInput from '../SearchInput';

export default {
	title: 'Widgets/Navbar/Combo Navbar',
	component: ComboNavbar,
} as Meta<typeof ComboNavbar>;

const Template: StoryFn<typeof ComboNavbar> = (
	args: ComboNavbarProps,
) => {
	return (
		<div style={{ containerType: 'inline-size' }}>
			<ComboNavbar {...args} />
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

const MenuCallouts = () => {
	return (
		<>
			<NavigationCallout
				heading={3}
				title='Subscribe To Our Newsletter'
				image={{
					id: 'image-id',
					sources: [
						{
							url: 'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_550,q_65,w_400,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
							minScreenWidth: '400px',
						},
						{
							url: 'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_550,q_65,w_600,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
							minScreenWidth: '600px',
						},
						{
							url: 'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_550,q_65,w_938,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
							minScreenWidth: '900px',
						},
					],
					defaultSource: {
						url: 'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_550,q_65,w_938,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
					},
				}}
				buttonLabel='Button label'
				buttonUrl='https://simpleviewinc.com'
				icon={
					<Icon
						def={faCactus}
						widthType='inherit'
						iconSize='custom'
						style={{ fontSize: '5rem', color: 'white' }}
					/>
				}
			/>
			<NavigationCallout
				heading={3}
				title='Request Our Free Visitors Guide'
				image={{
					id: 'image-id',
					sources: [
						{
							url: 'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_550,q_65,w_400,x_3096,y_2146/v1/crm/demo/unnamed_82D106F1-5056-A36A-098DEBAD3FCE4495-82cf049f5056a36_82d2c2cb-5056-a36a-09d3f91e1d72d2c3',
							minScreenWidth: '400px',
						},
						{
							url: 'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_550,q_65,w_600,x_3096,y_2146/v1/crm/demo/unnamed_82D106F1-5056-A36A-098DEBAD3FCE4495-82cf049f5056a36_82d2c2cb-5056-a36a-09d3f91e1d72d2c3',
							minScreenWidth: '600px',
						},
						{
							url: 'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_550,q_65,w_938,x_3096,y_2146/v1/crm/demo/unnamed_82D106F1-5056-A36A-098DEBAD3FCE4495-82cf049f5056a36_82d2c2cb-5056-a36a-09d3f91e1d72d2c3',
							minScreenWidth: '900px',
						},
					],
					defaultSource: {
						url: 'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_550,q_65,w_938,x_3096,y_2146/v1/crm/demo/unnamed_82D106F1-5056-A36A-098DEBAD3FCE4495-82cf049f5056a36_82d2c2cb-5056-a36a-09d3f91e1d72d2c3',
					},
				}}
				buttonLabel='Button label'
				buttonUrl='https://simpleviewinc.com'
				icon={
					<Icon
						def={faPlateWheat}
						widthType='inherit'
						iconSize='custom'
						style={{ fontSize: '5rem', color: 'white' }}
					/>
				}
			/>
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
	shortcutLinks: [
		{
			link: {
				url: '/',
			},
			title: 'Shortcut 1',
		},
		{
			link: {
				url: '/',
			},
			title: 'Shortcut 2',
		},
		{
			link: {
				url: '/',
			},
			title: 'Shortcut 3',
		},
		{
			link: {
				url: '/',
			},
			title: 'Shortcut 4',
		},
		{
			link: {
				url: '/',
			},
			title: 'Shortcut 5',
		},
	],
	logoAsset: <DemoSvgWhite />,
	logoLabel: 'Home',
	logoLink: { url: '/' },
	socialMedia,
	ctaChildrenMobileHeader: <CTAChildren />,
	ctaChildrenMobileFooter: <CTAChildrenFooter />,
	headerWidgetsDesktop: <HeaderWidgetsDesktop hideSearch />,
	menuCallouts: <MenuCallouts />,
	searchElement: (
		<SearchInput
			labelHidden
			label='search'
			name='search'
			placeholder='Search...'
		/>
	),
};
