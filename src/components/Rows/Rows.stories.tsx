import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import Rows, { type RowsProps } from './Rows';
import * as testData from '../../utils/test-data';
// import { DateTidbitProps } from '../DateTidbit';

export default {
	title: 'Widgets/Rows',
	component: Rows,
} as Meta<typeof Rows>;

// Card
const Template: StoryFn<typeof Rows> = (args: RowsProps) => {
	return (
		<Rows
			dataArray={[
				testData.slide,
				{ hasTripBuilder: true, ...testData.accommodation },
				{ hasTripBuilder: true, ...testData.restaurant },
				{ hasTripBuilder: true, ...testData.offer },
				{ hasTripBuilder: true, ...testData.attraction },
			]}
			listingsCategoryMap={testData.listingsCategoryMap}
			componentType='card'
			rowTitle='Row Title'
			rowLink={{
				url: 'www.simpleviewinc.com',
				target: '_blank',
			}}
			data-testid='test-rows'
		/>
	);
};

export const Default = Template.bind({});
Default.args = {
	dataArray: [
		testData.slide,
		{ hasTripBuilder: true, ...testData.accommodation },
		{ hasTripBuilder: true, ...testData.restaurant },
		{ hasTripBuilder: true, ...testData.offer },
		{ hasTripBuilder: true, ...testData.attraction },
	],
	listingsCategoryMap: testData.listingsCategoryMap,
	// sizeVariant: 'sm',
	componentType: 'card',
	title: 'Row Title',
	rowTitle: 'Row Title',
	rowLink: {
		url: 'www.simpleviewinc.com',
		target: '_blank',
	},
};

// Cover
const TemplateCover: StoryFn<typeof Rows> = (args: RowsProps) => {
	return <Rows {...args} />;
};

export const DefaultCover = TemplateCover.bind({});
DefaultCover.args = {
	dataArray: [
		testData.slide,
		{ hasTripBuilder: true, ...testData.accommodation },
		{ hasTripBuilder: true, ...testData.restaurant },
		{ hasTripBuilder: true, ...testData.offer },
		// { hasTripBuilder: true, ...testData.attraction },
		// { hasTripBuilder: true, ...testData.event },
		// testData.blog,
	],
	listingsCategoryMap: testData.listingsCategoryMap,
	sizeVariant: 'sm',
	componentType: 'cover',
	rowTitle: 'This is a cover row',
	rowLink: {
		url: 'www.simpleviewinc.com',
		target: '_blank',
	},
};

// Tidbit
const TemplateTidbit: StoryFn<typeof Rows> = (args: RowsProps) => {
	return <Rows {...args} />;
};

export const DefaultTidbit = TemplateTidbit.bind({});
DefaultTidbit.args = {
	dataArray: [
		testData.slide,
		{ hasTripBuilder: true, ...testData.accommodation },
		{ hasTripBuilder: true, ...testData.restaurant },
		{ hasTripBuilder: true, ...testData.offer },
	],
	listingsCategoryMap: testData.listingsCategoryMap,
	sizeVariant: 'md',
	componentType: 'tidbit',
	rowTitle: 'This is a tidbit row',
	rowLink: {
		url: 'www.simpleviewinc.com',
		target: '_blank',
	},
};

// Tile
const TemplateTile: StoryFn<typeof Rows> = (args: RowsProps) => {
	return <Rows {...args} />;
};

export const DefaultTile = TemplateTile.bind({});
DefaultTile.args = {
	dataArray: [
		testData.slide,
		{ hasTripBuilder: true, ...testData.accommodation },
		{ hasTripBuilder: true, ...testData.restaurant },
		{ hasTripBuilder: true, ...testData.offer },
		{ hasTripBuilder: true, ...testData.attraction },
		{ hasTripBuilder: true, ...testData.event },
		{ hasTripBuilder: true, ...testData.event },
	],
	listingsCategoryMap: testData.listingsCategoryMap,
	heading: 6,
	componentType: 'tile',
	rowTitle: 'This is a tile row',
	rowLink: {
		url: 'www.simpleviewinc.com',
		target: '_blank',
	},
};

