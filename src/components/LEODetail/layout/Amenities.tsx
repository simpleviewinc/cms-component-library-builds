import React, { forwardRef } from 'react';
import ErrorBoundary from '../../ErrorBoundary';
import { SVComponent } from '../../../types/shared';
import { getClasses } from '../../../lib/componentLib';
import type { LEODetailAmenityTreeType } from '../../../types/LEO/detail/LEODetailSharedTypes';
import styles from '../LEODetail.module.css';

export type AmenitiesProps = {
	amenities: LEODetailAmenityTreeType[];
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLTableElement>;

const Amenities = forwardRef<HTMLTableElement, AmenitiesProps>(
	function Amenities(
		{ amenities, className = '', ...otherProps },
		ref,
	) {
		const classes = getClasses({
			classes: [
				'amenities-table',
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});

		return (
			<ErrorBoundary name='Amenities'>
				<table
					ref={ref}
					className={classes}
					{...otherProps}
				>
					{amenities.map((amenity) => (
						<tbody key={amenity.amenitytabid}>
							{amenity.groups.map((group, index) => (
								<React.Fragment
									key={group.amenitygroupid}
								>
									<tr
										className={styles['group-name']}
										data-index={index}
									>
										<th>
											{group.amenitygroupname}
										</th>
									</tr>
									{group.fields.map((field, i) => (
										<tr
											className={styles.amenity}
											key={field.fieldid}
											data-index={i}
										>
											<td>
												{field.fieldtype ===
													'Yes/No' && (
													<span
														className={`${styles.description} ${styles.boolean}`}
													>
														{field.label}
													</span>
												)}
												{field.fieldtype ===
													'Text Area' && (
													<>
														<span
															className={
																styles.description
															}
														>
															{`${field.label}: `}
														</span>
														<span
															className={`${styles.value} ${styles['text-area']}`}
															// eslint-disable-next-line react/no-danger
															dangerouslySetInnerHTML={{
																__html: field
																	.doc
																	.value,
															}}
														/>
													</>
												)}
												{field.fieldtype ===
													'Email' && (
													<>
														<span
															className={
																styles.description
															}
														>
															{`${field.label}: `}
														</span>
														<span
															className={
																styles.value
															}
														>
															<a
																href={`mailto:${field.doc.value}`}
																target='_blank'
																rel='noopener noreferrer'
															>
																{
																	field
																		.doc
																		.value
																}
															</a>
														</span>
													</>
												)}
												{(field.fieldtype ===
													'URL' ||
													field.fieldtype ===
														'File Upload') && (
													<>
														<span
															className={
																styles.description
															}
														>
															{`${field.label}: `}
														</span>
														<span
															className={
																styles.value
															}
														>
															<a
																href={
																	field
																		.doc
																		.value
																}
																target='_blank'
																rel='noopener noreferrer'
															>
																Link
															</a>
														</span>
													</>
												)}
												{field.fieldtype ===
													'Multi-Select' &&
													field.doc
														.valuearray && (
														<table>
															<tbody>
																<tr
																	className={
																		styles[
																			'group-name'
																		]
																	}
																>
																	<th
																		className={
																			styles.description
																		}
																	>
																		{
																			field.label
																		}
																	</th>
																</tr>
															</tbody>
															<tbody className='value-array'>
																{field.doc.valuearray.map(
																	(value: {
																		listid: number;
																		value: string;
																	}) => (
																		<tr
																			key={
																				value.listid
																			}
																		>
																			<td>
																				{
																					value.value
																				}
																			</td>
																		</tr>
																	),
																)}
															</tbody>
														</table>
													)}
												{field.fieldtype ===
													'Currency' && (
													<>
														<span
															className={
																styles.description
															}
														>
															{`${field.label}: `}
														</span>
														<span className='value'>
															{`${field.doc.value}`}
														</span>
													</>
												)}
												{![
													'Yes/No',
													'Text Area',
													'Email',
													'URL',
													'File Upload',
													'Multi-Select',
													'Currency',
												].includes(
													field.fieldtype,
												) && (
													<>
														<span
															className={
																styles.description
															}
														>
															{`${field.label}: `}
														</span>
														<span
															className={
																styles.value
															}
														>
															{
																field
																	.doc
																	.value
															}
														</span>
													</>
												)}
											</td>
										</tr>
									))}
								</React.Fragment>
							))}
						</tbody>
					))}
				</table>
			</ErrorBoundary>
		);
	},
);

export default Amenities;
