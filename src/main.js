import './style.css';
import { MODULOS_CONFIG } from './models/clinicaConfig.js';
import { getRegistros, createRegistro, updateRegistro, deleteRegistro } from './services/clinicaService.js';
import { setStatus, renderFormFields, renderStats, renderTable, fillForm, openDetailModal, closeDetailModal } from './ui/clinicaUI.js';

const moduleTabs = document.getElementById('moduleTabs');
const statsGrid = document.getElementById('statsGrid');
const searchInput = document.getElementById('searchInput');
const apiStatus = document.getElementById('apiStatus');
const dynamicForm = document.getElementById('dynamicForm');
const formFieldsContainer = document.getElementById('formFieldsContainer');
const formTitle = document.getElementById('formTitle');
const tableTitle = document.getElementById('tableTitle');
const tableHead = document.getElementById('tableHead');
const tableBody = document.getElementById('tableBody');
const cancelEditButton = document.getElementById('cancelEdit');
const closeModalButton = document.getElementById('closeModal');

let moduloActual = 'pacientes';
let registros = [];
let editId = null;

function configurarVistaModulo() {
  const config = MODULOS_CONFIG[moduloActual];
  editId = null;
  formTitle.textContent = `Registrar ${config.singular}`;
  tableTitle.textContent = config.titulo;
  cancelEditButton.classList.add('hidden');
  renderFormFields(config, formFieldsContainer);
}

async function cargarDatos() {
  try {
    setStatus('Sincronizando...', apiStatus, false);
    registros = await getRegistros(moduloActual);
    setStatus('API + Supabase Conectados', apiStatus, true);
    renderApp();
  } catch (error) {
    setStatus('API Desconectada', apiStatus, false);
    tableBody.innerHTML = `<tr><td colspan="8" class="empty-message">Error al conectar con la API: ${error.message}</td></tr>`;
  }
}

function renderApp() {
  const config = MODULOS_CONFIG[moduloActual];
  const query = searchInput.value.trim().toLowerCase();
  const filtrados = registros.filter((item) =>
    Object.values(item).join(' ').toLowerCase().includes(query)
  );
  renderStats(moduloActual, filtrados, statsGrid);
  renderTable(config, filtrados, tableHead, tableBody);
}

// Cambio de pestañas entre los 5 módulos
moduleTabs.addEventListener('click', (e) => {
  const btn = e.target.closest('.tab-btn');
  if (!btn) return;
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  moduloActual = btn.dataset.module;
  searchInput.value = '';
  configurarVistaModulo();
  cargarDatos();
});

searchInput.addEventListener('input', renderApp);
document.getElementById('resetFilters').addEventListener('click', () => {
  searchInput.value = '';
  renderApp();
});

// Guardar o actualizar en Supabase vía API
dynamicForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const config = MODULOS_CONFIG[moduloActual];
  const formData = new FormData(dynamicForm);
  const payload = {};

  config.campos.forEach(campo => {
    const val = formData.get(campo.name);
    payload[campo.name] = campo.type === 'number' ? Number(val) : String(val).trim();
  });

  if (editId) {
    await updateRegistro(moduloActual, editId, payload);
  } else {
    await createRegistro(moduloActual, payload);
  }

  dynamicForm.reset();
  editId = null;
  formTitle.textContent = `Registrar ${config.singular}`;
  cancelEditButton.classList.add('hidden');
  await cargarDatos();
});

// Acciones de tabla: Ver, Editar, Eliminar
tableBody.addEventListener('click', async (e) => {
  const btn = e.target.closest('button[data-action]');
  if (!btn) return;
  const id = Number(btn.dataset.id);
  const action = btn.dataset.action;
  const config = MODULOS_CONFIG[moduloActual];
  const item = registros.find(r => r.id === id);
  if (!item) return;

  if (action === 'view') return openDetailModal(config, item);

  if (action === 'edit') {
    editId = id;
    formTitle.textContent = `Editar ${config.singular} #${id}`;
    cancelEditButton.classList.remove('hidden');
    fillForm(dynamicForm, config, item);
    return;
  }

  if (action === 'delete' && window.confirm(`¿Eliminar el registro #${id} de Supabase?`)) {
    await deleteRegistro(moduloActual, id);
    await cargarDatos();
  }
});

cancelEditButton.addEventListener('click', () => {
  const config = MODULOS_CONFIG[moduloActual];
  editId = null;
  formTitle.textContent = `Registrar ${config.singular}`;
  dynamicForm.reset();
  cancelEditButton.classList.add('hidden');
});

closeModalButton.addEventListener('click', closeDetailModal);
document.getElementById('detailModal').addEventListener('click', (e) => {
  if (e.target.id === 'detailModal') closeDetailModal();
});

configurarVistaModulo();
cargarDatos();

// --- LÓGICA DE INSTALACIÓN PWA ---
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch((err) => {
      console.error('Error registrando Service Worker:', err);
    });
  });
}

let deferredPrompt;
const installAppBtn = document.getElementById('installAppBtn');

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  installAppBtn.classList.remove('hidden');
});

installAppBtn.addEventListener('click', async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  const { outcome } = await deferredPrompt.userChoice;
  if (outcome === 'accepted') {
    installAppBtn.classList.add('hidden');
  }
  deferredPrompt = null;
});

window.addEventListener('appinstalled', () => {
  installAppBtn.classList.add('hidden');
  deferredPrompt = null;
});