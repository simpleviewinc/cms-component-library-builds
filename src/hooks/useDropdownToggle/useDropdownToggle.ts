/*
	This hook is demoed in Nav Item (System Assets / Nav Item)
*/

import { useState } from 'react';

export default function useDropdownToggle() {
	const [openDropdowns, setOpenDropdowns] = useState<string[] | null>(
		null,
	);

	function handleToggleDropdown(ids: string[], depth: number) {
		setOpenDropdowns((cur) => {
			if (cur === null) return ids;

			const toggledDropdownIsCurrentlyOpen = cur.some((curID) =>
				ids.some((id) => curID === id),
			);

			if (depth === 1) {
				if (toggledDropdownIsCurrentlyOpen) return null;
				return ids;
			}

			if (toggledDropdownIsCurrentlyOpen)
				return cur?.filter(
					(curID) => !ids.some((id) => id === curID),
				);

			return [...cur, ...ids];
		});
	}

	return { openDropdowns, handleToggleDropdown, setOpenDropdowns };
}
