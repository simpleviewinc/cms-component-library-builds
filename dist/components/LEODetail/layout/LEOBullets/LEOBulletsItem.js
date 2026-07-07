import React from 'react';
import LEOBulletsGroup from './LEOBulletsGroup';
const LEOBulletsItem = ({ groups }) => (React.createElement("tbody", null, groups.map(({ id: groupId, title, fields }, index) => (React.createElement(LEOBulletsGroup, { key: groupId, title: title, fields: fields, dataIndex: index })))));
export default LEOBulletsItem;
