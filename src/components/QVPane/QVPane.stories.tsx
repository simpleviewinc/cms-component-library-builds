import React, { useState } from 'react';
import { StoryFn, Meta } from '@storybook/react-webpack5';
import { faLocationDot } from '@fortawesome/pro-regular-svg-icons';
import QVPane from './QVPane';
import Image from '../Image';
import Icon from '../Icon';
import { Text } from '../Text';
import { WrapLink } from '../Link';
import { lodging } from '../../utils/test-data';
import { SVComponentWithChildren } from '../../types/shared';
import { getAssetUrl } from '../../utils/utils';

const Demo = ({ children }: SVComponentWithChildren) => {
	const [quickviewPaneOpen, setQuickviewPaneOpen] = useState<
		boolean | boolean[]
	>(false);

	return (
		<>
			<div
				style={{
					position: 'relative',
					width: '50%',
					height: '50%',
					margin: '5%',
				}}
			>
				<button
					onClick={() => setQuickviewPaneOpen(true)}
					aria-label='Open Quickview Modal'
					tabIndex={0}
					onKeyDown={(event) =>
						(event.key === 'Enter' ||
							event.key === 'Space') &&
						setQuickviewPaneOpen(true)
					}
				>
					<h5>Click me, I open a QV Pane</h5>
				</button>
			</div>
			<QVPane
				isOpen={quickviewPaneOpen}
				setIsOpen={setQuickviewPaneOpen}
			>
				{children}
			</QVPane>
		</>
	);
};

export default {
	title: 'Widgets/Quick View Pane',
	component: Demo,
	parameters: {
		docs: {
			description: {
				component:
					'QVPane is for displaying any supplied children as a QVPane on click of some specified button.',
			},
		},
	},
} as Meta<typeof Demo>;

const Template: StoryFn = (args) => <Demo {...args} />;
export const LodgingShort = Template.bind({});
LodgingShort.args = {
	children: (
		<div>
			<Image
				id={lodging.asset._id}
				defaultSource={{
					url: getAssetUrl({
						asset: lodging.asset,
					}),
				}}
			/>
			<WrapLink link={lodging.link}>
				<h3>{lodging.title}</h3>
			</WrapLink>
			{!!lodging.region && (
				<Text style={{ marginBottom: '10px' }}>
					<Icon
						def={faLocationDot}
						style={{ marginRight: '5px' }}
					/>
					{lodging.region.title}
				</Text>
			)}
			{!!lodging.rating && (
				<WrapLink
					link={{
						url: lodging.rating.link,
						target: '_blank',
					}}
				>
					<Image
						id='rating-image'
						style={{ marginBottom: '10px' }}
						defaultSource={{
							url: lodging.rating.image,
						}}
						alt={`${lodging.rating.rating} star rating`}
					/>
				</WrapLink>
			)}
			<Text>{lodging.description}</Text>
		</div>
	),
};
export const LodgingLong = Template.bind({});
LodgingLong.args = {
	children: (
		<div>
			<Image
				id={lodging.asset._id}
				defaultSource={{
					url: getAssetUrl({
						asset: lodging.asset,
					}),
				}}
			/>
			<WrapLink link={lodging.link}>
				<h3>{lodging.title}</h3>
			</WrapLink>
			{!!lodging.region && (
				<Text style={{ marginBottom: '10px' }}>
					<Icon
						def={faLocationDot}
						style={{ marginRight: '5px' }}
					/>
					{lodging.region.title}
				</Text>
			)}
			{!!lodging.rating && (
				<WrapLink
					link={{
						url: lodging.rating.link,
						target: '_blank',
					}}
				>
					<Image
						id='rating-image'
						style={{ marginBottom: '10px' }}
						defaultSource={{
							url: lodging.rating.image,
						}}
						alt={`${lodging.rating.rating} star rating`}
					/>
				</WrapLink>
			)}
			<Text>{lodging.description}</Text>
			<Text>{lodging.description}</Text>
			<Text>{lodging.description}</Text>
			<Text>{lodging.description}</Text>
			<Text>{lodging.description}</Text>
		</div>
	),
};
