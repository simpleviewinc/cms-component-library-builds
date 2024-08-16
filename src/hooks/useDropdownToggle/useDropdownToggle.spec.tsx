import { renderHook, act } from '@testing-library/react';
import useDropdownToggle from './useDropdownToggle';

const ids = [
	'abc',
	'def',
	'ghi',
	'jkl',
	'mno',
	'pqr',
	'stu',
	'vwx',
	'yz',
];

describe('useDropdownToggle', () => {
	it('should open the selected dropdown', () => {
		const { result } = renderHook(() => useDropdownToggle());

		act(() => {
			result.current.handleToggleDropdown([ids[0]], 1);
		});

		expect(
			JSON.stringify(result.current.openDropdowns) ===
				JSON.stringify([ids[0]]),
		).toBeTruthy();
	});

	it('should close the selected dropdown', () => {
		const { result } = renderHook(() => useDropdownToggle());

		act(() => {
			result.current.handleToggleDropdown([ids[0]], 1);
			result.current.handleToggleDropdown([ids[0]], 1);
		});

		expect(result.current.openDropdowns).toBeNull();
	});

	it('should close any open dropdowns and open the selected dropdown if it is a level-1 dropdown', () => {
		const { result } = renderHook(() => useDropdownToggle());

		act(() => {
			result.current.handleToggleDropdown([ids[0]], 1);
			result.current.handleToggleDropdown([ids[1]], 2);
			result.current.handleToggleDropdown([ids[2]], 3);
			result.current.handleToggleDropdown([ids[3]], 1);
		});

		expect(
			JSON.stringify(result.current.openDropdowns) ===
				JSON.stringify([ids[3]]),
		).toBeTruthy();
	});

	it('should close all descendant dropdowns when a level-1 dropdown is closed', () => {
		const { result } = renderHook(() => useDropdownToggle());

		act(() => {
			result.current.handleToggleDropdown([ids[0]], 1);
			result.current.handleToggleDropdown([ids[1]], 2);
			result.current.handleToggleDropdown([ids[2]], 3);
			result.current.handleToggleDropdown([ids[0]], 1);
		});

		expect(result.current.openDropdowns).toBeNull();
	});
});
