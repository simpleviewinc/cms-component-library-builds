import { useState } from 'react';
export default function useDropdownToggle(closeOtherOpenDropdownsWhenTopLevelDropdownIsOpened = true) {
    const [openDropdowns, setOpenDropdowns] = useState(null);
    function handleToggleDropdown(ids, depth) {
        setOpenDropdowns((cur) => {
            if (cur === null)
                return ids;
            const toggledDropdownIsCurrentlyOpen = cur.some((curID) => ids.some((id) => curID === id));
            if (depth === 1 &&
                closeOtherOpenDropdownsWhenTopLevelDropdownIsOpened) {
                if (toggledDropdownIsCurrentlyOpen)
                    return null;
                return ids;
            }
            if (toggledDropdownIsCurrentlyOpen)
                return cur === null || cur === void 0 ? void 0 : cur.filter((curID) => !ids.some((id) => id === curID));
            return [...cur, ...ids];
        });
    }
    return { openDropdowns, handleToggleDropdown, setOpenDropdowns };
}
