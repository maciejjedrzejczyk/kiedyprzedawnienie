/**
 * Translation strings for the calculator (Polish / English).
 *
 * The `legalBody` and `allBefore` values may contain `{date}` / `{d}`
 * placeholders, which are substituted by the UI layer before rendering.
 */
export const T = {
	pl: {
		locale: "pl-PL",
		title: "Kalkulator przedawnienia zobowiązań podatkowych",
		label: "Termin płatności podatku",
		calc: "Oblicz",
		paymentDate: "Termin płatności podatku:",
		today: "Dzisiejsza data:",
		expiresOn: "Zobowiązanie przedawni się dnia:",
		expired: "To zobowiązanie podatkowe już się przedawniło.",
		lastDay: "Dzisiaj upływa termin przedawnienia — ostatni dzień.",
		remaining: "Do przedawnienia pozostało {d} dni.",
		allBefore: "Wszystkie zobowiązania z terminem płatności nie później niż {date} są już przedawnione.",
		errEmpty: "Wprowadź datę terminu płatności.",
		errFuture: "Termin płatności nie może być w przyszłości.",
		errInvalid: "To nie jest poprawna data (RRRR-MM-DD).",
		legalTitle: "Podstawa prawna i wyjaśnienie",
		legalBody: `
			<p>Obliczenie opiera się na <strong>Art. 70 § 1 Ordynacji podatkowej</strong> (ustawa z dnia 29 sierpnia 1997 r.), który stanowi:</p>
			<p><em>„Zobowiązanie podatkowe przedawnia się z upływem 5 lat, licząc od końca roku kalendarzowego, w którym upłynął termin płatności podatku."</em></p>
			<p>W praktyce oznacza to, że termin przedawnienia upływa 31 grudnia piątego roku po roku, w którym przypadał termin płatności — czyli efektywnie do 6 lat od samego terminu.</p>
			<p><strong>Uwaga:</strong> Termin płatności podatku nie zawsze pokrywa się z datą zdarzenia podatkowego. Na przykład zobowiązanie VAT za grudzień 2019 r. ma termin płatności 25 stycznia 2020 r., co przesuwa przedawnienie o cały rok.</p>
			<p>Kalkulator przedstawia podstawowy scenariusz. Ordynacja podatkowa przewiduje również okoliczności, które mogą <strong>zawiesić lub przerwać</strong> bieg przedawnienia (np. wszczęcie postępowania podatkowego, zabezpieczenie hipoteką, postępowanie karnoskarbowe). Takie przypadki wymagają indywidualnej analizy prawnej.</p>
			<p>Pełny tekst: <a href="https://sip.lex.pl/akty-prawne/dzu-dziennik-ustaw/ordynacja-podatkowa-16799056/art-70" target="_blank" rel="noopener">Art. 70 Ordynacji podatkowej – sip.lex.pl</a></p>`,
		disclaimer: "Informacje nie stanowią porady prawnej. Skonsultuj się z doradcą podatkowym.",
	},
	en: {
		locale: "en-GB",
		title: "Tax Obligation Limitation Calculator",
		label: "Tax payment deadline",
		calc: "Calculate",
		paymentDate: "Tax payment deadline:",
		today: "Today's date:",
		expiresOn: "The obligation expires on:",
		expired: "This tax obligation has already expired.",
		lastDay: "Today is the last day of the limitation period.",
		remaining: "{d} days remaining until expiration.",
		allBefore: "All tax obligations with a payment deadline on or before {date} have already expired.",
		errEmpty: "Please enter a payment deadline date.",
		errFuture: "The payment deadline cannot be in the future.",
		errInvalid: "That is not a valid date (YYYY-MM-DD).",
		legalTitle: "Legal basis & explanation",
		legalBody: `
			<p>This calculation is based on <strong>Article 70 § 1 of the Polish Tax Ordinance</strong> (Act of 29 August 1997), which states:</p>
			<p><em>"A tax obligation shall expire after 5 years, counting from the end of the calendar year in which the tax payment deadline occurred."</em></p>
			<p>In practice, the limitation period ends on December 31 of the fifth year after the year the payment was due — effectively up to 6 years from the deadline itself.</p>
			<p><strong>Note:</strong> The tax payment deadline does not always coincide with the date of the taxable event. For example, a VAT obligation for December 2019 has a payment deadline of January 25, 2020, which shifts the expiration by a full year.</p>
			<p>This calculator shows the basic scenario. The Tax Ordinance also provides for circumstances that may <strong>suspend or interrupt</strong> the limitation period (e.g. initiation of tax proceedings, mortgage security, fiscal criminal proceedings). Such cases require individual legal analysis.</p>
			<p>Full text (Polish): <a href="https://sip.lex.pl/akty-prawne/dzu-dziennik-ustaw/ordynacja-podatkowa-16799056/art-70" target="_blank" rel="noopener">Art. 70 Tax Ordinance – sip.lex.pl</a></p>`,
		disclaimer: "This is not legal advice. Consult a qualified tax advisor.",
	},
};

/** @returns {string} the translation table for the given language code. */
export function translationsFor(lang) {
	return T[lang] || T.pl;
}