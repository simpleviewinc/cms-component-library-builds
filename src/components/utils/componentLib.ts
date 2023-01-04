export function getClasses({
	classes,
	cssModules,
}: {
	classes: string[];
	cssModules: Record<string, unknown>[];
}) {
	let cssModuleClasses: string[] = [];
	if (cssModules.length) {
		cssModuleClasses = cssModules
			.map((cssModule) => {
				return classes
					.map((className) => cssModule[className])
					.filter((c) => c !== undefined);
			})
			.flat() as string[];
	}
	return [...classes, ...cssModuleClasses].join(' ');
}

export default {};
