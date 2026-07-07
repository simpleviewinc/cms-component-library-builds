import { NavItemResultType, NavTreeType } from '../../types/navigation/NavigationType';
export type BuildNavTreeArgs = {
    /**
     * The raw nav data fetched from the API. Typically `docs` is nested inside a `data` object.
     */
    docs: NavItemResultType[];
    /**
     * Additional arguments for formatting the raw nav data.
     * - `section`: The CMS nav section the nav data is fetched from, e.g. `'main'`
     * - `start`: The URL path for the top-level ancestor of the nav data, e.g. `'/restaurants/'`
     */
    args: {
        section: string;
        start: string;
    };
    /**
     * A callback function to be executed after the nav tree has been constructed. The fully formatted nav tree created in `useBuildNavTree` is passed in as an argument.
     */
    callback?: (arg: NavTreeType) => void;
};
declare function buildNavTree({ docs, args, callback, }: BuildNavTreeArgs): NavTreeType;
/**
 * The `useBuildNavTree` hook returns a function which creates a fully formatted nav tree object for use in building site navigations
 */
export default function useBuildNavTree(): typeof buildNavTree;
export {};
