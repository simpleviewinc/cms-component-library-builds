import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import LEOSidebarLayout, {
	type LEOSidebarLayoutProps,
} from './LEOSidebarLayout';
import listingData from '../../../../utils/test-data/LEO/ListingTestData';
import Icon from '../../../Icon';
import { Text } from '../../../Text';
import Rating from '../../../Rating';
import { WrapLink } from '../../../Link';
import SocialIcon from '../../../SocialIcon';
import { accommodation, socialMedia } from '../../../../utils/test-data';
import { SocialTypes } from '../../../SocialIcon/SocialIcon';
import Billboard from '../../../Billboard';
import { Accordion, AccordionTab } from '../../../Accordion';

export default {
	title: 'Widgets / LEO Sidebar Layout',
	component: LEOSidebarLayout,
} as Meta<typeof LEOSidebarLayout>;

const Template: StoryFn<typeof LEOSidebarLayout> = (
	args: LEOSidebarLayoutProps,
) => {
	return <LEOSidebarLayout {...args} />;
};

const MockMobileTemplate: StoryFn<typeof LEOSidebarLayout> = (
	args: LEOSidebarLayoutProps,
) => {
	return (
		<div>
			<Billboard
				variant='slim'
				data={accommodation}
				style={{ marginBottom: '2rem' }}
			/>
			<div
				style={{
					display: 'flex',
					flexDirection: 'column-reverse',
					gap: '2rem',
				}}
			>
				<div style={{ flexGrow: '1' }}>
					<Accordion
						defaultOpen='1'
						fullwidth
					>
						<AccordionTab
							id='1'
							label='Overview'
						>
							<Text>
								Lorem ipsum dolor sit amet consectetur
								adipisicing elit. Qui sit rem ratione
								doloribus dolore magni illo dolores
								corporis animi autem aliquam, expedita
								numquam dolorem possimus. Et eaque
								ratione inventore quae! Lorem ipsum
								dolor sit amet consectetur adipisicing
								elit. Repellat at ab quaerat
								consequatur, reprehenderit magni magnam
								id cupiditate? Quasi, veritatis. At
								culpa magni facilis hic nam nobis,
								molestias ipsum. Blanditiis! Lorem ipsum
								dolor sit amet consectetur adipisicing
								elit. Qui sit rem ratione doloribus
								dolore magni illo dolores corporis animi
								autem aliquam, expedita numquam dolorem
								possimus. Et eaque ratione inventore
								quae! Lorem ipsum dolor sit amet
								consectetur adipisicing elit. Repellat
								at ab quaerat consequatur, reprehenderit
								magni magnam id cupiditate? Quasi,
								veritatis. At culpa magni facilis hic
								nam nobis, molestias ipsum. Blanditiis!
							</Text>
						</AccordionTab>
						<AccordionTab
							id='2'
							label='Map'
						>
							<Text>
								Lorem ipsum dolor sit amet consectetur
								adipisicing elit. Qui sit rem ratione
								doloribus dolore magni illo dolores
								corporis animi autem aliquam, expedita
								numquam dolorem possimus. Et eaque
								ratione inventore quae! Lorem ipsum
								dolor sit amet consectetur adipisicing
								elit. Repellat at ab quaerat
								consequatur, reprehenderit magni magnam
								id cupiditate? Quasi, veritatis. At
								culpa magni facilis hic nam nobis,
								molestias ipsum. Blanditiis!
							</Text>
						</AccordionTab>
						<AccordionTab
							id='3'
							label='Amenities'
						>
							<Text>
								Lorem ipsum dolor sit amet consectetur
								adipisicing elit. Qui sit rem ratione
								doloribus dolore magni illo dolores
								corporis animi autem aliquam, expedita
								numquam dolorem possimus. Et eaque
								ratione inventore quae! Lorem ipsum
								dolor sit amet consectetur adipisicing
								elit. Repellat at ab quaerat
								consequatur, reprehenderit magni magnam
								id cupiditate? Quasi, veritatis. At
								culpa magni facilis hic nam nobis,
								molestias ipsum. Blanditiis!
							</Text>
						</AccordionTab>
						<AccordionTab
							id='4'
							label='Offers'
						>
							<Text>
								Lorem ipsum dolor sit amet consectetur
								adipisicing elit. Qui sit rem ratione
								doloribus dolore magni illo dolores
								corporis animi autem aliquam, expedita
								numquam dolorem possimus. Et eaque
								ratione inventore quae! Lorem ipsum
								dolor sit amet consectetur adipisicing
								elit. Repellat at ab quaerat
								consequatur, reprehenderit magni magnam
								id cupiditate? Quasi, veritatis. At
								culpa magni facilis hic nam nobis,
								molestias ipsum. Blanditiis! Lorem ipsum
								dolor sit amet consectetur adipisicing
								elit. Qui sit rem ratione doloribus
								dolore magni illo dolores corporis animi
								autem aliquam, expedita numquam dolorem
								possimus. Et eaque ratione inventore
								quae! Lorem ipsum dolor sit amet
								consectetur adipisicing elit. Repellat
								at ab quaerat consequatur, reprehenderit
								magni magnam id cupiditate? Quasi,
								veritatis. At culpa magni facilis hic
								nam nobis, molestias ipsum. Blanditiis!
							</Text>
						</AccordionTab>
					</Accordion>
				</div>
				<LEOSidebarLayout {...args} />
			</div>
		</div>
	);
};

