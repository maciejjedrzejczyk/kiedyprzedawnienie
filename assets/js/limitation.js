/**
 * Pure limitation-date logic for the Polish Tax Ordinance calculator.
 *
 * Art. 70 § 1 of the Polish Tax Ordinance (Act of 29 August 1997) provides
 * that a tax obligation becomes time-barred after 5 years, counted from the
 * end of the calendar year in which the tax payment deadline fell.
 *
 * The limitation period therefore ends on 31 December of the fifth year
 * after the year in which the payment deadline fell.
 *
 * This module is intentionally free of DOM and browser globals so it can be
 * unit-tested with plain Node.js.
 */

/** Number of years in the limitation period (Art. 70 § 1 Ordynacji podatkowej). */
export const LIMITATION_YEARS = 5;

/** Milliseconds in one day, used for day counting. */
export const MS_PER_DAY = 864e5;

/**
 * Parses a `YYYY-MM-DD` string into a local-time Date at midnight.
 *
 * Date-only ISO strings are parsed as UTC by the JavaScript engine, which
 * shifts the calendar day in timezones with a negative UTC offset. Parsing
 * the components manually guarantees a local date.
 *
 * @param {string} input - a `YYYY-MM-DD` date string.
 * @returns {Date|null} the parsed local date, or `null` if the input is not
 *   a real calendar date (e.g. `"2024-02-31"`).
 */
export function parseDateInput(input) {
	if (typeof input !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(input)) {
		return null;
	}
	const [year, month, day] = input.split("-").map(Number);
	const date = new Date(year, month - 1, day);
	// Reject non-existent calendar dates such as 31 February.
	if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
		return null;
	}
	return date;
}

/**
 * Computes the limitation period for a payment deadline.
 *
 * @param {Date} paymentDate - the date the tax payment deadline fell (local time).
 * @param {Date} [now] - reference "today" (defaults to the current time).
 * @returns {{
 *   paymentDate: Date,
 *   limitDate: Date,
 *   expired: boolean,
 *   isLastDay: boolean,
 *   daysRemaining: number
 * }}
 */
export function computeLimitation(paymentDate, now = new Date()) {
	const limitDate = new Date(paymentDate.getFullYear() + LIMITATION_YEARS, 11, 31);
	const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
	const daysRemaining = Math.round((limitDate - today) / MS_PER_DAY);
	return {
		paymentDate,
		limitDate,
		expired: daysRemaining < 0,
		isLastDay: daysRemaining === 0,
		daysRemaining,
	};
}

/**
 * Returns the latest payment-deadline date whose limitation period has fully
 * run as of the given moment — i.e. every obligation with a payment deadline
 * on or before this date is already time-barred.
 *
 * A deadline falling in year Y becomes time-barred on 1 January of year
 * Y + LIMITATION_YEARS + 1, so the latest fully expired deadline year is
 * `currentYear - LIMITATION_YEARS - 1`.
 *
 * @param {Date} [now] - reference moment (defaults to the current time).
 * @returns {Date} 31 December of the latest fully expired deadline year.
 */
export function latestExpiredDeadlineDate(now = new Date()) {
	return new Date(now.getFullYear() - LIMITATION_YEARS - 1, 11, 31);
}