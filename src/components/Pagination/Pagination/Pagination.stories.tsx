import React, { useEffect, useState } from 'react';
import { Meta, StoryFn } from '@storybook/react';
import Pagination, { type PaginationProps } from './Pagination';

export default {
	title: 'System Assets/Pagination/Pagination',
	component: Pagination,
} as Meta<typeof Pagination>;

const Template: StoryFn<typeof Pagination> = (
	args: PaginationProps,
) => {
	return <Pagination {...args} />;
};

export const Default = Template.bind({});
Default.args = {
	totalPages: 3,
};

const FunctionalTemplate: StoryFn<typeof Pagination> = (
	args: PaginationProps,
) => {
	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	const { handleClick, currentPage, ...restArgs } = {
		...args,
	};
	const [btnNum, setBtnNum] = useState<number>(1);

	useEffect(() => {
		setBtnNum(args.currentPage || 1);
	}, [args.currentPage]);

	return (
		<div>
			<Pagination
				handleClick={setBtnNum}
				currentPage={btnNum}
				{...restArgs}
			/>
			{btnNum !== undefined && <p>Selected page: {btnNum}</p>}
		</div>
	);
};

export const Functioning = FunctionalTemplate.bind({});
Functioning.args = {
	currentPage: 5,
	totalPages: 10,
	'aria-label': 'Pagination',
};