const MockDesktopTemplate: StoryFn<typeof LEOSidebarLayout> = (
	args: LEOSidebarLayoutProps,
) => {
	return (
		<div>
			<Billboard
				variant='slim'
				data={accommodation}
				style={{ marginBottom: '2rem' }}
			/>
			<div
				style={{
					display: 'flex',
					gap: '2rem',
				}}
			>
				<div style={{ flexGrow: '1' }}>
					<Accordion
						defaultOpen='all'
						fullwidth
					>
						<AccordionTab
							id='1'
							label='Overview'
						>
							<Text>
								Lorem ipsum dolor sit amet consectetur
								adipisicing elit. Qui sit rem ratione
								doloribus dolore magni illo dolores
								corporis animi autem aliquam, expedita
								numquam dolorem possimus. Et eaque
								ratione inventore quae! Lorem ipsum
								dolor sit amet consectetur adipisicing
								elit. Repellat at ab quaerat
								consequatur, reprehenderit magni magnam
								id cupiditate? Quasi, veritatis. At
								culpa magni facilis hic nam nobis,
								molestias ipsum. Blanditiis! Lorem ipsum
								dolor sit amet consectetur adipisicing
								elit. Qui sit rem ratione doloribus
								dolore magni illo dolores corporis animi
								autem aliquam, expedita numquam dolorem
								possimus. Et eaque ratione inventore
								quae! Lorem ipsum dolor sit amet
								consectetur adipisicing elit. Repellat
								at ab quaerat consequatur, reprehenderit
								magni magnam id cupiditate? Quasi,
								veritatis. At culpa magni facilis hic
								nam nobis, molestias ipsum. Blanditiis!
							</Text>
						</AccordionTab>
						<AccordionTab
							id='2'
							label='Map'
						>
							<Text>
								Lorem ipsum dolor sit amet consectetur
								adipisicing elit. Qui sit rem ratione
								doloribus dolore magni illo dolores
								corporis animi autem aliquam, expedita
								numquam dolorem possimus. Et eaque
								ratione inventore quae! Lorem ipsum
								dolor sit amet consectetur adipisicing
								elit. Repellat at ab quaerat
								consequatur, reprehenderit magni magnam
								id cupiditate? Quasi, veritatis. At
								culpa magni facilis hic nam nobis,
								molestias ipsum. Blanditiis!
							</Text>
						</AccordionTab>
						<AccordionTab
							id='3'
							label='Amenities'
						>
							<Text>
								Lorem ipsum dolor sit amet consectetur
								adipisicing elit. Qui sit rem ratione
								doloribus dolore magni illo dolores
								corporis animi autem aliquam, expedita
								numquam dolorem possimus. Et eaque
								ratione inventore quae! Lorem ipsum
								dolor sit amet consectetur adipisicing
								elit. Repellat at ab quaerat
								consequatur, reprehenderit magni magnam
								id cupiditate? Quasi, veritatis. At
								culpa magni facilis hic nam nobis,
								molestias ipsum. Blanditiis!
							</Text>
						</AccordionTab>
						<AccordionTab
							id='4'
							label='Offers'
						>
							<Text>
								Lorem ipsum dolor sit amet consectetur
								adipisicing elit. Qui sit rem ratione
								doloribus dolore magni illo dolores
								corporis animi autem aliquam, expedita
								numquam dolorem possimus. Et eaque
								ratione inventore quae! Lorem ipsum
								dolor sit amet consectetur adipisicing
								elit. Repellat at ab quaerat
								consequatur, reprehenderit magni magnam
								id cupiditate? Quasi, veritatis. At
								culpa magni facilis hic nam nobis,
								molestias ipsum. Blanditiis! Lorem ipsum
								dolor sit amet consectetur adipisicing
								elit. Qui sit rem ratione doloribus
								dolore magni illo dolores corporis animi
								autem aliquam, expedita numquam dolorem
								possimus. Et eaque ratione inventore
								quae! Lorem ipsum dolor sit amet
								consectetur adipisicing elit. Repellat
								at ab quaerat consequatur, reprehenderit
								magni magnam id cupiditate? Quasi,
								veritatis. At culpa magni facilis hic
								nam nobis, molestias ipsum. Blanditiis!
							</Text>
						</AccordionTab>
					</Accordion>
				</div>
				<LEOSidebarLayout {...args} />
			</div>
		</div>
	);
};

