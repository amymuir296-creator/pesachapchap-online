import { getHealthInfo } from '../../server/daraja.js';
import { guardMethod, jsonResponse } from './_utils.js';

export async function handler(event) {
  const guard = guardMethod(event, 'GET');
  if (guard) return guard;
  return jsonResponse(200, getHealthInfo());
}
