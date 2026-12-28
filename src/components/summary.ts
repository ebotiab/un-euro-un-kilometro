import { progress, type Campaign } from '../lib/campaign.ts';
import { byId } from '../lib/dom.ts';
import { euros, longDate } from '../lib/format.ts';

export function renderSummary(campaign: Campaign): void {
  const { goal, raised, donors, updatedAt, news } = campaign;
  const missing = goal - raised;

  byId('raised').textContent = euros(raised);
  byId('goal').textContent = `recaudados de ${euros(goal)}`;
  const bar = byId<HTMLProgressElement>('progress');
  bar.max = 1;
  bar.value = progress(campaign);
  bar.textContent = `${Math.round(progress(campaign) * 100)} %`;

  byId('status').textContent =
    raised === 0
      ? 'La ambulancia espera en Barcelona. El primer donativo la pone en marcha.'
      : [
          donors > 0 &&
            `${donors.toLocaleString('es-ES')} ${donors === 1 ? 'donante' : 'donantes'}.`,
          missing > 0 ? `Faltan ${euros(missing)}.` : '¡Objetivo cumplido!',
        ]
          .filter(Boolean)
          .join(' ');

  if (updatedAt) byId('updated').textContent = `Actualizado el ${longDate(updatedAt)}.`;
  if (news) {
    byId('news-text').textContent = news;
    byId('news').hidden = false;
  }
}
