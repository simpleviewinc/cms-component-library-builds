export function getClasses({ classes, cssModules, }) {
    let cssModuleClasses = [];
    if (cssModules.length) {
        cssModuleClasses = cssModules
            .map((cssModule) => {
            return classes
                .map((className) => cssModule[className])
                .filter((c) => c !== undefined);
        })
            .flat();
    }
    return [...classes, ...cssModuleClasses].join(' ');
}
export default {};
