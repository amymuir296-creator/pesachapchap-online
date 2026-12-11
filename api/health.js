import { getHealthInfo } from '../server/daraja.js';
import { handleRequestGuard } from './_utils.js';

export default function handler(req, res) {
  if (handleRequestGuard(req, res, 'GET')) return;
  res.status(200).json(getHealthInfo());
}
