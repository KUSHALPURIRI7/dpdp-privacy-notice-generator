/* DPDP Privacy Notice Generator & Checklist. All logic runs in the browser. */
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };

  var LANGS = ["Assamese", "Bengali", "Bodo", "Dogri", "Gujarati", "Hindi", "Kannada", "Kashmiri", "Konkani", "Maithili", "Malayalam", "Manipuri", "Marathi", "Nepali", "Odia", "Punjabi", "Sanskrit", "Santali", "Sindhi", "Tamil", "Telugu", "Urdu"];
  var DATA_SUGGESTIONS = ["Name", "Email address", "Mobile number", "Postal address", "Account password (stored hashed)", "Payment details", "Company name and job title", "IP address and device information", "Usage and log data", "Cookies", "Support messages", "Uploaded documents"];

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function val(id) { return ($(id).value || "").trim(); }

  /* ---------- purpose rows ---------- */
  var rowCount = 0;
  function addRow(data, purpose, service) {
    rowCount++;
    var d = document.createElement("div");
    d.className = "row";
    d.innerHTML =
      '<input type="text" class="r-data" list="data-suggestions" aria-label="Personal data collected" placeholder="Personal data, e.g. Name, email address" value="' + esc(data || "") + '">' +
      '<input type="text" class="r-purpose" aria-label="Purpose" placeholder="Purpose, e.g. Create and manage your account" value="' + esc(purpose || "") + '">' +
      '<input type="text" class="r-service" aria-label="Goods or services" placeholder="Service enabled, e.g. Access to the dashboard" value="' + esc(service || "") + '">' +
      '<button type="button" class="rm" aria-label="Remove this purpose">Remove</button>';
    d.querySelector(".rm").addEventListener("click", function () {
      if ($("rows").children.length > 1) d.remove();
      else d.querySelectorAll("input").forEach(function (i) { i.value = ""; });
    });
    $("rows").appendChild(d);
  }
  function getRows() {
    return Array.prototype.map.call($("rows").children, function (r) {
      return { data: r.querySelector(".r-data").value.trim(), purpose: r.querySelector(".r-purpose").value.trim(), service: r.querySelector(".r-service").value.trim() };
    }).filter(function (r) { return r.data || r.purpose || r.service; });
  }

  /* ---------- languages ---------- */
  function renderLangs() {
    $("langs").innerHTML = LANGS.map(function (l) {
      return '<label><input type="checkbox" value="' + l + '"><span>' + l + '</span></label>';
    }).join("");
  }
  function getLangs() {
    return Array.prototype.filter.call($("langs").querySelectorAll("input"), function (i) { return i.checked; }).map(function (i) { return i.value; });
  }

  /* ---------- countdown to 13 May 2027 00:00 IST ---------- */
  function tick() {
    var target = Date.UTC(2027, 4, 12, 18, 30, 0); // 13 May 2027 00:00 IST = 12 May 18:30 UTC
    var diff = Math.max(0, target - Date.now());
    var s = Math.floor(diff / 1000);
    $("cd-days").textContent = Math.floor(s / 86400);
    $("cd-hours").textContent = Math.floor((s % 86400) / 3600);
    $("cd-mins").textContent = Math.floor((s % 3600) / 60);
    $("cd-secs").textContent = s % 60;
  }

  /* ---------- generation ---------- */
  var last = null;

  function collect() {
    var children = (document.querySelector('input[name="children"]:checked') || {}).value || "no";
    return {
      org: val("org"), site: val("site"), contact: val("contact"), address: val("address"),
      rows: getRows(), sharing: val("sharing"), retention: val("retention"), children: children,
      withdraw: val("withdraw"), rights: val("rights"), identifier: val("identifier"),
      days: parseInt(val("grievance-days"), 10), langs: getLangs()
    };
  }

  function checklist(d) {
    var completeRows = d.rows.filter(function (r) { return r.data && r.purpose; });
    var items = [
      { ok: !!d.org, t: "Name the organisation (Data Fiduciary) giving the notice", why: "People must know who is asking for their data.", ref: "DPDP Act s.5; Rules r.3" },
      { ok: completeRows.length > 0 && completeRows.length === d.rows.length, t: "Give an itemised description of the personal data for each purpose", why: "List the specific data items, not just \"personal information\".", ref: "DPDP Rules r.3(b)(i)" },
      { ok: completeRows.length > 0 && d.rows.every(function (r) { return r.purpose && r.service; }), t: "State each specified purpose and the goods or services it enables", why: "Consent is limited to the specified purpose and the data necessary for it.", ref: "DPDP Act s.5(1)(i), s.6(1); Rules r.3(b)(ii)" },
      { ok: !!d.site, t: "Give the link to your website or app", why: "The notice must give the communication link for accessing your website or app.", ref: "DPDP Rules r.3(c)" },
      { ok: !!d.withdraw, t: "Explain how to withdraw consent, as easily as it was given", why: "Withdrawal must be as easy as giving consent.", ref: "DPDP Act s.6(4); Rules r.3(c)(i)" },
      { ok: !!d.rights, t: "Explain how to exercise rights (access, correction, erasure, grievance, nomination)", why: "Publish the means for making a request and any identifier needed.", ref: "DPDP Act s.5(1)(ii), ss.11–14; Rules r.14(1)" },
      { ok: true, t: "Explain how to complain to the Data Protection Board of India", why: "Included in the draft. People should first use your grievance process.", ref: "DPDP Act s.5(1)(iii), s.13(3); Rules r.3(c)(iii)" },
      { ok: !!d.contact, t: "Publish contact details for questions about processing", why: "The DPO, if applicable, or a person who can answer on your behalf.", ref: "DPDP Rules r.9" },
      { ok: d.days >= 1 && d.days <= 90, t: "Publish a grievance response period of 90 days or less", why: "You entered " + (isNaN(d.days) ? "no value" : d.days + " days") + ".", ref: "DPDP Rules r.14(3)" },
      { ok: !!d.retention, t: "Say how long personal data is kept", why: "Erase data when consent is withdrawn or the purpose is served, unless the law requires retention.", ref: "DPDP Act s.8(7)" },
      { ok: true, t: "Present the notice on its own, in clear and plain language", why: "Show the notice separately from terms of service, and keep sentences simple.", ref: "DPDP Rules r.3(a), r.3(b)" },
      { ok: true, t: "Offer the notice in English or an Eighth Schedule language", why: d.langs.length ? "You selected: " + d.langs.join(", ") + ". Provide translated versions." : "English is allowed. Consider adding languages your users prefer.", ref: "DPDP Act s.5(3)" }
    ];
    if (d.children === "yes") {
      items.push({ ok: false, t: "Get verifiable consent from a parent or lawful guardian before processing a child's data", why: "You said your service processes children's data. Also do not track, monitor behaviour or target ads at children.", ref: "DPDP Act s.9; Rules r.10" });
    }
    return items;
  }

  function notice(d) {
    var L = [];
    var org = d.org || "[Organisation name]";
    L.push("# Privacy Notice of " + org);
    L.push("");
    L.push("_This notice explains what personal data we collect, why we use it, and how you can control it. It is given to you before or with our request for your consent._");
    L.push("");
    L.push("## 1. Who we are");
    L.push("");
    L.push(org + " decides why and how your personal data is processed (the \"Data Fiduciary\").");
    if (d.site) L.push("- Website or app: " + d.site);
    if (d.contact) L.push("- Contact for questions about your personal data: " + d.contact);
    if (d.address) L.push("- Address: " + d.address);
    L.push("");
    L.push("## 2. Personal data we collect and why");
    L.push("");
    L.push("| Personal data | Purpose | Goods or services this enables |");
    L.push("| --- | --- | --- |");
    if (d.rows.length) d.rows.forEach(function (r) { L.push("| " + (r.data || "[itemised personal data]") + " | " + (r.purpose || "[specified purpose]") + " | " + (r.service || "[service]") + " |"); });
    else L.push("| [itemised personal data] | [specified purpose] | [service] |");
    L.push("");
    L.push("We collect only the personal data needed for these purposes. We ask for your consent separately for each purpose, and you can agree to some purposes and not others.");
    L.push("");
    L.push("## 3. Your consent");
    L.push("");
    L.push("Where we rely on your consent, we process your personal data only after you give consent through a clear affirmative action. Your consent is limited to the purposes described above.");
    L.push("");
    L.push("**Withdrawing consent.** You may withdraw your consent at any time. Withdrawing is as easy as giving consent was: " + (d.withdraw || "[describe how to withdraw consent]") + ". If you withdraw consent, we will stop processing your personal data for that purpose within a reasonable time and erase it, unless the law requires us to keep it. Withdrawal does not affect processing done before you withdrew.");
    L.push("");
    L.push("## 4. Who we share personal data with");
    L.push("");
    L.push(d.sharing || "We share personal data only with service providers who process it on our behalf under a contract, and where the law requires us to.");
    L.push("");
    L.push("## 5. How long we keep personal data");
    L.push("");
    L.push(d.retention || "[describe retention periods]");
    L.push("");
    L.push("## 6. Your rights");
    L.push("");
    L.push("You have the right to:");
    L.push("- get a summary of the personal data we process about you and how we process it, and the identities of others we have shared it with (right to access information);");
    L.push("- ask us to correct, complete or update your personal data, and to erase it where keeping it is not necessary (right to correction and erasure);");
    L.push("- have your grievance about our processing handled by us (right of grievance redressal);");
    L.push("- nominate another person to exercise your rights if you die or become incapacitated (right to nominate);");
    L.push("- withdraw your consent at any time.");
    L.push("");
    L.push("**How to make a request:** " + (d.rights || "[describe how to make a request]") + (d.identifier ? ". Please include your " + d.identifier + " so we can identify you." : "."));
    L.push("");
    L.push("**Grievances:** We will respond to grievances within " + (isNaN(d.days) ? "[number]" : d.days) + " days. Please contact us first so we can resolve your concern.");
    L.push("");
    L.push("## 7. Complaints to the Data Protection Board of India");
    L.push("");
    L.push("If you are not satisfied with how we handle your grievance, you may complain to the Data Protection Board of India after using our grievance process.");
    L.push("");
    if (d.children === "yes") {
      L.push("## 8. Children");
      L.push("");
      L.push("If you are under 18, we process your personal data only with verifiable consent from your parent or lawful guardian. We do not track or behaviourally monitor children or show them targeted advertising.");
      L.push("");
    }
    L.push("## " + (d.children === "yes" ? "9" : "8") + ". Language");
    L.push("");
    L.push("This notice is available in English" + (d.langs.length ? " and " + d.langs.join(", ") : "") + ". You may ask for it in English or any language listed in the Eighth Schedule to the Constitution of India.");
    L.push("");
    L.push("## " + (d.children === "yes" ? "10" : "9") + ". Changes to this notice");
    L.push("");
    L.push("If we change the purposes for which we use your personal data, we will give you an updated notice and, where required, ask for your consent again.");
    L.push("");
    L.push("---");
    L.push("_Draft generated with the DPDP Privacy Notice Generator (https://kushalpuriri7.github.io/dpdp-privacy-notice-generator/). Review before publishing. Not legal advice._");
    return L.join("\n");
  }

  function csv(items) {
    var q = function (s) { return '"' + String(s).replace(/"/g, '""') + '"'; };
    return ["Item,Status,Why it matters,Source"].concat(items.map(function (i) { return [q(i.t), q(i.ok ? "Done" : "To do"), q(i.why), q(i.ref)].join(","); })).join("\r\n");
  }

  function generate() {
    var d = collect();
    var err = $("form-error");
    if (!d.org && !d.rows.length) {
      err.hidden = false;
      err.textContent = "Add your organisation name and at least one purpose to generate a useful draft.";
      return;
    }
    err.hidden = true;
    var items = checklist(d);
    var done = items.filter(function (i) { return i.ok; }).length;
    var pct = Math.round((done / items.length) * 100);
    var color = pct >= 85 ? "#16a34a" : pct >= 60 ? "#0ea5a4" : pct >= 35 ? "#f59e0b" : "#dc2626";
    $("score").textContent = pct;
    $("ring").style.setProperty("--p", pct);
    $("ring").style.setProperty("--c", color);
    $("band").textContent = done + " of " + items.length + " checklist items covered";
    $("band").style.color = color;
    $("score-sub").textContent = "Based on the details you entered.";
    $("todo-count").textContent = items.length - done;

    $("checklist").innerHTML = items.map(function (i) {
      return '<div class="check-item ' + (i.ok ? "done" : "todo") + '"><span class="st" aria-label="' + (i.ok ? "Done" : "To do") + '">' + (i.ok ? "✓" : "!") + '</span><div><h4>' + esc(i.t) + '</h4><p>' + esc(i.why) + '</p><p class="ref">' + esc(i.ref) + '</p></div></div>';
    }).join("");

    var md = notice(d);
    $("notice").textContent = md;
    last = { md: md, items: items, org: d.org || "dpdp" };
    $("results").hidden = false;
    $("results").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function download(name, text, type) {
    var blob = new Blob([text], { type: type });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  function slug(s) { return (s || "dpdp").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "dpdp"; }

  $("add-row").addEventListener("click", function () { addRow(); });
  $("gen-btn").addEventListener("click", generate);
  $("example-btn").addEventListener("click", function () {
    $("org").value = "Example SaaS Pvt Ltd";
    $("site").value = "https://example.in";
    $("contact").value = "privacy@example.in";
    $("rows").innerHTML = "";
    addRow("Name, work email address, company name", "Create and manage your account", "Signing in and using the dashboard");
    addRow("Payment details (processed by our payment gateway)", "Process subscription payments", "Paid plans and invoices");
    addRow("Support messages and email address", "Respond to support requests", "Customer support");
    $("sharing").value = "Our cloud hosting provider and payment gateway, who process data on our behalf under contract.";
    $("retention").value = "Account data is kept while your account is active and deleted within 30 days after you close it, unless the law requires us to keep it longer.";
    $("withdraw").value = "Turn off optional purposes in Account > Privacy settings, or email privacy@example.in";
    $("rights").value = "Email privacy@example.in or use the form at https://example.in/privacy-request";
    $("identifier").value = "registered email address";
    $("grievance-days").value = "30";
    generate();
  });
  $("reset-btn").addEventListener("click", function () {
    $("form").reset();
    $("rows").innerHTML = "";
    addRow();
    $("results").hidden = true;
    $("form-error").hidden = true;
  });
  $("copy-btn").addEventListener("click", function () {
    if (!last) return;
    var done = function () { $("copy-status").textContent = "Notice copied."; };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(last.md).then(done, function () { done(); });
    else done();
  });
  $("md-btn").addEventListener("click", function () { if (last) download(slug(last.org) + "-dpdp-privacy-notice.md", last.md, "text/markdown;charset=utf-8"); });
  $("csv-btn").addEventListener("click", function () { if (last) download(slug(last.org) + "-dpdp-notice-checklist.csv", csv(last.items), "text/csv;charset=utf-8"); });
  $("print-btn").addEventListener("click", function () { window.print(); });

  var dl = document.createElement("datalist");
  dl.id = "data-suggestions";
  dl.innerHTML = DATA_SUGGESTIONS.map(function (s) { return '<option value="' + esc(s) + '">'; }).join("");
  document.body.appendChild(dl);

  renderLangs();
  addRow();
  tick();
  setInterval(tick, 1000);
  window.__dpdp = { generate: generate };
})();
