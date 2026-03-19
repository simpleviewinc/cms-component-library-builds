import React from 'react';
import LEOBulletsGroup from './LEOBulletsGroup';
import { BulletsItemType } from '../../../../types/shared';

const LEOBulletsItem: React.FC<BulletsItemType> = ({ groups }) => (
	<tbody>
		{groups.map(({ id: groupId, title, fields }, index) => (
			<LEOBulletsGroup
				key={groupId}
				title={title}
				fields={fields}
				dataIndex={index}
			/>
		))}
	</tbody>
);

export default LEOBulletsItem;
