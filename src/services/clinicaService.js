import { httpRequest } from './httpClient.js';

export const getRegistros = (modulo) => httpRequest(`/${modulo}`);
export const createRegistro = (modulo, data) => httpRequest(`/${modulo}`, { method: 'POST', body: JSON.stringify(data) });
export const updateRegistro = (modulo, id, data) => httpRequest(`/${modulo}/${id}`, { method: 'PUT', body: JSON.stringify(data) });
export const deleteRegistro = (modulo, id) => httpRequest(`/${modulo}/${id}`, { method: 'DELETE' });