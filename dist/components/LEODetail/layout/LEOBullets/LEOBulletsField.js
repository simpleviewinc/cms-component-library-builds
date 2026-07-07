import React from 'react';
import styles from './LEOBullets.module.css';
function bulletDetailValue(value) {
    if (typeof value === 'string') {
        return value;
    }
    return value.map(({ value: listValue }) => listValue).join(', ');
}
const LEOBulletsField = ({ type, label, value, dataIndex, }) => {
    return (React.createElement("tr", { className: styles.amenity, "data-index": dataIndex },
        React.createElement("td", null,
            type === 'Yes/No' && value === 'Yes' && (React.createElement("span", { className: `${styles.description} ${styles.boolean}` }, label)),
            type === 'Text Area' && (React.createElement(React.Fragment, null,
                React.createElement("span", { className: styles.description },
                    label,
                    ":",
                    ' '),
                React.createElement("span", { className: `${styles.value} ${styles['text-area']}`, 
                    // eslint-disable-next-line react/no-danger
                    dangerouslySetInnerHTML: {
                        __html: bulletDetailValue(value),
                    } }))),
            type === 'Email' && (React.createElement(React.Fragment, null,
                React.createElement("span", { className: styles.description },
                    label,
                    ":",
                    ' '),
                React.createElement("span", { className: styles.value },
                    React.createElement("a", { href: `mailto:${value}`, target: '_blank', rel: 'noopener noreferrer' }, bulletDetailValue(value))))),
            (type === 'URL' || type === 'File Upload') && (React.createElement(React.Fragment, null,
                React.createElement("span", { className: styles.description },
                    label,
                    ":",
                    ' '),
                React.createElement("span", { className: styles.value },
                    React.createElement("a", { href: bulletDetailValue(value), target: '_blank', rel: 'noopener noreferrer' }, "Link")))),
            type === 'Multi-Select' &&
                Array.isArray(value) &&
                value.length > 0 && (React.createElement("table", null,
                React.createElement("tbody", null,
                    React.createElement("tr", { className: styles['group-name'] },
                        React.createElement("th", { className: styles.description }, label))),
                React.createElement("tbody", { className: 'value-array' }, value.map(({ id: listId, value: listValue, }) => (React.createElement("tr", { key: listId },
                    React.createElement("td", null, listValue))))))),
            type === 'Currency' && (React.createElement(React.Fragment, null,
                React.createElement("span", { className: styles.description },
                    label,
                    ":",
                    ' '),
                React.createElement("span", { className: 'value' }, bulletDetailValue(value)))),
            ![
                'Yes/No',
                'Text Area',
                'Email',
                'URL',
                'File Upload',
                'Multi-Select',
                'Currency',
            ].includes(type) && (React.createElement(React.Fragment, null,
                React.createElement("span", { className: styles.description },
                    label,
                    ":",
                    ' '),
                React.createElement("span", { className: styles.value }, bulletDetailValue(value)))))));
};
export default LEOBulletsField;
