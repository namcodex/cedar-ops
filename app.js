(() => {
  "use strict";

  const money = (value) => new Intl.NumberFormat("en-AE", { style: "currency", currency: "AED", maximumFractionDigits: 0 }).format(Number(value) || 0);
  const today = "2026-12-18";
  const state = {
    locations: 5, buildings: 8, flatsCount: 14, rooms: 32, occupied: 28, tenantsCount: 28,
    expected: 48000, collected: 46500, expenses: 8200, outstanding: 1500,
    flats: [
      { id: 1, building: "Harbor House", flat: "205", floor: "2nd Floor", location: "North District", rooms: 8, occupied: 7, type: "Mixed accommodation", status: "Active", image: "https://images.pexels.com/photos/34235062/pexels-photo-34235062.jpeg?cs=srgb&dl=pexels-gabriele-niek-688131453-34235062.jpg&fm=jpg" },
      { id: 2, building: "Harbor House", flat: "206", floor: "2nd Floor", location: "North District", rooms: 5, occupied: 4, type: "Family accommodation", status: "Active", image: "https://images.pexels.com/photos/32168988/pexels-photo-32168988.jpeg?auto=compress&cs=tinysrgb&w=1200" },
      { id: 3, building: "Park View", flat: "304", floor: "3rd Floor", location: "West Quarter", rooms: 7, occupied: 6, type: "Shared accommodation", status: "Maintenance", image: "https://images.pexels.com/photos/29149072/pexels-photo-29149072.jpeg?auto=compress&cs=tinysrgb&w=1200" },
      { id: 4, building: "Garden Court", flat: "108", floor: "1st Floor", location: "Central District", rooms: 6, occupied: 5, type: "Family accommodation", status: "Active", image: "https://images.pexels.com/photos/34235062/pexels-photo-34235062.jpeg?cs=srgb&dl=pexels-gabriele-niek-688131453-34235062.jpg&fm=jpg" }
    ],
    tenants: [
      { id: 1, name: "Maya Santos", flat: "Harbor House · 205", room: "Room 01", moveIn: "2026-09-15", rent: 1800, due: "2026-12-20", status: "Active" },
      { id: 2, name: "Lina Ahmed", flat: "Harbor House · 205", room: "Room 02", moveIn: "2026-08-03", rent: 1500, due: "2026-12-21", status: "Active" },
      { id: 3, name: "Sara Ibrahim", flat: "Harbor House · 206", room: "Room 01", moveIn: "2026-07-12", rent: 2200, due: "2026-12-22", status: "Active" },
      { id: 4, name: "Noor Ali", flat: "Park View · 304", room: "Room 03", moveIn: "2026-10-01", rent: 1350, due: "2026-12-25", status: "Active" },
      { id: 5, name: "Anna Reyes", flat: "Garden Court · 108", room: "Room 02", moveIn: "2026-06-18", rent: 1600, due: "2026-12-27", status: "Active" }
    ],
    payments: [
      { date: "2026-12-18", tenant: "Maya Santos", flat: "Harbor House · 205", method: "Bank transfer", amount: 1800, status: "Received" },
      { date: "2026-12-17", tenant: "Lina Ahmed", flat: "Harbor House · 205", method: "Cash", amount: 1500, status: "Received" },
      { date: "2026-12-16", tenant: "Sara Ibrahim", flat: "Harbor House · 206", method: "Bank transfer", amount: 2200, status: "Received" },
      { date: "2026-12-14", tenant: "Noor Ali", flat: "Park View · 304", method: "Card", amount: 1350, status: "Received" }
    ],
    maintenance: [
      { issue: "Kitchen tap leaking", flat: "Harbor House · 205", reported: "Dec 17, 2026", priority: "Normal", status: "In progress" },
      { issue: "AC filter service", flat: "Park View · 304", reported: "Dec 16, 2026", priority: "Low", status: "Scheduled" },
      { issue: "Bedroom door lock", flat: "Garden Court · 108", reported: "Dec 15, 2026", priority: "High", status: "Pending" }
    ],
    expensesByCategory: [
      { name: "Utilities", amount: 3200 },
      { name: "Maintenance", amount: 2450 },
      { name: "Internet", amount: 1200 },
      { name: "Cleaning & supplies", amount: 850 },
      { name: "Other", amount: 500 }
    ],
    activities: [
      { title: "Payment received", detail: "AED 1,800 · Maya Santos · Flat 205", time: "Today, 10:24 AM", kind: "payment" },
      { title: "Maintenance request updated", detail: "Kitchen tap · Harbor House", time: "Today, 9:40 AM", kind: "maintenance" },
      { title: "Tenant record reviewed", detail: "Sara Ibrahim · Flat 206", time: "Yesterday, 4:15 PM", kind: "tenant" },
      { title: "Expense recorded", detail: "Internet bill · AED 1,200", time: "Yesterday, 1:30 PM", kind: "expense" }
    ]
  };

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const safe = (value) => String(value ?? "").replace(/[&<>"']/g, (ch) => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[ch]));
  const flatLabel = (flat) => String(flat.building) + " · " + String(flat.flat);
  const netCash = () => state.collected - state.expenses;

  function toast(message) {
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = message;
    $("#toast-region").appendChild(el);
    window.setTimeout(() => el.remove(), 3400);
  }

  function activityIcon(kind) {
    const paths = {
      payment: '<path d="M5 12.5 9.2 17 19 7"/>',
      maintenance: '<path d="M14.7 6.3a5 5 0 0 0-6.4 6.4L3 18l3 3 5.3-5.3a5 5 0 0 0 6.4-6.4L14 13l-3-3 3.7-3.7Z"/>',
      tenant: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20v-1a6.5 6.5 0 0 1 13 0v1M18 8v6m-3-3h6"/>',
      expense: '<path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>'
    };
    return '<svg viewBox="0 0 24 24" aria-hidden="true">' + (paths[kind] || paths.payment) + '</svg>';
  }

  function renderDashboard() {
    $("#metric-locations").textContent = state.locations;
    $("#metric-buildings").textContent = state.buildings;
    $("#metric-flats").textContent = state.flatsCount;
    $("#metric-rooms").textContent = state.rooms;
    $("#metric-occupied").textContent = state.occupied;
    $("#metric-tenants").textContent = state.tenantsCount;
    $("#expected-value").textContent = money(state.expected);
    $("#collected-value").textContent = money(state.collected);
    $("#outstanding-value").textContent = money(state.outstanding);
    $("#expenses-value").textContent = money(state.expenses);
    $("#net-value").textContent = money(netCash());
    $("#occupancy-rate").textContent = state.rooms ? Math.round(state.occupied / state.rooms * 100) + "%" : "0%";
    $("#occupied-count").textContent = state.occupied;
    $("#available-count").textContent = Math.max(0, state.rooms - state.occupied);
    $("#occupancy-donut").style.background = "conic-gradient(var(--navy) 0 " + (state.rooms ? state.occupied / state.rooms * 100 : 0) + "%, #d8b779 0 100%)";
    $("#payment-collected").textContent = money(state.collected);
    $("#payment-outstanding").textContent = money(state.outstanding);
    $("#maintenance-expenses").textContent = money(state.expenses);
    $("#report-net").textContent = money(netCash());
    $("#report-collected").textContent = money(state.collected);
    $("#tenant-total").textContent = state.tenantsCount;
    $("#open-maintenance").textContent = state.maintenance.filter(x => x.status !== "Completed").length;
    renderChart();
    renderActivities();
    renderUpcoming();
    renderProperties();
    renderTenants();
    renderPayments();
    renderMaintenance();
    renderExpenseBreakdown();
  }

  function renderChart() {
    const months = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const collected = [32000, 34500, 36800, 38200, 41000, state.collected];
    const expected = [35000, 37000, 39000, 42000, 44000, state.expected];
    const max = Math.max.apply(null, expected) * 1.12;
    $("#earnings-chart").innerHTML = months.map((month, i) => {
      const c = Math.max(5, collected[i] / max * 100);
      const e = Math.max(5, expected[i] / max * 100);
      return '<div class="bar-group"><span class="bar collected" style="height:' + c + '%" title="Collected: ' + money(collected[i]) + '"></span><span class="bar expected" style="height:' + e + '%" title="Expected: ' + money(expected[i]) + '"></span><span class="bar-label">' + month + '</span></div>';
    }).join("");
  }

  function renderActivities() {
    $("#activity-list").innerHTML = state.activities.slice(0, 5).map(a => '<div class="activity-row"><span class="activity-mark">' + activityIcon(a.kind) + '</span><div class="activity-main"><strong>' + safe(a.title) + '</strong><small>' + safe(a.detail) + '</small></div><span class="activity-time">' + safe(a.time) + '</span></div>').join("");
  }

  function renderUpcoming() {
    const upcoming = state.tenants.slice(0, 4).sort((a, b) => a.due.localeCompare(b.due));
    $("#upcoming-list").innerHTML = upcoming.map(t => {
      const parts = t.due.split("-");
      return '<div class="upcoming-row"><span class="due-date"><strong>' + Number(parts[2]) + '</strong><small>Dec</small></span><div class="upcoming-main"><strong>' + safe(t.name) + '</strong><small>' + safe(t.flat) + ' · ' + safe(t.room || "Room") + '</small></div><span class="due-amount">' + money(t.rent) + '</span></div>';
    }).join("");
  }

  function renderProperties() {
    $("#property-card-grid").innerHTML = state.flats.map(p => '<article class="property-card searchable-row" data-search="' + safe((p.building + " " + p.flat + " " + p.location + " " + p.type).toLowerCase()) + '"><img src="' + p.image + '" alt="Sample residential property" loading="lazy"><div class="property-card-body"><h3>' + safe(p.building) + ' · ' + safe(p.flat) + '</h3><p>' + safe(p.location) + ' · ' + safe(p.floor) + '</p><div class="property-meta"><span>' + p.rooms + ' rooms · ' + p.occupied + ' occupied</span><span class="status-pill ' + (p.status === "Active" ? "success" : "warning") + '">' + safe(p.status) + '</span></div><div class="property-card-actions"><button class="button button-secondary" data-property-detail="' + p.id + '">View details</button></div></div></article>').join("");
  }

  function renderTenants() {
    $("#tenants-table").innerHTML = state.tenants.map(t => '<tr class="searchable-row" data-search="' + safe((t.name + " " + t.flat + " " + t.room).toLowerCase()) + '"><td><strong>' + safe(t.name) + '</strong><small>Sample tenant record</small></td><td>' + safe(t.flat) + '<small>' + safe(t.room || "") + '</small></td><td>' + safe(t.moveIn) + '</td><td>' + money(t.rent) + '</td><td>' + safe(t.due) + '</td><td><span class="status-pill success">Active</span></td></tr>').join("");
  }

  function renderPayments() {
    $("#payments-table").innerHTML = state.payments.map(p => '<tr class="searchable-row" data-search="' + safe((p.tenant + " " + p.flat + " " + p.method).toLowerCase()) + '"><td>' + safe(p.date) + '</td><td><strong>' + safe(p.tenant) + '</strong></td><td>' + safe(p.flat) + '</td><td>' + safe(p.method) + '</td><td><strong>' + money(p.amount) + '</strong></td><td><span class="status-pill success">' + safe(p.status) + '</span></td></tr>').join("");
  }

  function renderMaintenance() {
    $("#maintenance-table").innerHTML = state.maintenance.map(m => '<tr class="searchable-row" data-search="' + safe((m.issue + " " + m.flat + " " + m.priority + " " + m.status).toLowerCase()) + '"><td><strong>' + safe(m.issue) + '</strong></td><td>' + safe(m.flat) + '</td><td>' + safe(m.reported) + '</td><td><span class="status-pill ' + (m.priority === "High" ? "danger" : "info") + '">' + safe(m.priority) + '</span></td><td><span class="status-pill ' + (m.status === "Completed" ? "success" : "warning") + '">' + safe(m.status) + '</span></td></tr>').join("");
  }

  function renderExpenseBreakdown() {
    const max = Math.max.apply(null, state.expensesByCategory.map(x => x.amount).concat([1]));
    $("#expense-breakdown").innerHTML = state.expensesByCategory.map(x => '<div class="expense-line"><div class="expense-line-top"><span>' + safe(x.name) + '</span><strong>' + money(x.amount) + '</strong></div><div class="expense-track"><span style="width:' + (x.amount / max * 100) + '%"></span></div></div>').join("");
  }

  function showView(name) {
    const ids = ["dashboard", "properties", "tenants", "payments", "maintenance", "reports", "settings"];
    if (!ids.includes(name)) name = "dashboard";
    $$(".view").forEach(v => v.classList.toggle("active", v.id === "view-" + name));
    $$(".nav-item[data-view]").forEach(b => b.classList.toggle("active", b.dataset.view === name));
    const labels = { dashboard: "Dashboard", properties: "Properties", tenants: "Tenants", payments: "Payments", maintenance: "Maintenance & Expenses", reports: "Reports", settings: "Settings" };
    $("#crumb-title").textContent = labels[name];
    $("#global-search").value = "";
    applyGlobalSearch("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const backdrop = $("#modal-backdrop");
  function openModal(title, kicker, body) {
    $("#modal-title").textContent = title;
    $("#modal-kicker").textContent = kicker || "DEMO ACTION";
    $("#modal-body").innerHTML = body;
    backdrop.hidden = false;
    document.body.style.overflow = "hidden";
    $("#modal-close").focus();
  }
  function closeModal() {
    backdrop.hidden = true;
    document.body.style.overflow = "";
  }
  $("#modal-close").addEventListener("click", closeModal);
  backdrop.addEventListener("click", (event) => { if (event.target === backdrop) closeModal(); });
  document.addEventListener("keydown", (event) => { if (event.key === "Escape" && !backdrop.hidden) closeModal(); });

  function field(label, name, type, options, full) {
    let control = "";
    if (type === "select") {
      control = '<select name="' + name + '" required>' + options.map(o => '<option value="' + safe(o.value) + '">' + safe(o.label) + '</option>').join("") + '</select>';
    } else if (type === "textarea") {
      control = '<textarea name="' + name + '" placeholder="' + safe(options || "") + '"></textarea>';
    } else {
      control = '<input name="' + name + '" type="' + (type || "text") + '" ' + (type === "number" ? 'min="0" step="0.01"' : "") + ' required placeholder="' + safe(options || "") + '">';
    }
    return '<div class="form-field ' + (full ? "full" : "") + '"><label>' + safe(label) + '</label>' + control + '</div>';
  }

  function openForm(type) {
    const configs = {
      "add-property": {
        title: "Add sample property", note: "This creates a fictional record in this browser preview only.",
        fields: field("Location / area", "location", "text", "e.g. North District") + field("Building name", "building", "text", "e.g. Harbor House") + field("Floor", "floor", "text", "e.g. 2nd Floor") + field("Flat number", "flat", "text", "e.g. 207") + field("Room count", "rooms", "number", "8") + field("Property type", "propertyType", "select", [{ value: "Mixed accommodation", label: "Mixed accommodation" }, { value: "Family accommodation", label: "Family accommodation" }, { value: "Women-only accommodation", label: "Women-only accommodation" }, { value: "Other", label: "Other" }])
      },
      "add-tenant": {
        title: "Register sample tenant", note: "Use fictional information only. This preview does not store tenant documents or personal data.",
        fields: field("Tenant name", "name", "text", "Enter a fictional name") + field("Flat", "flat", "select", state.flats.map(p => ({ value: flatLabel(p), label: flatLabel(p) }))) + field("Room", "room", "text", "e.g. Room 03") + field("Monthly rent (AED)", "rent", "number", "1500") + field("Move-in date", "moveIn", "date", today) + field("Next due date", "due", "date", "2026-12-20")
      },
      "record-payment": {
        title: "Record sample payment", note: "A successful demo payment updates the collected and outstanding totals in this session.",
        fields: field("Tenant", "tenant", "select", state.tenants.map(t => ({ value: t.name, label: t.name }))) + field("Flat", "flat", "select", state.flats.map(p => ({ value: flatLabel(p), label: flatLabel(p) }))) + field("Amount (AED)", "amount", "number", "1200") + field("Payment method", "method", "select", [{ value: "Cash", label: "Cash" }, { value: "Bank transfer", label: "Bank transfer" }, { value: "Card", label: "Card" }]) + field("Payment date", "date", "date", today)
      },
      "add-expense": {
        title: "Add sample expense", note: "This adds a fictional expense to the current preview totals.",
        fields: field("Category", "category", "select", [{ value: "Utilities", label: "Utilities" }, { value: "Maintenance", label: "Maintenance" }, { value: "Internet", label: "Internet" }, { value: "Cleaning & supplies", label: "Cleaning & supplies" }, { value: "Other", label: "Other" }]) + field("Property", "flat", "select", state.flats.map(p => ({ value: flatLabel(p), label: flatLabel(p) }))) + field("Amount (AED)", "amount", "number", "250") + field("Expense date", "date", "date", today) + field("Description", "description", "textarea", "Short description", true)
      },
      "report-maintenance": {
        title: "Report maintenance issue", note: "Record a fictional request. No contractor or tenant is contacted.",
        fields: field("Property", "flat", "select", state.flats.map(p => ({ value: flatLabel(p), label: flatLabel(p) }))) + field("Issue", "issue", "text", "e.g. Kitchen tap leaking") + field("Priority", "priority", "select", [{ value: "Low", label: "Low" }, { value: "Normal", label: "Normal" }, { value: "High", label: "High" }]) + field("Reported date", "reported", "date", today)
      }
    };
    const c = configs[type];
    if (!c) return;
    openModal(c.title, "QUICK ACTION", '<form id="demo-form" data-form-type="' + type + '"><div class="form-grid">' + c.fields + '</div><p class="form-note">' + c.note + '</p><div class="modal-actions"><button type="button" class="button button-secondary" data-close-modal>Cancel</button><button type="submit" class="button button-primary">Save sample record</button></div></form>');
  }

  function formValue(form, name) {
    const el = form.elements.namedItem(name);
    return el ? el.value.trim() : "";
  }

  function handleFormSubmit(form) {
    const type = form.dataset.formType;
    const value = (name) => formValue(form, name);
    if (type === "add-property") {
      const location = value("location"), building = value("building"), rooms = Math.max(1, Number(value("rooms")) || 1);
      const sameBuilding = state.flats.some(p => p.building.toLowerCase() === building.toLowerCase());
      const sameLocation = state.flats.some(p => p.location.toLowerCase() === location.toLowerCase());
      state.flats.unshift({ id: Date.now(), building, flat: value("flat"), floor: value("floor"), location, rooms, occupied: 0, type: value("propertyType"), status: "Active", image: "https://images.pexels.com/photos/34235062/pexels-photo-34235062.jpeg?cs=srgb&dl=pexels-gabriele-niek-688131453-34235062.jpg&fm=jpg" });
      state.flatsCount++; state.rooms += rooms;
      if (!sameBuilding) state.buildings++;
      if (!sameLocation) state.locations++;
      toast("Sample property added.");
      addActivity("Property added", building + " · Flat " + value("flat"), "tenant");
    } else if (type === "add-tenant") {
      const rent = Number(value("rent")) || 0;
      state.tenants.unshift({ id: Date.now(), name: value("name"), flat: value("flat"), room: value("room"), moveIn: value("moveIn"), rent, due: value("due"), status: "Active" });
      state.tenantsCount++; state.expected += rent;
      const match = state.flats.find(p => flatLabel(p) === value("flat"));
      if (match && match.occupied < match.rooms) { match.occupied++; state.occupied++; }
      toast("Sample tenant registered.");
      addActivity("Tenant registered", value("name") + " · " + value("flat"), "tenant");
    } else if (type === "record-payment") {
      const amount = Number(value("amount")) || 0;
      if (amount <= 0) { toast("Enter an amount greater than zero."); return; }
      state.collected += amount;
      state.outstanding = Math.max(0, state.expected - state.collected);
      state.payments.unshift({ date: value("date"), tenant: value("tenant"), flat: value("flat"), method: value("method"), amount, status: "Received" });
      toast("Sample payment recorded.");
      addActivity("Payment received", money(amount) + " · " + value("tenant") + " · " + value("flat"), "payment");
    } else if (type === "add-expense") {
      const amount = Number(value("amount")) || 0;
      if (amount <= 0) { toast("Enter an amount greater than zero."); return; }
      state.expenses += amount;
      const category = value("category");
      const entry = state.expensesByCategory.find(x => x.name === category);
      if (entry) entry.amount += amount; else state.expensesByCategory.push({ name: category, amount });
      toast("Sample expense recorded.");
      addActivity("Expense recorded", category + " · " + money(amount) + " · " + value("flat"), "expense");
    } else if (type === "report-maintenance") {
      state.maintenance.unshift({ issue: value("issue"), flat: value("flat"), reported: value("reported"), priority: value("priority"), status: "Pending" });
      toast("Maintenance request added.");
      addActivity("Maintenance reported", value("issue") + " · " + value("flat"), "maintenance");
    }
    closeModal();
    renderDashboard();
  }

  function addActivity(title, detail, kind) {
    state.activities.unshift({ title, detail, time: "Just now", kind });
    state.activities = state.activities.slice(0, 8);
  }

  function reportRows(type) {
    if (type === "payments") return [["Date","Tenant","Property","Method","Amount","Status"], ...state.payments.map(p => [p.date,p.tenant,p.flat,p.method,p.amount,p.status])];
    if (type === "expenses") return [["Category","Amount (AED)"], ...state.expensesByCategory.map(x => [x.name,x.amount])];
    if (type === "properties") return [["Building","Flat","Location","Floor","Rooms","Occupied","Status"], ...state.flats.map(p => [p.building,p.flat,p.location,p.floor,p.rooms,p.occupied,p.status])];
    return [
      ["Metric","Amount (AED)"],
      ["Expected rent", state.expected],
      ["Collected rent", state.collected],
      ["Outstanding rent", state.outstanding],
      ["Operating expenses", state.expenses],
      ["Net operating cash flow", netCash()],
      ["Locations", state.locations],
      ["Buildings", state.buildings],
      ["Flats", state.flatsCount],
      ["Rooms", state.rooms],
      ["Occupied rooms", state.occupied],
      ["Active tenants", state.tenantsCount]
    ];
  }

  function csvCell(value) {
    const s = String(value ?? "");
    return '"' + s.replace(/"/g, '""') + '"';
  }

  function downloadCsv(type) {
    const rows = reportRows(type || "summary");
    const csv = "\uFEFF" + rows.map(row => row.map(csvCell).join(",")).join("\r\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "cedar-ops-" + (type || "summary") + "-demo.csv";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    toast("CSV report downloaded.");
  }

  function reportModal() {
    openModal("Generate a report", "REPORTS", '<p class="modal-intro">Choose a report to export. Figures are calculated from the current fictional demo session.</p><div class="form-grid">' + field("Report type", "reportType", "select", [{ value: "summary", label: "Portfolio earnings summary" }, { value: "properties", label: "Property and room list" }, { value: "payments", label: "Payment history" }, { value: "expenses", label: "Expense breakdown" }], true) + field("Reporting period", "reportPeriod", "select", [{ value: "month", label: "December 2026" }, { value: "quarter", label: "Q4 2026" }, { value: "year", label: "2026" }], true) + '</div><div class="report-total"><div><span>Collected rent</span><strong>' + money(state.collected) + '</strong></div><div><span>Expenses</span><strong>' + money(state.expenses) + '</strong></div><div><span>Outstanding</span><strong>' + money(state.outstanding) + '</strong></div><div><span>Net cash flow</span><strong>' + money(netCash()) + '</strong></div></div><p class="form-note">Download CSV for spreadsheets, or open the print dialog and choose “Save as PDF”. These are sample figures, not company accounts.</p><div class="modal-actions"><button class="button button-secondary" data-close-modal>Cancel</button><button class="button button-secondary" data-report-print>Print / Save PDF</button><button class="button button-primary" data-report-download>Download CSV</button></div>');
  }

  function printReport(type) {
    const rows = reportRows(type);
    const htmlRows = rows.map((row, i) => "<tr>" + row.map(cell => (i === 0 ? "<th>" : "<td>") + safe(cell) + (i === 0 ? "</th>" : "</td>")).join("") + "</tr>").join("");
    const popup = window.open("", "_blank", "width=900,height=700");
    if (!popup) { toast("Allow pop-ups to open the printable report."); return; }
    popup.document.write('<!doctype html><html><head><meta charset="utf-8"><title>Cedar Ops Demo Report</title><style>body{font:14px Arial,sans-serif;color:#192635;padding:40px}h1{color:#14283f}p{color:#657487}.notice{padding:10px;background:#f6f0e5;margin:20px 0}table{width:100%;border-collapse:collapse;margin-top:24px}th,td{text-align:left;padding:12px;border-bottom:1px solid #ddd}th{background:#f2f4f6;color:#14283f}.footer{margin-top:35px;color:#8793a0;font-size:11px}</style></head><body><h1>Cedar Ops</h1><h2>Property operations report</h2><p>Generated from the public interactive preview · December 2026</p><div class="notice">DEMO REPORT — All property and financial figures are fictional. Not an official business statement.</div><table>' + htmlRows + '</table><p class="footer">Cedar Ops · Public preview · Fictional sample data only</p><script>window.onload=function(){window.print()}<\/script></body></html>');
    popup.document.close();
  }

  function propertyDetail(id) {
    const p = state.flats.find(x => String(x.id) === String(id));
    if (!p) return;
    openModal(p.building + " · Flat " + p.flat, "PROPERTY DETAILS · SAMPLE", '<img class="photo-modal-image" src="' + p.image + '" alt="Sample property photo"><p class="modal-intro">' + safe(p.location) + ' · ' + safe(p.floor) + '</p><div class="report-total"><div><span>Room count</span><strong>' + p.rooms + '</strong></div><div><span>Occupied</span><strong>' + p.occupied + '</strong></div><div><span>Property type</span><strong>' + safe(p.type) + '</strong></div><div><span>Status</span><strong>' + safe(p.status) + '</strong></div></div><p class="form-note">Fictional property details for the public preview. Occupancy counts are not a statement of regulatory approval.</p><div class="modal-actions"><button class="button button-primary" data-close-modal>Close</button></div>');
  }

  function photoModal(kind) {
    const photos = {
      building: ["https://images.pexels.com/photos/34235062/pexels-photo-34235062.jpeg?cs=srgb&dl=pexels-gabriele-niek-688131453-34235062.jpg&fm=jpg", "Residential building exterior · Pexels"],
      bedroom: ["https://images.pexels.com/photos/32168988/pexels-photo-32168988.jpeg?auto=compress&cs=tinysrgb&w=1600", "Furnished bedroom interior · Pexels"],
      kitchen: ["https://images.pexels.com/photos/29149072/pexels-photo-29149072.jpeg?auto=compress&cs=tinysrgb&w=1600", "Apartment kitchen · Pexels"]
    };
    const photo = photos[kind];
    if (!photo) return;
    openModal(photo[1], "SAMPLE PROPERTY PHOTOGRAPHY", '<img class="photo-modal-image" src="' + photo[0] + '" alt="' + safe(photo[1]) + '"><p class="photo-modal-caption">' + safe(photo[1]) + '. Illustrative stock image; not a photograph of a managed property.</p><div class="modal-actions"><button class="button button-primary" data-close-modal>Close</button></div>');
  }

  function applyGlobalSearch(value) {
    const q = value.toLowerCase().trim();
    $$(".searchable-row").forEach(row => { row.hidden = !!q && !(row.dataset.search || row.textContent.toLowerCase()).includes(q); });
  }

  document.addEventListener("click", (event) => {
    const nav = event.target.closest("[data-view]");
    if (nav) { showView(nav.dataset.view); return; }
    const viewLink = event.target.closest("[data-view-link]");
    if (viewLink) { showView(viewLink.dataset.viewLink); return; }
    const action = event.target.closest("[data-action]");
    if (action) {
      const a = action.dataset.action;
      if (a === "generate-report") reportModal();
      else if (a === "download-payments") downloadCsv("payments");
      else if (a === "reset-demo") { window.location.reload(); }
      else openForm(a);
      return;
    }
    const close = event.target.closest("[data-close-modal]");
    if (close) { closeModal(); return; }
    const detail = event.target.closest("[data-property-detail]");
    if (detail) { propertyDetail(detail.dataset.propertyDetail); return; }
    const photo = event.target.closest("[data-photo]");
    if (photo) { photoModal(photo.dataset.photo); return; }
    if (event.target.closest("[data-report-download]")) {
      const type = $("#modal-body select[name='reportType']").value;
      downloadCsv(type);
      return;
    }
    if (event.target.closest("[data-report-print]")) {
      const type = $("#modal-body select[name='reportType']").value;
      printReport(type);
      return;
    }
  });

  document.addEventListener("submit", (event) => {
    if (event.target.id !== "demo-form") return;
    event.preventDefault();
    handleFormSubmit(event.target);
  });

  $("#global-search").addEventListener("input", (event) => applyGlobalSearch(event.target.value));
  $("#property-search").addEventListener("input", (event) => {
    const q = event.target.value.toLowerCase().trim();
    $$("#property-card-grid .property-card").forEach(card => { card.hidden = !card.textContent.toLowerCase().includes(q); });
  });
  $("#property-status-filter").addEventListener("change", (event) => {
    const v = event.target.value;
    $$("#property-card-grid .property-card").forEach(card => { card.hidden = v !== "all" && !card.textContent.includes(v); });
  });
  $("#period-select").addEventListener("change", (event) => {
    const period = event.target.value;
    toast(period === "month" ? "Showing December sample figures." : period === "quarter" ? "Quarterly sample view selected." : "Annual sample view selected.");
  });
  $("#notifications-button").addEventListener("click", () => toast("You are viewing sample notifications. No live reminders are connected."));
  $("#language-toggle").addEventListener("click", toggleLanguage);
  $("#settings-language").addEventListener("click", toggleLanguage);

  function toggleLanguage() {
    const arabic = document.documentElement.lang !== "ar";
    document.documentElement.lang = arabic ? "ar" : "en";
    document.documentElement.dir = arabic ? "rtl" : "ltr";
    $("#language-toggle").textContent = arabic ? "عربي / EN" : "EN / عربي";
    $("#settings-language").textContent = arabic ? "Switch to English" : "Switch to Arabic";
    toast(arabic ? "RTL layout preview enabled. Full Arabic content will be added in the application." : "English layout enabled.");
  }

  renderDashboard();
})();