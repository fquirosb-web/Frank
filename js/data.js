// Mock data for the Dra. Mónica Chaves dashboard prototype.
// Replace with real API/HuliHealth data when moving beyond the prototype stage.

const MOCK = {

  patients: [
    {
      id: "p1",
      name: "Andrea Solís",
      age: 34,
      phone: "+506 8888-1234",
      channel: "whatsapp",
      allergies: "Ninguna conocida",
      history: "Acné moderado en tratamiento desde marzo 2026. Buena respuesta a isotretinoína.",
      lastVisit: "2026-07-10",
    },
    {
      id: "p2",
      name: "Roberto Jiménez",
      age: 51,
      phone: "+506 8888-5678",
      channel: "whatsapp",
      allergies: "Penicilina",
      history: "Control anual de lunares. Nevus atípico en espalda bajo observación.",
      lastVisit: "2026-06-28",
    },
    {
      id: "p3",
      name: "Karla Vargas",
      age: 27,
      phone: "@karla.vargas",
      channel: "instagram",
      allergies: "Ninguna conocida",
      history: "Consulta por dermatitis atópica. Primera cita agendada.",
      lastVisit: null,
    },
    {
      id: "p4",
      name: "Luis Fernando Mora",
      age: 45,
      phone: "+506 8888-9012",
      channel: "whatsapp",
      allergies: "Ninguna conocida",
      history: "Post-operatorio de extirpación de carcinoma basocelular, seguimiento de cicatrización.",
      lastVisit: "2026-07-18",
    },
    {
      id: "p5",
      name: "Sofía Castro",
      age: 19,
      phone: "sofia.castro@email.com",
      channel: "web",
      allergies: "Ninguna conocida",
      history: "Tratamiento de acné quístico, semana 6 de isotretinoína.",
      lastVisit: "2026-07-15",
    },
  ],

  conversations: [
    {
      patientId: "p1",
      unread: 1,
      messages: [
        { from: "patient", text: "Buenas doctora, tengo la piel muy reseca esta semana, ¿es normal?", time: "09:12" },
        { from: "assistant", text: "Hola Andrea, sí, la resequedad es un efecto esperado de la isotretinoína. Te recomendamos usar el humectante indicado dos veces al día y evitar exfoliantes. Si empeora, la Dra. Chaves lo revisará.", time: "09:13" },
        { from: "patient", text: "Perfecto, gracias!", time: "09:15" },
      ],
    },
    {
      patientId: "p2",
      unread: 0,
      messages: [
        { from: "patient", text: "Buenos días, quisiera confirmar mi cita del jueves", time: "08:02" },
        { from: "staff", text: "Buenos días Roberto, confirmado: jueves 24 de julio, 3:00pm.", time: "08:20" },
      ],
    },
    {
      patientId: "p3",
      unread: 2,
      messages: [
        { from: "patient", text: "Hola! Vi su perfil, ¿atienden dermatitis atópica?", time: "10:40" },
        { from: "assistant", text: "¡Hola Karla! Sí, la Dra. Chaves atiende dermatitis atópica. ¿Te gustaría agendar una primera cita?", time: "10:41" },
        { from: "patient", text: "Sí por favor, ¿tienen espacio esta semana?", time: "10:42" },
      ],
    },
    {
      patientId: "p4",
      unread: 0,
      messages: [
        { from: "patient", text: "Doctora, la cicatriz se ve bien pero un poco roja, adjunto foto", time: "07:55" },
        { from: "staff", text: "Se ve dentro de lo esperado a esta altura. Sigamos observando en el control del viernes.", time: "08:10" },
      ],
    },
    {
      patientId: "p5",
      unread: 1,
      messages: [
        { from: "patient", text: "Hola, se me olvidó preguntar si puedo tomar el sol estos días", time: "11:05" },
        { from: "assistant", text: "Hola Sofía, mientras estés en tratamiento con isotretinoína es importante evitar la exposición solar directa y usar protector solar SPF 50+ todos los días.", time: "11:06" },
      ],
    },
  ],

  appointments: [
    { day: "Lunes",     date: "21 jul", time: "9:00 am",  patient: "María Fernanda Ruiz", type: "Consulta general" },
    { day: "Lunes",     date: "21 jul", time: "2:00 pm",  patient: "Carlos Hidalgo",       type: "Control de lunares" },
    { day: "Martes",    date: "22 jul", time: "10:00 am", patient: "Andrea Solís",         type: "Control de acné" },
    { day: "Miércoles", date: "23 jul", time: "9:00 am",  patient: "Sofía Castro",         type: "Control de acné" },
    { day: "Miércoles", date: "23 jul", time: "11:30 am", patient: "Karla Vargas",         type: "Primera consulta" },
    { day: "Jueves",    date: "24 jul", time: "3:00 pm",  patient: "Roberto Jiménez",      type: "Control anual de lunares" },
    { day: "Viernes",   date: "25 jul", time: "8:30 am",  patient: "Luis Fernando Mora",   type: "Control post-operatorio" },
  ],

  followups: [
    {
      patientId: "p1",
      title: "Andrea Solís",
      condition: "Acné — isotretinoína",
      status: "En progreso",
      statusType: "ok",
      notes: [
        { date: "2026-05-01", note: "Inicio de tratamiento, 20mg/día." },
        { date: "2026-06-05", note: "Buena tolerancia, ajuste a 30mg/día." },
        { date: "2026-07-10", note: "Mejoría notable, continúa dosis actual." },
      ],
    },
    {
      patientId: "p2",
      title: "Roberto Jiménez",
      condition: "Nevus atípico — observación",
      status: "Revisión en 3 meses",
      statusType: "ok",
      notes: [
        { date: "2026-06-28", note: "Sin cambios de tamaño o color respecto a foto anterior." },
      ],
    },
    {
      patientId: "p4",
      title: "Luis Fernando Mora",
      condition: "Post-op carcinoma basocelular",
      status: "Atención requerida",
      statusType: "urgent",
      notes: [
        { date: "2026-07-12", note: "Extirpación exitosa, cicatrización inicial normal." },
        { date: "2026-07-18", note: "Leve enrojecimiento reportado por el paciente, evaluar en control del viernes." },
      ],
    },
    {
      patientId: "p5",
      title: "Sofía Castro",
      condition: "Acné quístico — isotretinoína",
      status: "En progreso",
      statusType: "ok",
      notes: [
        { date: "2026-06-03", note: "Inicio de tratamiento." },
        { date: "2026-07-15", note: "Semana 6, buena evolución, labios resecos manejados con vaselina." },
      ],
    },
  ],

  clinicalAlerts: [
    { patient: "Luis Fernando Mora", detail: "Enrojecimiento post-operatorio reportado, requiere revisión antes del control programado.", level: "urgent" },
    { patient: "Roberto Jiménez", detail: "Nevus atípico: próxima revisión de foto comparativa vence en 2 semanas.", level: "ok" },
  ],

  templates: [
    { name: "Bienvenida a nuevo paciente", trigger: "Primer contacto", active: true },
    { name: "Confirmación de cita", trigger: "24h antes de la cita", active: true },
    { name: "Recordatorio de cuidados post-procedimiento", trigger: "Día siguiente al procedimiento", active: true },
    { name: "Cuidados con isotretinoína", trigger: "Palabras clave: reseco, sol, labios", active: false },
  ],

  channels: [
    { name: "WhatsApp Business", connected: true, detail: "+506 8888-0000" },
    { name: "Instagram", connected: true, detail: "@dra.monicachaves" },
    { name: "Formulario web", connected: true, detail: "monicachaves.derma.cr" },
    { name: "Facebook Messenger", connected: false, detail: "No conectado" },
  ],

  huli: {
    connected: true,
    lastSync: "2026-07-23 07:45",
    scope: ["Citas", "Expedientes de pacientes", "Facturación"],
  },

  assistantActivity: [
    { time: "11:06", patient: "Sofía Castro", action: "Respondió consulta sobre exposición solar" },
    { time: "10:41", patient: "Karla Vargas", action: "Confirmó especialidad y ofreció agendar cita" },
    { time: "09:13", patient: "Andrea Solís", action: "Respondió consulta sobre resequedad de piel" },
    { time: "08:05", patient: "—", action: "Envió 3 recordatorios de cita para mañana" },
  ],

  assistantRules: [
    "Escalar a un miembro del equipo si el paciente menciona dolor intenso, sangrado o fiebre.",
    "Escalar si el paciente solicita hablar directamente con la doctora.",
    "No agendar ni cancelar procedimientos quirúrgicos automáticamente.",
    "Escalar cualquier consulta fuera del horario de atención marcada como urgente.",
  ],
};
