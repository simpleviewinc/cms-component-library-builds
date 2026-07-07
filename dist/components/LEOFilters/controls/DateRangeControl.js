import React from 'react';
import DatePicker from '../../DatePicker';
const DateRangeControl = ({ uiControl: _uiControl, title: _title, value, onChange, ...otherProps }) => {
    const props = { ...otherProps };
    const val = value;
    const handler = onChange;
    const [start, setStart] = React.useState(val === null || val === void 0 ? void 0 : val.startDate);
    const [end, setEnd] = React.useState(val === null || val === void 0 ? void 0 : val.endDate);
    const prevStart = React.useRef(start);
    const prevEnd = React.useRef(end);
    React.useEffect(() => {
        if (prevStart.current !== start || prevEnd.current !== end) {
            handler === null || handler === void 0 ? void 0 : handler({
                startDate: start,
                endDate: end,
            });
            prevStart.current = start;
            prevEnd.current = end;
        }
    }, [start, end, handler]);
    return (React.createElement(DatePicker, { ...props, startDate: start, endDate: end, setStartDate: setStart, setEndDate: setEnd }));
};
export default DateRangeControl;
