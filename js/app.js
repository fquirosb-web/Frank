// View rendering + interaction logic for the dashboard prototype.

const CHANNEL_ICON = { whatsapp: "🟢", instagram: "📷", web: "🌐" };

let state = {
  selectedConversationPatientId: null,
  selectedFollowupPatientId: null,
  selectedPatientId: null,
  assistantActive: true,
};

function patientById(id) {
  return MOCK.patients.find(p => p.id === id);
}

// ---------- Navigation ----------

function showView(id) {
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  document.querySelectorAll(".nav-btn").forEach(b => b.classList.toggle("active", b.dataset.view === id));
}

document.querySelectorAll(".nav-btn").forEach(btn => {
  btn.addEventListener("click", () => showView(btn.dataset.view));
});

// ---------- Dashboard ----------

function renderDashboard() {
  document.getElementById("stat-citas").textContent = MOCK.appointments.length;
  document.getElementById("stat-mensajes").textContent = MOCK.conversations.length;
  document.getElementById("stat-seguimientos").textContent = MOCK.followups.length;
  document.getElementById("stat-alertas").textContent = MOCK.clinicalAlerts.length;

  const upcoming = document.getElementById("dashboard-upcoming");
  upcoming.innerHTML = MOCK.appointments.slice(0, 5).map(a => `
    <li>
      <div>
        <div class="item-title">${a.patient}</div>
        <div class="item-sub">${a.type}</div>
      </div>
      <span class="meta">${a.day} ${a.date} · ${a.time}</span>
    </li>
  `).join("");

  const alerts = document.getElementById("dashboard-alerts");
  alerts.innerHTML = MOCK.clinicalAlerts.map(a => `
    <li>
      <div>
        <div class="item-title">${a.patient}</div>
        <div class="item-sub">${a.detail}</div>
      </div>
      <span class="tag ${a.level}">${a.level === "urgent" ? "Urgente" : "Seguimiento"}</span>
    </li>
  `).join("");
}

// ---------- Mensajes ----------

function renderConversationList() {
  const el = document.getElementById("conv-list");
  el.innerHTML = `<ul class="list">` + MOCK.conversations.map(c => {
    const p = patientById(c.patientId);
    const last = c.messages[c.messages.length - 1];
    return `
      <li data-patient="${p.id}" class="${state.selectedConversationPatientId === p.id ? "selected" : ""}">
        <div>
          <div class="item-title"><span class="channel-icon">${CHANNEL_ICON[p.channel] || ""}</span> ${p.name}</div>
          <div class="item-sub">${last.text.slice(0, 40)}${last.text.length > 40 ? "…" : ""}</div>
        </div>
        ${c.unread ? `<span class="badge show">${c.unread}</span>` : ""}
      </li>
    `;
  }).join("") + `</ul>`;

  el.querySelectorAll("li").forEach(li => {
    li.addEventListener("click", () => {
      state.selectedConversationPatientId = li.dataset.patient;
      renderConversationList();
      renderConversation();
    });
  });
}

function renderConversation() {
  const el = document.getElementById("conversation");
  const id = state.selectedConversationPatientId;
  if (!id) {
    el.innerHTML = `<div class="empty-state">Selecciona una conversación para ver los mensajes.</div>`;
    return;
  }
  const p = patientById(id);
  const conv = MOCK.conversations.find(c => c.patientId === id);
  el.innerHTML = `
    <div class="conversation-header">
      <div>
        <div class="item-title">${p.name}</div>
        <div class="item-sub">${CHANNEL_ICON[p.channel] || ""} ${p.phone}</div>
      </div>
      <button class="btn" onclick="showView('pacientes'); selectPatient('${p.id}')">Ver expediente</button>
    </div>
    <div class="chat-thread">
      ${conv.messages.map(m => `
        <div class="bubble ${m.from}">
          ${m.text}
          <div class="bubble-meta">${m.from === "assistant" ? "Asistente · " : m.from === "staff" ? "Equipo · " : ""}${m.time}</div>
        </div>
      `).join("")}
    </div>
  `;
}

