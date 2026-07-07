/**
 * Hook to detect if code is running on the client-side (after hydration).
 * Returns false during SSR and initial render, then true after mounting.
 * Useful for preventing hydration mismatches when rendering client-only content.
 *
 * @returns {boolean} true if running on client after hydration, false during SSR
 */
declare const useIsClient: () => boolean;
export default useIsClient;
