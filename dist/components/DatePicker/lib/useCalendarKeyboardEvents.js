import React from 'react';
// Get the first cell in a week
function getFirstCellInRow(root, date) {
    var _a, _b;
    const currentEl = root.querySelector(`[data-date="${date}"]`);
    const dateEls = (_a = currentEl === null || currentEl === void 0 ? void 0 : currentEl.parentElement) === null || _a === void 0 ? void 0 : _a.querySelectorAll('[data-date]');
    const targetEl = dateEls === null || dateEls === void 0 ? void 0 : dateEls[0];
    const targetDate = (_b = targetEl === null || targetEl === void 0 ? void 0 : targetEl.dataset) === null || _b === void 0 ? void 0 : _b.date;
    return new Date(`${targetDate || date}T00:00:00`);
}
// Get the last cell in a week
function getLastCellInRow(root, date) {
    var _a, _b;
    const currentEl = root.querySelector(`[data-date="${date}"]`);
    const dateEls = (_a = currentEl === null || currentEl === void 0 ? void 0 : currentEl.parentElement) === null || _a === void 0 ? void 0 : _a.querySelectorAll('[data-date]');
    const targetEl = dateEls === null || dateEls === void 0 ? void 0 : dateEls[dateEls.length - 1];
    const targetDate = (_b = targetEl === null || targetEl === void 0 ? void 0 : targetEl.dataset) === null || _b === void 0 ? void 0 : _b.date;
    return new Date(`${targetDate || date}T00:00:00`);
}
// Focus the date element, keep trying if it doesn't exist
function focusDateElement(root, date) {
    const el = root.querySelector(`[data-date="${date}"]`);
    if (el) {
        el.focus();
        return;
    }
    requestAnimationFrame(() => {
        focusDateElement(root, date);
    });
}
export default function useKeyboardEvents({ calendarRef, calendarDate, setCalendarDate, startDate, endDate, }) {
    // Track the focused date
    const [focusedDate, setFocusedDate] = React.useState(new Date(calendarDate.getFullYear(), calendarDate.getMonth(), 1)
        .toISOString()
        .split('T')[0]);
    // Keyboard navigation
    React.useEffect(() => {
        if (!calendarRef.current)
            return () => { };
        const root = calendarRef.current;
        const handleKeyDown = (e) => {
            var _a, _b;
            const newFocusedDateObj = new Date(`${focusedDate}T00:00:00`);
            switch (e.key) {
                // Move back one day
                case 'ArrowLeft':
                    e.preventDefault();
                    newFocusedDateObj.setDate(newFocusedDateObj.getDate() - 1);
                    break;
                // Move forward one day
                case 'ArrowRight':
                    newFocusedDateObj.setDate(newFocusedDateObj.getDate() + 1);
                    break;
                // Move forward one week
                case 'ArrowUp':
                    e.preventDefault();
                    newFocusedDateObj.setDate(newFocusedDateObj.getDate() - 7);
                    break;
                // Move back one week
                case 'ArrowDown':
                    e.preventDefault();
                    newFocusedDateObj.setDate(newFocusedDateObj.getDate() + 7);
                    break;
                // Move back one month
                case 'PageUp':
                    e.preventDefault();
                    newFocusedDateObj.setMonth(newFocusedDateObj.getMonth() - 1);
                    // If the month doesn't change (jumps to 1st or 2nd of the same month),
                    // set the date to the last day of the previous month instead
                    if (new Date(`${focusedDate}T00:00:00`).getMonth() === newFocusedDateObj.getMonth()) {
                        newFocusedDateObj.setDate(0);
                    }
                    break;
                // Move forward one month
                case 'PageDown':
                    e.preventDefault();
                    newFocusedDateObj.setMonth(newFocusedDateObj.getMonth() + 1);
                    // If that skips a month (e.g. March 31st to May 1st),
                    // set the date to the last day of the next month instead (e.g. April 30th)
                    if (new Date(`${focusedDate}T00:00:00`).getMonth() +
                        1 <
                        newFocusedDateObj.getMonth()) {
                        newFocusedDateObj.setDate(newFocusedDateObj.getDate() - 1);
                    }
                    break;
                // Move to the first day of this week,
                // or the first day of the month if `ctrl` is held
                case 'Home':
                    e.preventDefault();
                    if (e.ctrlKey) {
                        newFocusedDateObj.setDate(1);
                        break;
                    }
                    newFocusedDateObj.setDate((_a = getFirstCellInRow(root, focusedDate)) === null || _a === void 0 ? void 0 : _a.getDate());
                    break;
                // Move to the last day of this week,
                // or the last day of the month if `ctrl` is held
                case 'End':
                    e.preventDefault();
                    if (e.ctrlKey) {
                        newFocusedDateObj.setMonth(newFocusedDateObj.getMonth() + 1, 0);
                        break;
                    }
                    newFocusedDateObj.setDate((_b = getLastCellInRow(root, focusedDate)) === null || _b === void 0 ? void 0 : _b.getDate());
                    break;
                default:
                    return;
            }
            const newFocusedDate = newFocusedDateObj
                .toISOString()
                .split('T')[0];
            if (newFocusedDate !== focusedDate) {
                // Update calendar date if month/year changes
                if (new Date(newFocusedDateObj.getFullYear(), newFocusedDateObj.getMonth(), 1) !== calendarDate) {
                    setCalendarDate(new Date(`${new Date(newFocusedDateObj.getFullYear(), newFocusedDateObj.getMonth(), 1)
                        .toISOString()
                        .split('T')[0]}T00:00:00`));
                }
                // Update focused date
                setFocusedDate(newFocusedDate);
                // Focus the new date
                requestAnimationFrame(() => {
                    focusDateElement(root, newFocusedDate);
                });
            }
        };
        root.addEventListener('keydown', handleKeyDown);
        return () => {
            root.removeEventListener('keydown', handleKeyDown);
        };
    }, [focusedDate, calendarRef, calendarDate, setCalendarDate]);
    const prevStartDate = React.useRef(startDate);
    const prevEndDate = React.useRef(endDate);
    React.useEffect(() => {
        let newFocusedDate = focusedDate;
        if (startDate && prevStartDate.current !== startDate) {
            [newFocusedDate] = startDate.split('T');
        }
        else if (endDate && prevEndDate.current !== endDate) {
            [newFocusedDate] = endDate.split('T');
        }
        if (newFocusedDate !== focusedDate) {
            setFocusedDate(newFocusedDate);
        }
        prevStartDate.current = startDate;
        prevEndDate.current = endDate;
    }, [startDate, endDate, focusedDate]);
    return {
        focusedDate,
        setFocusedDate,
    };
}
