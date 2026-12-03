export function setStatus(text, el, isOnline = false) {
  el.textContent = text;
  const dot = el.parentElement.querySelector('.status-dot');
  dot.classList.toggle('online', isOnline);
}

export function renderFormFields(config, container) {
  container.innerHTML = config.campos.map((campo) => {
    if (campo.type === 'select') {
      const optionsHtml = campo.options.map(opt => `<option value="${opt}">${opt}</option>`).join('');
      return `
        <label>${campo.label}
          <select name="${campo.name}">${optionsHtml}</select>
        </label>
      `;
    }
    return `
      <label>${campo.label}
        <input 
          type="${campo.type}" 
          name="${campo.name}" 
          ${campo.step ? `step="${campo.step}"` : ''} 
          ${campo.required ? 'required' : ''} 
        />
      </label>
    `;
  }).join('');
}

export function renderStats(modulo, lista, container) {
  const total = lista.length;
  let card2 = { label: 'Activos', val: total, sub: 'En sistema' };
  let card3 = { label: 'Base de Datos', val: 'Supabase', sub: 'Sincronizado' };
  let card4 = { label: 'Módulo', val: modulo.toUpperCase(), sub: 'Operativo' };

  if (modulo === 'pacientes') {
    const asegurados = lista.filter(p => p.seguro !== 'Particular').length;
    const enEspera = lista.filter(p => p.estado_atencion === 'En espera').length;
    card2 = { label: 'Con Seguro', val: asegurados, sub: 'Cobertura activa' };
    card3 = { label: 'En Espera', val: enEspera, sub: 'Pendientes de triaje' };
  } else if (modulo === 'citas') {
    const confirmadas = lista.filter(c => c.estado === 'Confirmada').length;
    card2 = { label: 'Confirmadas', val: confirmadas, sub: 'Listas para atención' };
  } else if (modulo === 'facturacion') {
    const ingresos = lista.reduce((acc, f) => acc + Number(f.monto || 0), 0);
    card2 = { label: 'Total Facturado', val: `S/. ${ingresos.toFixed(2)}`, sub: 'Ingresos acumulados' };
  } else if (modulo === 'inventario') {
    const unidades = lista.reduce((acc, i) => acc + Number(i.stock || 0), 0);
    const valor = lista.reduce((acc, i) => acc + (Number(i.stock || 0) * Number(i.costo_unitario || 0)), 0);
    card2 = { label: 'Unidades en Stock', val: unidades, sub: 'Insumos disponibles' };
    card3 = { label: 'Valor Almacén', val: `S/. ${valor.toFixed(2)}`, sub: 'Costo inventariado' };
  }

  container.innerHTML = `
    <article class="stat-card"><span>Total Registros</span><strong>${total}</strong><small>En ${modulo}</small></article>
    <article class="stat-card"><span>${card2.label}</span><strong>${card2.val}</strong><small>${card2.sub}</small></article>
    <article class="stat-card"><span>${card3.label}</span><strong>${card3.val}</strong><small>${card3.sub}</small></article>
    <article class="stat-card"><span>${card4.label}</span><strong>${card4.val}</strong><small>${card4.sub}</small></article>
  `;
}

export function renderTable(config, lista, thead, tbody) {
  thead.innerHTML = `
    <tr>
      ${config.columnas.map(col => `<th>${col.label}</th>`).join('')}
      <th>ACCIONES</th>
    </tr>
  `;

  if (!lista.length) {
    tbody.innerHTML = `<tr><td colspan="${config.columnas.length + 1}" class="empty-message">No hay registros en este módulo.</td></tr>`;
    return;
  }

  tbody.innerHTML = lista.map((item) => `
    <tr>
      ${config.columnas.map(col => `<td>${item[col.key] ?? '-'}</td>`).join('')}
      <td class="actions-cell">
        <button class="btn-view" data-action="view" data-id="${item.id}">Ver</button>
        <button class="btn-edit" data-action="edit" data-id="${item.id}">Editar</button>
        <button class="btn-delete" data-action="delete" data-id="${item.id}">Eliminar</button>
      </td>
    </tr>
  `).join('');
}

export function fillForm(form, config, item) {
  config.campos.forEach(campo => {
    const input = form.elements.namedItem(campo.name);
    if (input) input.value = item[campo.name] ?? '';
  });
}

export function openDetailModal(config, item) {
  const modal = document.getElementById('detailModal');
  document.getElementById('modalBody').innerHTML = config.columnas.map(col => `
    <p><strong>${col.label}:</strong> ${item[col.key] ?? '-'}</p>
  `).join('');
  modal.classList.remove('hidden');
}

export function closeDetailModal() {
  document.getElementById('detailModal').classList.add('hidden');
}