// ---------- Citas ----------

function renderCalendar() {
  const grid = document.getElementById("calendar-grid");
  const days = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes"];
  grid.innerHTML = days.map(day => {
    const appts = MOCK.appointments.filter(a => a.day === day);
    const dateLabel = appts[0] ? appts[0].date : "";
    return `
      <div class="calendar-day">
        <h4>${day} ${dateLabel}</h4>
        ${appts.map(a => `
          <div class="appt">
            <div class="time">${a.time}</div>
            <div>${a.patient}</div>
            <div class="item-sub">${a.type}</div>
          </div>
        `).join("") || `<div class="item-sub">Sin citas</div>`}
      </div>
    `;
  }).join("");

  document.getElementById("week-range").textContent = "Semana del 21 al 25 de julio, 2026";
}

document.getElementById("btn-new-appt").addEventListener("click", () => {
  alert("Prototipo: aquí se abriría el formulario para crear una nueva cita.");
});

// ---------- Seguimiento ----------

function renderFollowupList() {
  const el = document.getElementById("followup-list");
  el.innerHTML = `<ul class="list">` + MOCK.followups.map(f => `
    <li data-patient="${f.patientId}" class="${state.selectedFollowupPatientId === f.patientId ? "selected" : ""}">
      <div>
        <div class="item-title">${f.title}</div>
        <div class="item-sub">${f.condition}</div>
      </div>
      <span class="tag ${f.statusType}">${f.status}</span>
    </li>
  `).join("") + `</ul>`;

  el.querySelectorAll("li").forEach(li => {
    li.addEventListener("click", () => {
      state.selectedFollowupPatientId = li.dataset.patient;
      renderFollowupList();
      renderFollowupDetail();
    });
  });
}

function renderFollowupDetail() {
  const el = document.getElementById("followup-detail");
  const id = state.selectedFollowupPatientId;
  if (!id) {
    el.innerHTML = `<div class="empty-state">Selecciona un paciente para ver el detalle del seguimiento.</div>`;
    return;
  }
  const f = MOCK.followups.find(x => x.patientId === id);
  el.innerHTML = `
    <div class="conversation-header">
      <div>
        <div class="item-title">${f.title}</div>
        <div class="item-sub">${f.condition}</div>
      </div>
      <span class="tag ${f.statusType}">${f.status}</span>
    </div>
    <ul class="list">
      ${f.notes.map(n => `
        <li>
          <div>
            <div class="item-sub">${n.note}</div>
          </div>
          <span class="meta">${n.date}</span>
        </li>
      `).join("")}
    </ul>
  `;
}

// ---------- Pacientes ----------

function renderPatientList(filter = "") {
  const el = document.getElementById("patient-list");
  const q = filter.trim().toLowerCase();
  const filtered = MOCK.patients.filter(p => p.name.toLowerCase().includes(q));
  el.innerHTML = filtered.map(p => `
    <li data-patient="${p.id}" class="${state.selectedPatientId === p.id ? "selected" : ""}">
      <div>
        <div class="item-title">${p.name}</div>
        <div class="item-sub">${p.age} años · ${CHANNEL_ICON[p.channel] || ""}</div>
      </div>
    </li>
  `).join("") || `<li class="empty-state">Sin resultados</li>`;

  el.querySelectorAll("li[data-patient]").forEach(li => {
    li.addEventListener("click", () => selectPatient(li.dataset.patient));
  });
}

function selectPatient(id) {
  state.selectedPatientId = id;
  renderPatientList(document.getElementById("patient-search").value);
  renderPatientDetail();
}

