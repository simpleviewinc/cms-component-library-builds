import { useEffect, useState } from 'react';
/**
 * Hook to detect if code is running on the client-side (after hydration).
 * Returns false during SSR and initial render, then true after mounting.
 * Useful for preventing hydration mismatches when rendering client-only content.
 *
 * @returns {boolean} true if running on client after hydration, false during SSR
 */
const useIsClient = () => {
    const [isClient, setIsClient] = useState(false);
    useEffect(() => {
        setIsClient(true);
    }, []);
    return isClient;
};
export default useIsClient;
