import React from 'react';
import LEOBulletsField from './LEOBulletsField';
import styles from './LEOBullets.module.css';
const LEOBulletsGroup = ({ title, fields, dataIndex, }) => (React.createElement(React.Fragment, null,
    React.createElement("tr", { className: styles['group-name'], "data-index": dataIndex },
        React.createElement("th", null, title)),
    fields.map(({ id: fieldId, type, label, value }, i) => (React.createElement(LEOBulletsField, { key: fieldId, type: type, label: label, value: value, dataIndex: i })))));
export default LEOBulletsGroup;
