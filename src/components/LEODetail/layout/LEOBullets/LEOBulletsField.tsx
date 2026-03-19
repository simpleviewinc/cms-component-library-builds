import React from 'react';
import styles from './LEOBullets.module.css';
import {
	BulletsFieldType,
	BulletsFieldValueType,
} from '../../../../types/shared';

interface LEOBulletsFieldProps extends BulletsFieldType {
	dataIndex?: number;
}

function bulletDetailValue(value: BulletsFieldValueType): string {
	if (typeof value === 'string') {
		return value;
	}
	return value.map(({ value: listValue }) => listValue).join(', ');
}

const LEOBulletsField: React.FC<LEOBulletsFieldProps> = ({
	type,
	label,
	value,
	dataIndex,
}) => {
	return (
		<tr
			className={styles.amenity}
			data-index={dataIndex}
		>
			<td>
				{type === 'Yes/No' && value === 'Yes' && (
					<span
						className={`${styles.description} ${styles.boolean}`}
					>
						{label}
					</span>
				)}
				{type === 'Text Area' && (
					<>
						<span className={styles.description}>
							{label}:{' '}
						</span>
						<span
							className={`${styles.value} ${styles['text-area']}`}
							// eslint-disable-next-line react/no-danger
							dangerouslySetInnerHTML={{
								__html: bulletDetailValue(value),
							}}
						/>
					</>
				)}
				{type === 'Email' && (
					<>
						<span className={styles.description}>
							{label}:{' '}
						</span>
						<span className={styles.value}>
							<a
								href={`mailto:${value}`}
								target='_blank'
								rel='noopener noreferrer'
							>
								{bulletDetailValue(value)}
							</a>
						</span>
					</>
				)}
				{(type === 'URL' || type === 'File Upload') && (
					<>
						<span className={styles.description}>
							{label}:{' '}
						</span>
						<span className={styles.value}>
							<a
								href={bulletDetailValue(value)}
								target='_blank'
								rel='noopener noreferrer'
							>
								Link
							</a>
						</span>
					</>
				)}
				{type === 'Multi-Select' &&
					Array.isArray(value) &&
					value.length > 0 && (
						<table>
							<tbody>
								<tr className={styles['group-name']}>
									<th className={styles.description}>
										{label}
									</th>
								</tr>
							</tbody>
							<tbody className='value-array'>
								{value.map(
									({
										id: listId,
										value: listValue,
									}) => (
										<tr key={listId}>
											<td>{listValue}</td>
										</tr>
									),
								)}
							</tbody>
						</table>
					)}
				{type === 'Currency' && (
					<>
						<span className={styles.description}>
							{label}:{' '}
						</span>
						<span className='value'>
							{bulletDetailValue(value)}
						</span>
					</>
				)}
				{![
					'Yes/No',
					'Text Area',
					'Email',
					'URL',
					'File Upload',
					'Multi-Select',
					'Currency',
				].includes(type) && (
					<>
						<span className={styles.description}>
							{label}:{' '}
						</span>
						<span className={styles.value}>
							{bulletDetailValue(value)}
						</span>
					</>
				)}
			</td>
		</tr>
	);
};

export default LEOBulletsField;
