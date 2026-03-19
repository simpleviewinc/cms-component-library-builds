import React, { useState } from 'react';
import { StoryFn, Meta } from '@storybook/react-webpack5';
import { faCheck } from '@fortawesome/pro-solid-svg-icons';
import FilterOverlay from './FilterOverlay';
import InputToggle from '../InputToggle';
import { Text } from '../Text';
import Button from '../Button';

export default {
	title: 'Modules/Filter Overlay',
	component: FilterOverlay,
} as Meta<typeof FilterOverlay>;

const Template: StoryFn<typeof FilterOverlay> = (args) => {
	const { children } = { ...args };
	const [filterOverlayOpen, setFilterOverlayOpen] =
		useState<boolean>(false);
	return (
		<>
			<div
				style={{
					position: 'relative',
					maxWidth: '80%',
					margin: '2rem auto',
				}}
			>
				<Button
					onClick={() => setFilterOverlayOpen(true)}
					aria-label='Open Filter Modal'
					tabIndex={0}
					onKeyDown={(event) =>
						(event.key === 'Enter' ||
							event.key === 'Space') &&
						setFilterOverlayOpen(true)
					}
					style={{
						marginBottom: '2rem',
					}}
				>
					Filters
				</Button>

				<Text
					as='p'
					variant='bodySm'
				>
					Any filters in this story are not functional and are
					only included for styling purposes. Extraordinary
					claims require extraordinary evidence vastness is
					bearable only through love quasar rich in mystery
					Vangelis dream of the minds eye. Concept of the
					number one shores of the cosmic ocean the sky calls
					to us white dwarf Rig Veda hundreds of thousands.
					The carbon in our apple pies the sky calls to us
					inconspicuous motes of rock and gas something
					incredible is waiting to be known the sky calls to
					us citizens of distant epochs and billions upon
					billions upon billions upon billions upon billions
					upon billions upon billions. Rings of Uranus
					colonies emerged into consciousness Euclid the only
					home we have ever known with pretty stories for
					which there is little good evidence? Descended from
					astronomers white dwarf star stuff harvesting star
					light star stuff harvesting star light take root and
					flourish ship of the imagination? A mote of dust
					suspended in a sunbeam dream of the minds eye
					citizens of distant epochs rich in mystery citizens
					of distant epochs made in the interiors of
					collapsing stars.
				</Text>
			</div>
			<FilterOverlay
				isOpen={filterOverlayOpen}
				setIsOpen={setFilterOverlayOpen}
			>
				<>
					{children}
					<Button
						style={{ position: 'sticky', bottom: '0px' }}
						startIcon={{ def: faCheck }}
						onClick={() => {
							setFilterOverlayOpen(false);
						}}
					>
						Apply
					</Button>
				</>
			</FilterOverlay>
		</>
	);
};

export const Standard = Template.bind({});
Standard.args = {
	children: (
		<div
			style={{
				display: 'flex',
				flexDirection: 'column',
				gap: '12px',
				padding: '4px 0 40px',
				height: 'calc(100% - 60px)',
			}}
		>
			<div>Example Children</div>
			Example children data
		</div>
	),
};

export const Demo = Template.bind({});
Demo.args = {
	children: (
		<div
			style={{
				display: 'flex',
				flexDirection: 'column',
				gap: '12px',
				padding: '4px 0 40px',
			}}
		>
			<Text
				key='title'
				as='h5'
				variant='displayXs'
				weight='semibold'
			>
				Filters
			</Text>
			<InputToggle
				key='input-key-1'
				label='input-toggle-label-1'
				name='input-toggle-name-1'
			/>
			<InputToggle
				key='input-key-2'
				label='input-toggle-label-2'
				name='input-toggle-name-2'
			/>
			<InputToggle
				key='input-key-3'
				label='input-toggle-label-3'
				name='input-toggle-name-3'
			/>
			<InputToggle
				key='input-key-4'
				label='input-toggle-label-4'
				name='input-toggle-name-4'
			/>
			<InputToggle
				key='input-key-5'
				label='input-toggle-label-5'
				name='input-toggle-name-5'
			/>
			<InputToggle
				key='input-key-6'
				label='input-toggle-label-6'
				name='input-toggle-name-6'
			/>
			<InputToggle
				key='input-key-7'
				label='input-toggle-label-7'
				name='input-toggle-name-7'
			/>
			<InputToggle
				key='input-key-8'
				label='input-toggle-label-8'
				name='input-toggle-name-8'
			/>
			<InputToggle
				key='input-key-9'
				label='input-toggle-label-9'
				name='input-toggle-name-9'
			/>
			<InputToggle
				key='input-key-10'
				label='input-toggle-label-10'
				name='input-toggle-name-10'
			/>
			<InputToggle
				key='input-key-11'
				label='input-toggle-label-11'
				name='input-toggle-name-11'
			/>
			<InputToggle
				key='input-key-12'
				label='input-toggle-label-12'
				name='input-toggle-name-12'
			/>
			<InputToggle
				key='input-key-13'
				label='input-toggle-label-13'
				name='input-toggle-name-13'
			/>
			<InputToggle
				key='input-key-14'
				label='input-toggle-label-14'
				name='input-toggle-name-14'
			/>
			<InputToggle
				key='input-key-15'
				label='input-toggle-label-15'
				name='input-toggle-name-15'
			/>
			<InputToggle
				key='input-key-16'
				label='input-toggle-label-16'
				name='input-toggle-name-16'
			/>
			<InputToggle
				key='input-key-17'
				label='input-toggle-label-17'
				name='input-toggle-name-17'
			/>
			<InputToggle
				key='input-key-18'
				label='input-toggle-label-18'
				name='input-toggle-name-18'
			/>
			<InputToggle
				key='input-key-19'
				label='input-toggle-label-19'
				name='input-toggle-name-19'
			/>
			<InputToggle
				key='input-key-20'
				label='input-toggle-label-20'
				name='input-toggle-name-20'
			/>
		</div>
	),
};
