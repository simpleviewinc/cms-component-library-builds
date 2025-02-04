import React, { useEffect, useState } from 'react';
import { Meta, StoryFn } from '@storybook/react';
import PaginatedSlides, {
	type PaginatedSlidesProps,
} from './PaginatedSlides';
import listingData, {
	listingsCategoryMapping,
} from '../../utils/test-data/LEO/ListingTestData';
import { GenerateSourcesProps } from '../../hooks';
import LEOSlide from '../LEOSlide';

export default {
	title: 'System Assets/Pagination/Paginated Slides',
	component: PaginatedSlides,
} as Meta<typeof PaginatedSlides>;

export const Default: StoryFn<typeof PaginatedSlides> = (
	args: PaginatedSlidesProps,
) => {
	const { onPageChange, currentPage, ...restArgs } = {
		...args,
	};

	const [page, setPage] = useState(currentPage || 1);

	function handlePageChange(targetPage: number) {
		setPage(targetPage);
		onPageChange?.(targetPage);
	}

	useEffect(() => {
		setPage(currentPage || 1);
	}, [currentPage]);

	return (
		<PaginatedSlides
			currentPage={page}
			onPageChange={handlePageChange}
			{...restArgs}
		>
			{[...Array(5)].map((_, i) => (
				<div
					// eslint-disable-next-line react/no-array-index-key
					key={i + (page - 1) * 5}
					className='test-class-name'
					style={{
						height: '200px',
						width: '100%',
						backgroundColor: 'var(--brand-800)',
						color: 'white',
						display: 'flex',
						justifyContent: 'center',
						alignItems: 'center',
						border: '1px solid black',
						borderRadius: 'var(--radius-md)',
					}}
				>
					Slide {i + 1 + (page - 1) * 5}
				</div>
			))}
		</PaginatedSlides>
	);
};

Default.args = {
	totalPages: 25,
	alwaysShowPagination: false,
};

Default.argTypes = {
	children: {
		control: {
			type: false,
		},
	},
	currentPage: {
		control: {
			type: false,
		},
	},
	onPageChange: {
		control: {
			type: false,
		},
	},
	'aria-label': {
		table: {
			defaultValue: { summary: 'Paginated List' },
		},
	},
};

const assetFormat: Omit<GenerateSourcesProps, 'asset'> = {
	defaultSize: {
		width: 768,
		aspect: 332 / 230,
	},
	sizes: [
		{
			minScreenWidth: '1024px',
			width: 2160,
			aspect: 332 / 230,
		},
		{
			minScreenWidth: '768px',
			width: 1024,
			aspect: 332 / 230,
		},
	],
	defaultFormat: 'jpg',
	formats: ['avif', 'webp', 'jpg'],
	gravity: { x: 1100, y: 600 },
};

export const LEO: StoryFn<typeof PaginatedSlides> = (
	args: PaginatedSlidesProps,
) => {
	const { onPageChange, currentPage, ...restArgs } = {
		...args,
	};

	const [page, setPage] = useState(currentPage || 1);

	const slidesPerPage = 2;
	const totalPages = Math.ceil(listingData.length / slidesPerPage);

	function handlePageChange(targetPage: number) {
		setPage(targetPage);
		onPageChange?.(targetPage);
	}

	useEffect(() => {
		setPage(currentPage || 1);
	}, [currentPage]);

	return (
		<PaginatedSlides
			currentPage={page}
			onPageChange={handlePageChange}
			totalPages={totalPages}
			{...restArgs}
		>
			{listingData
				.slice((page - 1) * slidesPerPage, page * slidesPerPage)
				.map((listing) => (
					<LEOSlide
						key={listing.recid}
						assetFormat={assetFormat}
						hasTripBuilder
						listingsCategoryMap={listingsCategoryMapping}
						data={listing}
					/>
				))}
		</PaginatedSlides>
	);
};

LEO.parameters = {
	docs: {
		source: {
			type: 'code',
		},
	},
};

LEO.args = {
	alwaysShowPagination: false,
};

LEO.argTypes = {
	children: {
		control: {
			type: false,
		},
	},
	currentPage: {
		control: {
			type: false,
		},
	},
	totalPages: {
		control: {
			type: false,
		},
	},
	onPageChange: {
		control: {
			type: false,
		},
	},
	'aria-label': {
		table: {
			defaultValue: { summary: 'Paginated List' },
		},
	},
};
