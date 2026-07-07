export function createBulletsFromAmenityTree(amenityTree) {
    return amenityTree.map(({ amenitytabid, groups }) => ({
        id: amenitytabid,
        groups: groups.map(({ amenitygroupid, amenitygroupname, fields }) => ({
            id: amenitygroupid,
            title: amenitygroupname,
            fields: fields.map(({ fieldid, fieldtype, label, doc: { value_string: valueString, valuearray: valueArray, }, }) => ({
                id: fieldid,
                type: fieldtype,
                label,
                value: fieldtype === 'Multi-Select'
                    ? valueArray
                    : valueString,
            })),
        })),
    }));
}