function renderPatientDetail() {
  const el = document.getElementById("patient-detail");
  const id = state.selectedPatientId;
  if (!id) {
    el.innerHTML = `<div class="empty-state">Selecciona un paciente para ver su expediente.</div>`;
    return;
  }
  const p = patientById(id);
  el.innerHTML = `
    <div class="conversation-header">
      <div>
        <div class="item-title">${p.name}</div>
        <div class="item-sub">${p.age} años · ${p.phone}</div>
      </div>
    </div>
    <ul class="list">
      <li><div><div class="item-title">Alergias</div><div class="item-sub">${p.allergies}</div></div></li>
      <li><div><div class="item-title">Historial clínico</div><div class="item-sub">${p.history}</div></div></li>
      <li><div><div class="item-title">Última visita</div><div class="item-sub">${p.lastVisit || "Sin visitas registradas"}</div></div></li>
    </ul>
  `;
}

document.getElementById("patient-search").addEventListener("input", (e) => {
  renderPatientList(e.target.value);
});

// ---------- Configuración ----------

function renderConfig() {
  document.getElementById("config-templates").innerHTML = MOCK.templates.map((t, i) => `
    <li>
      <div>
        <div class="item-title">${t.name}</div>
        <div class="item-sub">${t.trigger}</div>
      </div>
      <label class="switch">
        <input type="checkbox" ${t.active ? "checked" : ""} data-template="${i}">
        <span class="slider"></span>
      </label>
    </li>
  `).join("");

  document.getElementById("config-channels").innerHTML = MOCK.channels.map((c, i) => `
    <li>
      <div>
        <div class="item-title">${c.name}</div>
        <div class="item-sub">${c.detail}</div>
      </div>
      <label class="switch">
        <input type="checkbox" ${c.connected ? "checked" : ""} data-channel="${i}">
        <span class="slider"></span>
      </label>
    </li>
  `).join("");

  document.getElementById("config-huli").innerHTML = `
    <ul class="list">
      <li>
        <div><div class="item-title">Estado</div></div>
        <span class="tag ${MOCK.huli.connected ? "ok" : "urgent"}">${MOCK.huli.connected ? "Conectado" : "Desconectado"}</span>
      </li>
      <li><div><div class="item-title">Última sincronización</div><div class="item-sub">${MOCK.huli.lastSync}</div></div></li>
      <li><div><div class="item-title">Datos sincronizados</div><div class="item-sub">${MOCK.huli.scope.join(", ")}</div></div></li>
    </ul>
  `;
}

// ---------- Asistente ----------

function renderAssistant() {
  const pill = document.getElementById("assistant-status-pill");
  const btn = document.getElementById("btn-toggle-assistant");
  const navDot = document.getElementById("nav-dot-asistente");

  pill.textContent = state.assistantActive ? "Activo" : "Pausado";
  pill.classList.toggle("paused", !state.assistantActive);
  btn.textContent = state.assistantActive ? "Pausar asistente" : "Reanudar asistente";
  navDot.classList.toggle("paused", !state.assistantActive);

  document.getElementById("assistant-activity").innerHTML = MOCK.assistantActivity.map(a => `
    <li>
      <div>
        <div class="item-title">${a.patient}</div>
        <div class="item-sub">${a.action}</div>
      </div>
      <span class="meta">${a.time}</span>
    </li>
  `).join("");

  document.getElementById("assistant-rules").innerHTML = MOCK.assistantRules.map(r => `
    <li><div class="item-sub">${r}</div></li>
  `).join("");
}

document.getElementById("btn-toggle-assistant").addEventListener("click", () => {
  state.assistantActive = !state.assistantActive;
  renderAssistant();
});

// ---------- Nav badge (unread messages) ----------

function renderNavBadge() {
  const totalUnread = MOCK.conversations.reduce((sum, c) => sum + c.unread, 0);
  const badge = document.getElementById("nav-badge-mensajes");
  if (totalUnread > 0) {
    badge.textContent = totalUnread;
    badge.classList.add("show");
  }
}

// ---------- Init ----------

renderDashboard();
renderConversationList();
renderConversation();
renderCalendar();
renderFollowupList();
renderFollowupDetail();
renderPatientList();
renderPatientDetail();
renderConfig();
renderAssistant();
renderNavBadge();
