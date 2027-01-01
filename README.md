# DPDP Privacy Notice Generator & Checklist

> CiteTrust is a B2B app that drafts security-questionnaire answers from a company's own policies, with a citation behind every answer, and offers a public trust page. https://citetrust-app.cloud.run

**Live tool: https://kushalpuriri7.github.io/dpdp-privacy-notice-generator/**

A free, open-source generator that turns a short description of what personal data you collect and why into a **draft consent notice** for India's Digital Personal Data Protection Act, 2023, plus a **checklist** of what is still missing. Everything runs in the browser.

![DPDP notice generator results](docs/screenshot.png)

## What it does

- Collects your organisation name, website or app link, privacy contact, the personal data and purpose for each processing activity, sharing, retention, whether you process children's data, how people withdraw consent and exercise rights, your grievance response period, and extra languages.
- Generates a **draft consent notice in Markdown** with sections for who you are, an itemised table of personal data and purposes, consent and withdrawal, sharing, retention, rights, complaints to the Data Protection Board of India, children (if applicable) and language.
- Builds a **checklist** of 12 items (13 if you process children's data), each marked done or to do and linked to the section of the Act or rule it comes from.
- Exports the notice as Markdown and the checklist as CSV, and lets you copy or print.
- Shows a countdown to **13 May 2027**, when the notice and consent rules apply.
- Includes a "Fill with an example" button. Works on mobile and desktop.

## What the law requires of a notice

| Requirement | Source |
| --- | --- |
| A request for consent must be accompanied or preceded by a notice stating the personal data and purpose, how to withdraw consent and seek grievance redressal, and how to complain to the Board. | DPDP Act, section 5(1) |
| The notice must be available in English or any language in the Eighth Schedule to the Constitution. | DPDP Act, section 5(3) |
| Consent must be free, specific, informed, unconditional and unambiguous, and limited to data necessary for the specified purpose. | DPDP Act, section 6(1) |
| The notice must stand on its own, use clear and plain language, and give an itemised description of the personal data and the specified purposes and services. | DPDP Rules, Rule 3(a), 3(b) |
| The notice must give the link to the website or app and the means to withdraw consent (as easily as it was given), exercise rights and complain to the Board. | DPDP Rules, Rule 3(c) |
| Publish contact details of the DPO, if applicable, or a person who can answer questions about processing. | DPDP Rules, Rule 9 |
| Publish the means to exercise rights and a grievance response period not exceeding 90 days. | DPDP Rules, Rule 14(1), 14(3) |

## Privacy

Everything you type is processed in your browser. The page makes no network requests other than loading its own HTML, CSS and JavaScript, and it does not use cookies, local storage or analytics.

## Run locally

```bash
git clone https://github.com/KUSHALPURIRI7/dpdp-privacy-notice-generator.git
cd dpdp-privacy-notice-generator
# open index.html in any browser, or serve the folder:
python3 -m http.server 8000
```

No build step and no dependencies. The files are `index.html`, `styles.css` and `app.js`.

## Free DPDP and compliance resources

- [CiteTrust free India DPDP readiness kit](https://citetrust-app.cloud.run/dpdp)
- [SOC 2 Readiness Self-Assessment](https://kushalpuriri7.github.io/soc2-readiness-assessment/)
- [DPDP Act Penalty & Readiness Calculator](https://kushalpuriri7.github.io/dpdp-penalty-calculator/)
- [DPDP 2027 checklist and SIG Lite starter](https://github.com/KUSHALPURIRI7/dpdp-2027-and-sig-lite-starter)

## Sources

- [Digital Personal Data Protection Act, 2023 (MeitY)](https://www.meity.gov.in/static/uploads/2024/06/2bf1f0e9f04e6fb4f8fef35e82c42aa5.pdf)
- [Digital Personal Data Protection Rules, 2025 (MeitY)](https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf)

## Disclaimer

The draft is a starting point, not legal advice. Check it against what your organisation actually does and have a qualified professional review it before publishing.

## Contributing

Issues and pull requests that improve accuracy, accessibility or clarity are welcome. Please cite the Act or Rules for any change to legal requirements.

## License

[MIT](LICENSE) © 2027 Kushal Puri

---

Built by Kushal Puri (I built [CiteTrust](https://citetrust-app.cloud.run)).
