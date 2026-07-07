export default function useDropdownToggle(closeOtherOpenDropdownsWhenTopLevelDropdownIsOpened?: boolean): {
    openDropdowns: string[] | null;
    handleToggleDropdown: (ids: string[], depth: number) => void;
    setOpenDropdowns: import("react").Dispatch<import("react").SetStateAction<string[] | null>>;
};