const childrenEls = (
	<div
		style={{
			display: 'flex',
			flexDirection: 'column',
			gap: '0.5rem',
		}}
	>
		<div style={{ display: 'flex', gap: '0.5rem' }}>
			<Icon
				name='location-dot'
				appearance='light'
			/>
			<Text variant='textMd'>
				{listingData[0].address1} {listingData[0].address2}
			</Text>
		</div>
		<div style={{ display: 'flex', gap: '0.5rem' }}>
			<Icon
				name='phone'
				appearance='light'
			/>
			<Text>{listingData[0].phone}</Text>
		</div>
		<div style={{ display: 'flex', gap: '0.5rem' }}>
			<Icon
				name='envelope'
				appearance='light'
			/>
			<Text variant='textMd'>{listingData[0].email}</Text>
		</div>
		<div>
			<Text variant='textMd'>
				{listingData[0]?.amenities?.[0]?.value}
			</Text>
		</div>
		<div
			style={{
				display: 'flex',
				flexDirection: 'column',
				gap: '0.5rem',
			}}
		>
			{listingData[0].tripadvisor?.rating && (
				<Rating
					rating={listingData[0].tripadvisor?.rating}
					tripAdvisorRatingImageUrl={
						listingData[0].tripadvisor.ratingimage
					}
				/>
			)}
			{listingData[0].tripadvisor?.rankstring && (
				<Text variant='textMd'>
					{listingData[0].tripadvisor.rankstring}
				</Text>
			)}
			{listingData[0].tripadvisor?.taurl && (
				<WrapLink
					link={{ url: listingData[0].tripadvisor.taurl }}
				>
					<Text variant='textMd'>
						{listingData[0].tripadvisor.reviews} Reviews
						<Icon
							name='chevron-right'
							appearance='light'
						/>
					</Text>
				</WrapLink>
			)}
		</div>
		<div>
			{socialMedia.map((item) => (
				<SocialIcon
					key={item.id}
					socialName={
						item.social_network as keyof typeof SocialTypes
					}
					sizeVariant='md'
					link={item.link}
				/>
			))}
		</div>
		<WrapLink
			style={{ display: 'flex', gap: '0.5rem' }}
			link={
				listingData[0].url ? { url: listingData[0].url } : null
			}
		>
			<Icon
				name='globe'
				appearance='light'
			/>
			<Text variant='textMd'>Website</Text>
			<Icon
				name='chevron-right'
				appearance='light'
			/>
		</WrapLink>
	</div>
);

export const Default = Template.bind({});
Default.args = {
	children: childrenEls,
};

export const DesktopMockup = MockDesktopTemplate.bind({});
DesktopMockup.args = {
	children: childrenEls,
};

export const MobileMockup = MockMobileTemplate.bind({});
MobileMockup.args = {
	children: childrenEls,
};
