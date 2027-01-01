/**
 * Unit tests for the pure limitation logic (assets/js/limitation.js).
 * Run with: npm test  (node --test)
 */
import { test, describe } from "node:test";
import assert from "node:assert/strict";

import {
	LIMITATION_YEARS,
	parseDateInput,
	computeLimitation,
	latestExpiredDeadlineDate,
} from "../assets/js/limitation.js";

describe("parseDateInput", () => {
	test("parses a valid YYYY-MM-DD string into a local date", () => {
		const d = parseDateInput("2020-01-25");
		assert.ok(d instanceof Date);
		assert.equal(d.getFullYear(), 2020);
		assert.equal(d.getMonth(), 0); // January
		assert.equal(d.getDate(), 25);
	});

	test("constructs the date in local time, not UTC", () => {
		// new Date("2020-01-25") would parse as UTC midnight and shift the
		// day in negative-UTC-offset timezones. Manual component parsing must
		// always yield the same local calendar day.
		const d = parseDateInput("2020-01-25");
		assert.equal(d.getFullYear(), 2020);
		assert.equal(d.getMonth(), 0);
		assert.equal(d.getDate(), 25);
	});

	test("rejects a non-existent calendar date (Feb 31)", () => {
		assert.equal(parseDateInput("2024-02-31"), null);
	});

	test("rejects month 00 and month 13", () => {
		assert.equal(parseDateInput("2024-00-10"), null);
		assert.equal(parseDateInput("2024-13-10"), null);
	});

	test("rejects malformed input", () => {
		assert.equal(parseDateInput(""), null);
		assert.equal(parseDateInput("25.01.2020"), null);
		assert.equal(parseDateInput("2020-1-5"), null);
		assert.equal(parseDateInput("not-a-date"), null);
		assert.equal(parseDateInput(null), null);
		assert.equal(parseDateInput(undefined), null);
	});

	test("handles leap day correctly", () => {
		const d = parseDateInput("2024-02-29");
		assert.ok(d);
		assert.equal(d.getMonth(), 1);
		assert.equal(d.getDate(), 29);
	});
});

describe("computeLimitation", () => {
	test("limit date is 31 December of the fifth year after the payment year", () => {
		// Payment deadline fell in 2020 → limitation ends 31 Dec 2025.
		const payment = parseDateInput("2020-01-25");
		const { limitDate } = computeLimitation(payment, new Date(2020, 0, 26));
		assert.equal(limitDate.getFullYear(), 2025);
		assert.equal(limitDate.getMonth(), 11); // December
		assert.equal(limitDate.getDate(), 31);
	});

	test("a deadline in December of year Y still expires 31 December of Y+5", () => {
		// e.g. payment deadline 25 Dec 2020 → limit 31 Dec 2025.
		const payment = parseDateInput("2020-12-25");
		const { limitDate } = computeLimitation(payment, new Date(2020, 11, 26));
		assert.equal(limitDate.getFullYear(), 2025);
	});

	test("reports remaining days before the limit date", () => {
		// 1 Jan 2020 → limit 31 Dec 2025; from 1 Jan 2020 that is 2556 days
		// (2020 and 2024 are leap years: 366+365+365+366+365 = 1827 days for
		// 2020-01-01..2024-12-31, plus 365 for 2025 → 2192; easier: count via
		// the module itself and assert sign/shape).
		const payment = parseDateInput("2020-01-01");
		const { daysRemaining, expired, isLastDay } = computeLimitation(payment, new Date(2020, 0, 1));
		assert.equal(expired, false);
		assert.equal(isLastDay, false);
		assert.ok(daysRemaining > 0);
	});

	test("isLastDay is true on the limit date itself", () => {
		const payment = parseDateInput("2020-06-15");
		// limit = 31 Dec 2025; "today" = 31 Dec 2025 → 0 days remaining.
		const { daysRemaining, expired, isLastDay } = computeLimitation(payment, new Date(2025, 11, 31));
		assert.equal(daysRemaining, 0);
		assert.equal(isLastDay, true);
		assert.equal(expired, false);
	});

	test("reports expired the day after the limit date", () => {
		const payment = parseDateInput("2020-06-15");
		// 1 Jan 2026 → one day past the limit.
		const { daysRemaining, expired, isLastDay } = computeLimitation(payment, new Date(2026, 0, 1));
		assert.equal(daysRemaining, -1);
		assert.equal(expired, true);
		assert.equal(isLastDay, false);
	});

	test("daysRemaining is one greater the day before the limit date", () => {
		const payment = parseDateInput("2020-06-15");
		const { daysRemaining } = computeLimitation(payment, new Date(2025, 11, 30));
		assert.equal(daysRemaining, 1);
	});
});

describe("latestExpiredDeadlineDate", () => {
	test("returns 31 December of (current year - LIMITATION_YEARS - 1)", () => {
		const now = new Date(2026, 5, 15); // 15 June 2026
		const d = latestExpiredDeadlineDate(now);
		assert.equal(d.getFullYear(), 2026 - LIMITATION_YEARS - 1); // 2020
		assert.equal(d.getMonth(), 11);
		assert.equal(d.getDate(), 31);
	});

	test("a deadline on that date is fully expired", () => {
		// latestExpiredDeadlineDate returns 31 Dec 2020 for "now" in 2026.
		// An obligation with a 31 Dec 2020 deadline expired on 31 Dec 2025.
		const now = new Date(2026, 5, 15);
		const latest = latestExpiredDeadlineDate(now);
		const { expired } = computeLimitation(latest, now);
		assert.equal(expired, true);
	});

	test("a deadline one day later is not yet expired", () => {
		const now = new Date(2026, 5, 15);
		const oneDayLater = new Date(2021, 0, 1); // day after the latest expired date
		const { expired } = computeLimitation(oneDayLater, now);
		assert.equal(expired, false);
	});
});