import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import { Text } from '../Text';
import PopupCallout, { type PopupCalloutProps } from './PopupCallout';

export default {
	title: 'Widgets/Popup Callout',
	component: PopupCallout,
	parameters: {
		layout: 'fullscreen',
	},
} as Meta<typeof PopupCallout>;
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

const Template: StoryFn<typeof PopupCallout> = (
	args: PopupCalloutProps,
) => {
	return (
		<div style={{ position: 'relative' }}>
			<div
				style={{
					display: 'flex',
					flexDirection: 'column',
					gap: '0.5rem',
					margin: '1rem',
				}}
			>
				<Text
					variant='bodyLg'
					style={{ marginBottom: '1rem' }}
				>
					If the popup callout is not displaying, open
					devTools in your browser and go to the
					&quot;Applications&quot; tab and then to
					&quot;Cookies&quot;. Find the cookie named
					&quot;popup-callout-test-[form or redirect]&quot;
					and delete it. Refresh the page. You should now see
					the banner.
				</Text>
				{loremText}
				{loremText}
				{loremText}
				{loremText}
				{loremText}
			</div>
			<PopupCallout {...args} />
		</div>
	);
};

export const Default = Template.bind({});
Default.args = {
	title: 'Callout Title',
	description:
		'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
	buttonLink: {
		url: 'http://simpleviewinc.com/subscribe',
		target: '_blank',
	},
	image: {
		id: '138_3_10613',
		sources: [
			{
				imageUrl:
					'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_284,q_65,w_503,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
				minScreenWidth: '600px',
				imageFormat: 'avif',
			},
			{
				imageUrl:
					'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_webp,g_xy_center,h_284,q_65,w_503,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
				minScreenWidth: '600px',
				imageFormat: 'webp',
			},
			{
				imageUrl:
					'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,g_xy_center,h_284,q_65,w_503,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
				minScreenWidth: '600px',
				imageFormat: 'jpg',
			},
			{
				imageUrl:
					'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_162,q_65,w_286,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
				imageFormat: 'avif',
			},
			{
				imageUrl:
					'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_webp,g_xy_center,h_162,q_65,w_286,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
				imageFormat: 'webp',
			},
		],
		defaultSource: {
			imageUrl:
				'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,g_xy_center,h_162,q_65,w_286,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
			width: 286,
			height: 162,
		},
		altText: 'SC Pride',
		loading: 'eager',
	},
	cookieProps: {
		name: 'popup-callout-test-redirect',
		'max-age': 60 * 60 * 24 * 30,
		value: 'true',
	},
	showOnExit: true,
};

export const Form = Template.bind({});
Form.args = {
	title: 'Callout Title',
	description:
		'Open devTools and view the console to see the results of the `onSubmit` handler once `Subscribe` is clicked.',
	formFields: [
		{
			name: 'name',
			label: 'Name',
			placeholder: 'ex. John Doe',
		},
		{
			name: 'email',
			label: 'Email Address',
			placeholder: 'example@website.com',
			required: true,
		},
	],
	onSubmit: (e) => {
		e.preventDefault();
		const formData = new FormData(e.target as HTMLFormElement);
		const formValues = Object.fromEntries(formData.entries());
		// eslint-disable-next-line no-console
		console.log(formValues);
	},
	cookieProps: {
		name: 'popup-callout-test-form',
		'max-age': 60 * 60 * 24 * 30,
		value: 'true',
	},
	delayTime: 1000,
};
