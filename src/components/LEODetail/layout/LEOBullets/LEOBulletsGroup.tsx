import React from 'react';
import LEOBulletsField from './LEOBulletsField';
import styles from './LEOBullets.module.css';
import { BulletsGroupType } from '../../../../types/shared';

interface LEOBulletsGroupProps extends BulletsGroupType {
	dataIndex?: number;
}

const LEOBulletsGroup: React.FC<LEOBulletsGroupProps> = ({
	title,
	fields,
	dataIndex,
}) => (
	<>
		<tr
			className={styles['group-name']}
			data-index={dataIndex}
		>
			<th>{title}</th>
		</tr>
		{fields.map(({ id: fieldId, type, label, value }, i) => (
			<LEOBulletsField
				key={fieldId}
				type={type}
				label={label}
				value={value}
				dataIndex={i}
			/>
		))}
	</>
);

export default LEOBulletsGroup;