// IconTile
const TemplateIconTile: StoryFn<typeof Rows> = (args: RowsProps) => {
	return <Rows {...args} />;
};

export const DefaultIconTile = TemplateIconTile.bind({});
DefaultIconTile.args = {
	dataArray: [
		testData.slide,
		{ hasTripBuilder: true, ...testData.accommodation },
		{ hasTripBuilder: true, ...testData.restaurant },
		{ hasTripBuilder: true, ...testData.offer },
		{ hasTripBuilder: true, ...testData.attraction },
		{ hasTripBuilder: true, ...testData.event },
		{ hasTripBuilder: true, ...testData.event },
	],
	listingsCategoryMap: testData.listingsCategoryMap,
	sizeVariant: 'md',
	componentType: 'iconTile',
	rowTitle: 'Row Title',
	rowLink: {
		url: 'www.simpleviewinc.com',
		target: '_blank',
	},
};

// Postcard
const TemplatePostcard: StoryFn<typeof Rows> = (args: RowsProps) => {
	return <Rows {...args} />;
};

export const DefaultPostcard = TemplatePostcard.bind({});
DefaultPostcard.args = {
	dataArray: [
		testData.slide,
		{ hasTripBuilder: true, ...testData.accommodation },
		{ hasTripBuilder: true, ...testData.restaurant },
	],
	listingsCategoryMap: testData.listingsCategoryMap,
	sizeVariant: 'md',
	componentType: 'postcard',
	rowTitle: 'This is a postcard row',
	rowLink: {
		url: 'www.simpleviewinc.com',
		target: '_blank',
	},
};

// ImageTidbit
const TemplateImageTidbit: StoryFn<typeof Rows> = (args: RowsProps) => {
	return <Rows {...args} />;
};

export const DefaultImageTidbit = TemplateImageTidbit.bind({});
DefaultImageTidbit.args = {
	dataArray: [
		testData.slide,
		{ hasTripBuilder: true, ...testData.accommodation },
		{ hasTripBuilder: true, ...testData.restaurant },
	],
	listingsCategoryMap: testData.listingsCategoryMap,
	sizeVariant: 'md',
	componentType: 'imageTidbit',
	rowTitle: 'This is a image tidbit row',
	rowLink: {
		url: 'www.simpleviewinc.com',
		target: '_blank',
	},
};

// IconTidbit
// const TemplateIconTidbit: StoryFn<typeof Rows> = (args: RowsProps) => {
// 	return <Rows {...args} />;
// };

// export const DefaultIconTidbit = TemplateIconTidbit.bind({});
// DefaultIconTidbit.args = {
// 	dataArray: [testData.slide, testData.slide, testData.slide],
// 	listingsCategoryMap: testData.listingsCategoryMap,
// 	sizeVariant: 'md',
// 	componentType: 'iconTidbit',
// 	rowTitle: 'This is a icon tidbit row',
// 	rowLink: {
// 		url: 'www.simpleviewinc.com',
// 		target: '_blank',
// 	},
// };

// DateTidbit
// const TemplateDateTidbit: StoryFn<typeof Rows> = (args: RowsProps) => {
// 	return <Rows {...args} />;
// };

// export const DefaultDateTidbit = TemplateDateTidbit.bind({});
// const testDataDate: DateTidbitProps = {
// 	startDate: '2023-02-13T21:00:41.525Z',
// 	endDate: '2023-02-15T21:00:41.525Z',
// 	title: 'This is a date tidbit row',
// 	description: 'This is a date tidbit row',
// };
// DefaultDateTidbit.args = {
// 	dataArray: [{ ...testData.event }, { ...testData.event }],
// 	listingsCategoryMap: testData.listingsCategoryMap,
// 	sizeVariant: 'md',
// 	componentType: 'dateTidbit',
// 	rowTitle: 'This is a date tidbit row',
// 	rowLink: {
// 		url: 'www.simpleviewinc.com',
// 		target: '_blank',
// 	},
// };
