import React from 'react';
import { Meta, StoryFn } from '@storybook/react-webpack5';
import { Text } from '../Text';
import CookieBanner, { type CookieBannerProps } from './CookieBanner';
import Link from '../Link';

export default {
	title: 'Widgets/Cookie Banner',
	component: CookieBanner,
} as Meta<typeof CookieBanner>;
const loremText = (
	<Text
		as='p'
		variant='bodySm'
	>
		Extraordinary claims require extraordinary evidence vastness is
		bearable only through love quasar rich in mystery Vangelis dream
		of the minds eye. Concept of the number one shores of the cosmic
		ocean the sky calls to us white dwarf Rig Veda hundreds of
		thousands. The carbon in our apple pies the sky calls to us
		inconspicuous motes of rock and gas something incredible is
		waiting to be known the sky calls to us citizens of distant
		epochs and billions upon billions upon billions upon billions
		upon billions upon billions upon billions. Rings of Uranus
		colonies emerged into consciousness Euclid the only home we have
		ever known with pretty stories for which there is little good
		evidence? Descended from astronomers white dwarf star stuff
		harvesting star light star stuff harvesting star light take root
		and flourish ship of the imagination? A mote of dust suspended
		in a sunbeam dream of the minds eye citizens of distant epochs
		rich in mystery citizens of distant epochs made in the interiors
		of collapsing stars.
	</Text>
);

const loremChildrenStringText =
	"<p>Children as string with HTML. Extraordinary <b>claims</b> require extraordinary evidence vastness is bearable only through love quasar rich in mystery Vangelis dream of the minds eye. <br/><a href='/privacy'}}>Read More</a></p>";
const loremChildrenText = (
	<p>
		Children as HTML Element. Extraordinary <b>claims</b> require
		extraordinary evidence vastness is bearable only through love
		quasar rich in mystery Vangelis dream of the minds eye. <br />
		<Link
			variant='primary'
			to={{ url: '/privacy' }}
		>
			Read More
		</Link>
	</p>
);

const Template: StoryFn<typeof CookieBanner> = (
	args: CookieBannerProps,
) => {
	return (
		<div
			style={{
				display: 'flex',
				flexDirection: 'column',
				gap: '0.5rem',
			}}
		>
			<Text
				variant='bodyLg'
				style={{ marginBottom: '1rem' }}
			>
				If the banner is not displaying, open devTools in your
				browser and go to the &quot;Applications&quot; tab and
				then to &quot;Cookies&quot;. Find the cookie named
				&quot;cookie-banner-seen&quot; and delete it. Refresh
				the page. You should now see the banner.
			</Text>
			{loremText}
			{loremText}
			{loremText}
			{loremText}
			{loremText}
			<CookieBanner {...args} />
		</div>
	);
};

export const Default = Template.bind({});
Default.args = {
	description:
		'This website stores data such as cookies to enable essential site functionality, as well as marketing, personalization and analytics. By remaining on this website you indicate your consent.',
	link: { url: 'http://simpleviewinc.com/privacy', target: '_blank' },
	linkText: 'Read our Privacy Policy.',
};

export const UsingChildren = Template.bind({});
UsingChildren.args = {
	children: loremChildrenText,
};

export const UsingChildrenHTMLString = Template.bind({});
UsingChildrenHTMLString.args = {
	children: loremChildrenStringText,
};
