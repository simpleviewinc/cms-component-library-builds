import { ImageType } from '../../../components';
import * as DataTypes from '../../data-types';

export type LEODetailBaseType = {
	title?: string;
	recid: number;
	media?: ImageType[];
	address?: string;
	description?: string;
	latitude?: number;
	longitude?: number;
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	custom?: { [key: string]: any };
};

export type LEODetailTripAdvisorType = {
	rating?: number;
	rankText?: string;
	reviewCount?: number;
	reviewLink?: string;
};

export type LEODetailPrimaryCategoryType = {
	catid: number;
	catname: string;
	subcatid: number;
	subcatname: string;
};

export type LEODetailSocialType = {
	fieldname: string;
	value: string;
	smfieldid: number;
	smserviceid: number;
};

export type LEODetailAmenityTreeType = {
	tabshortname: string;
	amenitytabname: string;
	altlabels: [
		{
			displayname: string;
			locale: string;
			value: string;
		},
	];
	amenitytabid: number;
	sortorder: number;
	groups: [
		{
			altlabels: [
				{
					displayname: string;
					locale: string;
					value: string;
				},
			];
			amenitytabid: number;
			sortorder: number;
			amenitygroupname: string;
			amenitygroupid: number;
			fields: [
				{
					sortorder: number;
					label: string;
					amenitygroupid: number;
					tabshortname: string;
					amenitytabid: number;
					fieldtype: string;
					numeric: boolean;
					shortname: string;
					array: boolean;
					fieldid: number;
					typeid: number;
					uniquename: string;
					doc: {
						tabshortname: string;
						amenitytabid: number;
						value: string;
						label: string;
						shortname: string;
						amenitygroupid: number;
						digits: number;
						fieldid: number;
						typeid: number;
						type: string;
						value_raw: boolean;
						value_string: string;
						uniquename: string;
					};
					localeLabel: string;
				},
			];
			hasDoc: boolean[];
		},
	];
};

export type LEODetailHoursType = {
	days: string;
	hours: string;
};

export type LEODetailSimilarType = {
	title: string;
	data: DataTypes.DataType[];
};
