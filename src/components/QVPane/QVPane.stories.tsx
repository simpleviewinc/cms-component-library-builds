import React, { useState } from 'react';
import { StoryFn, Meta } from '@storybook/react';
import { faLocationDot } from '@fortawesome/pro-regular-svg-icons';
import QVPane from './QVPane';
import Image from '../Image';
import Icon from '../Icon';
import { Text } from '../Text';
import { WrapLink } from '../Link';
import { accommodation } from '../../utils/test-data';
import { SVComponentWithChildren } from '../../types/shared';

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

const meta: Meta = {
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
};

export default meta;

const Template: StoryFn = (args) => <Demo {...args} />;
export const AccommodationShort = Template.bind({});
AccommodationShort.args = {
	children: (
		<div>
			<Image
				id={accommodation.asset._id}
				defaultSource={{
					imageUrl: accommodation.asset.thumbnail,
				}}
			/>
			<WrapLink link={accommodation.link}>
				<h3>{accommodation.title}</h3>
			</WrapLink>
			{!!accommodation.region && (
				<Text style={{ marginBottom: '10px' }}>
					<Icon
						def={faLocationDot}
						style={{ marginRight: '5px' }}
					/>
					{accommodation.region.title}
				</Text>
			)}
			{!!accommodation.rating && (
				<WrapLink
					link={{
						url: accommodation.rating.link,
						target: '_blank',
					}}
				>
					<Image
						id='rating-image'
						style={{ marginBottom: '10px' }}
						defaultSource={{
							imageUrl: accommodation.rating.image,
						}}
						alt={`${accommodation.rating.rating} star rating`}
					/>
				</WrapLink>
			)}
			<Text>{accommodation.description}</Text>
		</div>
	),
};
export const AccommodationLong = Template.bind({});
AccommodationLong.args = {
	children: (
		<div>
			<Image
				id={accommodation.asset._id}
				defaultSource={{
					imageUrl: accommodation.asset.thumbnail,
				}}
			/>
			<WrapLink link={accommodation.link}>
				<h3>{accommodation.title}</h3>
			</WrapLink>
			{!!accommodation.region && (
				<Text style={{ marginBottom: '10px' }}>
					<Icon
						def={faLocationDot}
						style={{ marginRight: '5px' }}
					/>
					{accommodation.region.title}
				</Text>
			)}
			{!!accommodation.rating && (
				<WrapLink
					link={{
						url: accommodation.rating.link,
						target: '_blank',
					}}
				>
					<Image
						id='rating-image'
						style={{ marginBottom: '10px' }}
						defaultSource={{
							imageUrl: accommodation.rating.image,
						}}
						alt={`${accommodation.rating.rating} star rating`}
					/>
				</WrapLink>
			)}
			<Text>{accommodation.description}</Text>
			<Text>{accommodation.description}</Text>
			<Text>{accommodation.description}</Text>
			<Text>{accommodation.description}</Text>
			<Text>{accommodation.description}</Text>
		</div>
	),
};
