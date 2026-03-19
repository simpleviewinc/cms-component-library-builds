import React from 'react';
import { SearchFilterBarFilterButton } from './SearchFilterBarTypes';
import { Text } from '../Text';

interface SearchFilterBarInfoProps {
	selectedFilter?: SearchFilterBarFilterButton;
	isDefaultFilter?: boolean;
	mobileVariant?: boolean;
}

const SearchFilterBarInfo = ({
	selectedFilter,
	isDefaultFilter,
	mobileVariant,
}: SearchFilterBarInfoProps) => {
	if (mobileVariant && !selectedFilter) {
		return null;
	}

	return (
		<Text
			as='span'
			variant='bodyMd'
			weight='regular'
		>
			{selectedFilter?.count !== undefined ? (
				<>
					<Text
						as='span'
						variant='bodyMd'
						weight='bold'
					>
						{selectedFilter.count}
					</Text>{' '}
					results
					{!isDefaultFilter && (
						<> in {selectedFilter.label}</>
					)}
					{'. '}
				</>
			) : (
				selectedFilter && (
					<>
						Filtered by {selectedFilter?.label}
						{'. '}
					</>
				)
			)}
			{!mobileVariant && 'Filter by using the buttons below.'}
		</Text>
	);
};

export default SearchFilterBarInfo;
