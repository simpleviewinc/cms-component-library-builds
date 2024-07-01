import { OfferType } from "../../../types/LEO/OfferType";

const eventData: OfferType[] = [
  {
    updated: '2024-05-12 07:00:00',
    recid: '400',
    title: 'Simpleview Offer 1',
    title_sort: 'simpleview offer 1',
    description: 'A test event for the CMS component Library',
    listing_id: [500],
    offerlink: 'http://simpleviewinc.com',
    primary_site: 'primary',
    sites: ['cms', 'primary'],
    categories: [
      {
        categoryname: 'Simpleview Test Data',
        categoryid: 100,
      },
      {
        categoryname: 'Simpleview Offer Test Data',
        categoryid: 301,
      }
    ],
    acctid: 15,
    custom: {},
    media: [
      {
        medianame: '',
        mediatype: '',
        mediaurl: '',
        sortorder: 1,
      }
    ],
    // udfs_object: {},
    source: 'crm',
    personas_ids: [''],
    filter_tags: [''],
    redeemstart: '2024-08-10 07:00:00',
    redeemend: '2024-08-12 07:00:00',
    poststart: '2024-08-10 07:00:00',
    postend: '2024-08-12 07:00:00',
  },
];

export default eventData;
