/**
 * UI layer: wires the DOM to the pure limitation logic and translations.
 */
import { translationsFor } from "./i18n.js";
import { parseDateInput, computeLimitation, latestExpiredDeadlineDate } from "./limitation.js";

const LANG_STORAGE_KEY = "taxCalcLang";
const DEFAULT_LANG = "pl";

let lang = loadLang();

function loadLang() {
	try {
		const stored = localStorage.getItem(LANG_STORAGE_KEY);
		if (stored === "pl" || stored === "en") return stored;
	} catch {
		/* localStorage unavailable (e.g. private mode) — fall through */
	}
	return DEFAULT_LANG;
}

function saveLang(l) {
	try {
		localStorage.setItem(LANG_STORAGE_KEY, l);
	} catch {
		/* ignore storage failures */
	}
}

const $ = (id) => document.getElementById(id);

function fmtDate(d, locale) {
	return d.toLocaleDateString(locale, { year: "numeric", month: "long", day: "numeric" });
}

function t() {
	return translationsFor(lang);
}

function updateInfoLine() {
	const tr = t();
	const pastDate = latestExpiredDeadlineDate();
	$("info-line").innerHTML = tr.allBefore.replace(
		"{date}",
		`<span class="val">${fmtDate(pastDate, tr.locale)}</span>`,
	);
}

function setLang(l) {
	lang = l;
	saveLang(l);
	document.documentElement.lang = l;

	for (const code of ["pl", "en"]) {
		const btn = $(`btn-${code}`);
		const active = code === l;
		btn.classList.toggle("active", active);
		btn.setAttribute("aria-pressed", String(active));
	}

	const tr = t();
	$("title").textContent = tr.title;
	$("lbl-date").textContent = tr.label;
	$("btn-calc").textContent = tr.calc;
	$("legal-title").textContent = tr.legalTitle;
	$("legal-body").innerHTML = tr.legalBody;
	$("disclaimer").textContent = tr.disclaimer;
	document.title = tr.title;

	updateInfoLine();
	if ($("eventDate").value) drawResult();
}

function showError(msg) {
	$("eventDate").classList.add("error");
	$("eventDate").setAttribute("aria-invalid", "true");
	const el = $("error-msg");
	el.textContent = msg;
	el.hidden = false;
}

function clearError() {
	$("eventDate").classList.remove("error");
	$("eventDate").removeAttribute("aria-invalid");
	$("error-msg").hidden = true;
}

/** Reads the input, validates it, and renders the result. Returns false on error. */
function drawResult() {
	const tr = t();
	const input = $("eventDate").value;

	if (!input) {
		showError(tr.errEmpty);
		return false;
	}

	const eventDate = parseDateInput(input);
	if (!eventDate) {
		showError(tr.errInvalid);
		return false;
	}

	const now = new Date();
	if (eventDate > now) {
		showError(tr.errFuture);
		return false;
	}

	const { limitDate, daysRemaining, expired, isLastDay } = computeLimitation(eventDate, now);

	let html = `
		<p>${tr.paymentDate} <span class="val">${fmtDate(eventDate, tr.locale)}</span></p>
		<p>${tr.today} <span class="val">${fmtDate(now, tr.locale)}</span></p>
		<p>${tr.expiresOn} <span class="val">${fmtDate(limitDate, tr.locale)}</span></p>`;

	if (expired) {
		html += `<p class="expired">${tr.expired}</p>`;
	} else if (isLastDay) {
		html += `<p class="remaining">${tr.lastDay}</p>`;
	} else {
		html += `<p class="remaining">${tr.remaining.replace("{d}", daysRemaining)}</p>`;
	}

	$("result").innerHTML = html;
	return true;
}

function calculate() {
	clearError();
	if (drawResult()) {
		history.replaceState(null, "", `#${$("eventDate").value}`);
	}
}

function init() {
	for (const code of ["pl", "en"]) {
		$(`btn-${code}`).addEventListener("click", () => setLang(code));
	}
	$("btn-calc").addEventListener("click", calculate);
	$("eventDate").addEventListener("input", clearError);

	// init: load from hash if present (validate it is a real calendar date
	// before adopting it, so a shared URL with e.g. #2024-02-31 is ignored
	// rather than silently rolled over to March 2).
	const hash = decodeURIComponent(location.hash.slice(1));
	if (parseDateInput(hash)) {
		$("eventDate").value = hash;
	}

	setLang(lang);
	if ($("eventDate").value) drawResult();
}

init();