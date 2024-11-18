import React, { useEffect, useState } from 'react';
import DropdownInput from '../../DropdownInput';
import type { LEOFilter, LEOFilterLocation } from '../types';
import SearchInput from '../../SearchInput';
import styles from './LocationControl.module.css';

const LocationControl = ({
	uiControl: _uiControl,
	title: _title,
	value,
	onChange,
	...otherProps
}: LEOFilter) => {
	const props = { ...otherProps } as Omit<
		LEOFilterLocation,
		'uiControl' | 'title' | 'value' | 'onChange'
	>;
	const val = value as LEOFilterLocation['value'];
	const handler = onChange as LEOFilterLocation['onChange'];

	const [distance, setDistance] = useState(val?.distance || '');
	const [address, setAddress] = useState(val?.address || '');

	useEffect(() => {
		handler?.({
			distance,
			address,
		});
	}, [handler, distance, address]);

	useEffect(() => {
		setDistance(val?.distance || '');
		setAddress(val?.address || '');
	}, [val]);

	return (
		<div className={styles['location-control']}>
			<DropdownInput
				defaultValue={val?.distance}
				onChange={(e) => setDistance(e.target.value)}
				{...props.distance}
			/>
			<SearchInput
				defaultValue={val?.address}
				onChange={(e) => setAddress(e.target.value)}
				{...props.address}
			/>
		</div>
	);
};

export default LocationControl;
