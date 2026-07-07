import React from 'react';
import { format as formatDate } from 'date-fns';
import { faArrowRight, faCalendar, faClose, } from '@fortawesome/pro-regular-svg-icons';
import { faCheck, faTrashCan } from '@fortawesome/pro-solid-svg-icons';
import DatePicker from '../../DatePicker';
import Button from '../../Button';
import Icon from '../../Icon';
import ButtonGroup from '../../ButtonGroup';
import GuestCounter from '../../GuestCounter';
import usePopover from '../../../hooks/usePopover';
import styles from './GuestDropdownControl.module.css';
const GuestDropdownControl = ({ uiControl: _uiControl, title: _title, value, onChange, ...otherProps }) => {
    const props = { ...otherProps };
    const val = value;
    const handler = onChange;
    const [start, setStart] = React.useState(val === null || val === void 0 ? void 0 : val.startDate);
    const [end, setEnd] = React.useState(val === null || val === void 0 ? void 0 : val.endDate);
    const [count, setCount] = React.useState((val === null || val === void 0 ? void 0 : val.guestCount) || 0);
    const [popover, trigger, PopoverStyles, id] = usePopover({
        placement: [
            {
                anchor: 'viewport',
                block: 'relative',
                inline: 'center',
                gap: 12,
            },
            {
                anchor: 'relative',
                position: 'bottom',
                alignment: 'start',
                gap: 5,
                breakpoint: 62.5,
            },
        ],
        dismiss: 'auto',
    });
    const handleClear = () => {
        const now = `${new Date().toISOString().split('T')[0]}T00:00:00`;
        setStart(now);
        setEnd(now);
    };
    const prevStart = React.useRef(start);
    const prevEnd = React.useRef(end);
    const prevCount = React.useRef(count);
    React.useEffect(() => {
        if (prevStart.current !== start ||
            prevEnd.current !== end ||
            prevCount.current !== count) {
            handler === null || handler === void 0 ? void 0 : handler({
                startDate: start,
                endDate: end,
                guestCount: count,
            });
            prevStart.current = start;
            prevEnd.current = end;
            prevCount.current = count;
        }
    }, [start, end, count, handler]);
    return (React.createElement("div", { className: styles['guest-dropdown'] },
        React.createElement("span", { className: styles.bd },
            React.createElement(Button, { label: `Date range: ${start} through ${end}`, variant: 'secondaryGray', className: styles['trigger-button-date'], ...trigger },
                React.createElement("span", { className: `${styles['start-date']} ${styles['date-range']}` },
                    React.createElement(Icon, { def: faCalendar, iconSize: 'sm', widthType: 'fixed' }),
                    !!start &&
                        formatDate(new Date(`${start.split('T')[0]}T00:00:00`), 'MMM d')),
                React.createElement(Icon, { def: faArrowRight, className: styles['date-arrow'], iconSize: 'sm', widthType: 'fixed' }),
                React.createElement("span", { className: `${styles['end-date']} ${styles['date-range']}` },
                    React.createElement(Icon, { def: faCalendar, iconSize: 'sm', widthType: 'fixed' }),
                    !!end &&
                        formatDate(new Date(`${end.split('T')[0]}T00:00:00`), 'MMM d'))),
            React.createElement(PopoverStyles, null),
            React.createElement("div", { className: styles['date-popover'], ...popover, "aria-label": 'Guest counter' },
                React.createElement("div", { className: styles['popover-header'] },
                    React.createElement(Button, { className: styles['close-button'], size: 'medium', variant: 'secondaryGray', "aria-label": 'Close', popoverTarget: id },
                        React.createElement(Icon, { def: faClose, iconSize: 'md', widthType: 'fixed' }))),
                React.createElement("div", { className: styles['date-picker-wrapper'] },
                    React.createElement(DatePicker, { size: 'sm', startDate: start, endDate: end, setStartDate: setStart, setEndDate: setEnd, hideDateInputBoxes: true, ...props === null || props === void 0 ? void 0 : props.datePicker }),
                    React.createElement(ButtonGroup, null,
                        React.createElement(Button, { startIcon: { def: faTrashCan }, onClick: handleClear }, "Clear All"),
                        React.createElement(Button, { startIcon: { def: faCheck }, popoverTarget: id, "data-popover-last-button": true }, "Apply"))))),
        React.createElement(GuestCounter, { className: styles['guest-counter'], value: count, onValueChange: setCount, popoverPositionArgs: {
                placement: [
                    {
                        anchor: 'viewport',
                        block: 'relative',
                        inline: 'center',
                        gap: 12,
                    },
                    {
                        anchor: 'relative',
                        position: 'bottom',
                        alignment: 'end',
                        gap: 5,
                        breakpoint: 62.5,
                    },
                ],
                dismiss: 'auto',
            }, ...props === null || props === void 0 ? void 0 : props.guestCounter })));
};
export default GuestDropdownControl;
