export function createBulletsFromMeetingFacilities(meetingFacilities) {
    const general = {
        exhibitspace: 'Exhibit Space',
        description: 'Description',
        ceiling: 'Ceiling Height',
        exhibits: 'Exhibits',
        imageurl: 'Image URL',
        largestroom: 'Largest Room',
        totalsqft: 'Total Sq. Ft.',
        reception: 'Reception',
        imagefile: 'Image File',
        spacenotes: 'Space Notes',
        theatre: 'Theatre',
        bigfile: 'Floor Plan Image',
        banquet: 'Banquet',
        numrooms: 'Number of Rooms',
        booths: 'Booths',
        bigurl: 'Floor Plan URL',
        suites: 'Suites',
        classroom: 'Classroom',
        sleepingrooms: 'Sleeping Rooms',
    };
    const generalFields = [];
    // eslint-disable-next-line no-restricted-syntax
    for (const [key, label] of Object.entries(general)) {
        const value = meetingFacilities[key];
        if (typeof value === 'string' || typeof value === 'number') {
            generalFields.push({
                id: key,
                type: 'Text Area',
                label,
                value: String(value),
            });
        }
    }
    return [
        {
            id: 0,
            groups: [
                {
                    id: 0,
                    title: 'General',
                    fields: generalFields,
                },
                ...(meetingFacilities.additional
                    ? [
                        {
                            id: 1,
                            title: 'Additional',
                            fields: meetingFacilities.additional.map(({ fieldid, type = 'Text Area', label, value_string: valueString = '', }) => ({
                                id: fieldid,
                                type,
                                label,
                                value: valueString,
                            })),
                        },
                    ]
                    : []),
            ],
        },
    ];
}
