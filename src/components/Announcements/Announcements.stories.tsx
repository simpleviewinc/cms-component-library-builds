import React, { useEffect, useState } from 'react';
import { Meta, StoryFn } from '@storybook/react';
import Announcements, { type AnnouncementsProps } from './Announcements';
import ComboNavbar from '../ComboNavbar';
import { socialMedia, weather, slide } from '../../utils/test-data';
import {
  navTree,
  navTreeTheSecond,
} from '../../utils/test-data/navigation/NavTestData';
import DemoSvgWhite from '../NavLogo/DemoSvgWhite';
import FavoriteCounter from '../FavoriteCounter';
import NavigationSearch from '../NavigationSearch';
import Weather from '../Weather';
import Link from '../Link';
import { useLocalStorage } from '../../hooks';
import { FavoritesData } from '../FavoriteButton';
import NavigationCallout from '../NavigationCallout';
import Icon from '../Icon';
import { Text } from '../Text';

export default {
  title: 'Widgets/ Announcements',
  component: Announcements,
  parameters: {
    layout: 'fullwidth'
  }
} as Meta<typeof Announcements>;

const Template: StoryFn<typeof Announcements> = (
  args: AnnouncementsProps,
) => {
  return <div>
    <Announcements {...args} />
      <Text
        variant='bodyLg'
        style={{ marginBlock: '1rem', marginInline: 'var(--page-margin)' }}
      >
        If the announcement is not displaying, open devTools in your
        browser and go to the &quot;Applications&quot; tab and
        then to &quot;Cookies&quot;. Find the cookie named
        &quot;announcements_[id]&quot; and delete it. Refresh
        the page. You should now see the announcement.
      </Text>
    </div>;
};

export const Default = Template.bind({});
Default.args = {
  slide: {
    ...slide,
    description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatum quis quod voluptatibus totam, iure amet quo adipisci dolorum veritatis vel deleniti officia ullam.'
  }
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
              imageUrl:
                'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_550,q_65,w_400,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
              minScreenWidth: '400px',
            },
            {
              imageUrl:
                'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_550,q_65,w_600,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
              minScreenWidth: '600px',
            },
            {
              imageUrl:
                'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_550,q_65,w_938,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
              minScreenWidth: '900px',
            },
          ],
          defaultSource: {
            imageUrl:
              'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_550,q_65,w_938,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
          },
        }}
        buttonLabel='Button label'
        buttonUrl='https://simpleviewinc.com'
        icon={
          <Icon
            name='cactus'
            appearance='solid'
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
              imageUrl:
                'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_550,q_65,w_400,x_3096,y_2146/v1/crm/demo/unnamed_82D106F1-5056-A36A-098DEBAD3FCE4495-82cf049f5056a36_82d2c2cb-5056-a36a-09d3f91e1d72d2c3',
              minScreenWidth: '400px',
            },
            {
              imageUrl:
                'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_550,q_65,w_600,x_3096,y_2146/v1/crm/demo/unnamed_82D106F1-5056-A36A-098DEBAD3FCE4495-82cf049f5056a36_82d2c2cb-5056-a36a-09d3f91e1d72d2c3',
              minScreenWidth: '600px',
            },
            {
              imageUrl:
                'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_550,q_65,w_938,x_3096,y_2146/v1/crm/demo/unnamed_82D106F1-5056-A36A-098DEBAD3FCE4495-82cf049f5056a36_82d2c2cb-5056-a36a-09d3f91e1d72d2c3',
              minScreenWidth: '900px',
            },
          ],
          defaultSource: {
            imageUrl:
              'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_550,q_65,w_938,x_3096,y_2146/v1/crm/demo/unnamed_82D106F1-5056-A36A-098DEBAD3FCE4495-82cf049f5056a36_82d2c2cb-5056-a36a-09d3f91e1d72d2c3',
          },
        }}
        buttonLabel='Button label'
        buttonUrl='https://simpleviewinc.com'
        icon={
          <Icon
            name='plate-wheat'
            appearance='solid'
            widthType='inherit'
            iconSize='custom'
            style={{ fontSize: '5rem', color: 'white' }}
          />
        }
      />
    </>
  );
};

const ComboNavTemplate: StoryFn<typeof Announcements> = (
	args: AnnouncementsProps,
) => {
	return (
		<div className='page-layout'>
			<style>
				{`:where(.page-layout:has(.open) .announcements) {display: none;}
          @media (min-width: 62.5em) {
            :where(.page-layout:has(.open) .announcements) {display: block;}
            :where(.page-layout:has(.combo-navbar.open) .announcements) {display: none;}
          }
        `}
			</style>
			<Announcements {...args} />
			<ComboNavbar
				navLists={[
					{ items: navTree, id: 'nav-tree-1' },
					{
						items: navTreeTheSecond,
						id: 'nav-tree-2',
						type: 'secondary',
					},
				]}
				shortcutLinks={[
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
				]}
				logoAsset={<DemoSvgWhite />}
				logoLabel='Home'
				logoLink={{ url: '/' }}
				socialMedia={socialMedia}
				ctaChildrenMobileHeader={<CTAChildren />}
				ctaChildrenMobileFooter={<CTAChildrenFooter />}
				headerWidgetsDesktop={
					<HeaderWidgetsDesktop hideSearch />
				}
				menuCallouts={<MenuCallouts />}
			/>
			<Text
				variant='bodyLg'
				style={{
					marginBlock: '1rem',
					marginInline: 'var(--page-margin)',
				}}
			>
				If the announcement is not displaying, open devTools in
				your browser and go to the &quot;Applications&quot; tab
				and then to &quot;Cookies&quot;. Find the cookie named
				&quot;announcements_[id]&quot; and delete it. Refresh
				the page. You should now see the announcement.
			</Text>
		</div>
	);
};

export const ComboNav = ComboNavTemplate.bind({});
ComboNav.args = {
	slide: {
		...slide,
		color: 'var(--brand-900)',
		description:
			'Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatum quis quod voluptatibus totam, iure amet quo adipisci dolorum veritatis vel deleniti officia ullam.',
	},
	readMoreButtonProps: {
		variant: 'secondaryWhite',
		label: (
			<span>
				Read More <Icon name='arrow-right' />
			</span>
		),
	},
	heading: 2,
	closeButtonContent: (
		<>
			<span style={{ paddingRight: '4px' }}>Close</span>
			<Icon
				name='square-xmark'
				iconSize='xl'
			/>
		</>
	),
};