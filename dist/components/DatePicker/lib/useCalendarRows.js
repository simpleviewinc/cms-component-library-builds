import React from 'react';
// Splits days into rows and adds active, selected, and range position attributes
export default function useCalendarRows({ days, startDate, endDate, startDateTime, endDateTime, }) {
    const [rows, setRows] = React.useState([]);
    React.useEffect(() => {
        var _a, _b, _c, _d, _e, _f;
        const newRows = [];
        for (let rowIdx = 0; rowIdx < days.length; rowIdx += 7) {
            const row = [];
            for (let colIdx = 0; colIdx < 7; colIdx++) {
                const day = days[rowIdx + colIdx];
                day.isActive = false;
                day.isSelected = false;
                day.rangePosition = 'middle';
                // Check if the day is the start or end date (active)
                if (startDate || endDate) {
                    day.isActive =
                        ((_a = startDate === null || startDate === void 0 ? void 0 : startDate.split('T')) === null || _a === void 0 ? void 0 : _a[0]) === day.date ||
                            ((_b = endDate === null || endDate === void 0 ? void 0 : endDate.split('T')) === null || _b === void 0 ? void 0 : _b[0]) === day.date;
                }
                // Check if the day is within the start and end date (selected)
                if (startDate && endDate) {
                    day.isSelected =
                        new Date(`${day.date}T${startDateTime()}`) >=
                            new Date(startDate) &&
                            new Date(`${day.date}T${endDateTime()}`) <=
                                new Date(endDate);
                }
                // Check if the day is at the start or end of the row
                if (colIdx === 0) {
                    day.rangePosition = 'leading-edge';
                }
                else if (colIdx === 6) {
                    day.rangePosition = 'trailing-edge';
                }
                // Disable the highlight if start and end date are on the same day
                // or if they both land on the start/end of a row
                if (((_c = startDate === null || startDate === void 0 ? void 0 : startDate.split('T')) === null || _c === void 0 ? void 0 : _c[0]) === day.date) {
                    if (colIdx === 6 ||
                        ((_d = endDate === null || endDate === void 0 ? void 0 : endDate.split('T')) === null || _d === void 0 ? void 0 : _d[0]) === day.date) {
                        day.rangePosition = 'disabled';
                    }
                    else {
                        day.rangePosition = 'leading-edge';
                    }
                }
                if (((_e = endDate === null || endDate === void 0 ? void 0 : endDate.split('T')) === null || _e === void 0 ? void 0 : _e[0]) === day.date) {
                    if (colIdx === 0 ||
                        ((_f = startDate === null || startDate === void 0 ? void 0 : startDate.split('T')) === null || _f === void 0 ? void 0 : _f[0]) === day.date) {
                        day.rangePosition = 'disabled';
                    }
                    else {
                        day.rangePosition = 'trailing-edge';
                    }
                }
                row.push(day);
            }
            newRows.push(row);
        }
        setRows(newRows);
    }, [days, startDate, endDate, startDateTime, endDateTime]);
    return rows;
}
