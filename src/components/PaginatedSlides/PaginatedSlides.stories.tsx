import React, { useEffect, useState } from 'react';
import { Meta, StoryFn } from '@storybook/react';
import PaginatedSlides, {
	type PaginatedSlidesProps,
} from './PaginatedSlides';

export default {
	title: 'System Assets/Pagination/Paginated Slides',
	component: PaginatedSlides,
} as Meta<typeof PaginatedSlides>;

export const Default: StoryFn<typeof PaginatedSlides> = (
	args: PaginatedSlidesProps,
) => {
	const {
		onPageChange,
		currentPage,
		// eslint-disable-next-line @typescript-eslint/no-unused-vars
		children,
		...restArgs
	} = {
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
