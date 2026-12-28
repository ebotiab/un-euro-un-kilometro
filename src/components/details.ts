import { expenses, volunteers } from '../data/content.ts';
import { byId, el } from '../lib/dom.ts';
import { euros } from '../lib/format.ts';

export function renderExpenses(): void {
  const max = Math.max(...expenses.map(({ amount }) => amount));
  byId('expenses').append(
    ...expenses.map(({ label, amount, pending }) =>
      el(
        'li',
        pending ? { class: 'pending' } : {},
        el('span', {}, label),
        el('strong', {}, pending ? `hasta ${euros(amount)}` : euros(amount)),
        el('meter', { max: String(max), value: String(amount), 'aria-hidden': 'true' }),
      ),
    ),
  );
}

export function renderVolunteers(): void {
  byId('volunteers').append(
    ...volunteers.map(({ name, role, photo }) =>
      el(
        'li',
        {},
        photo
          ? el('img', {
              src: `./voluntarios/${photo}`,
              alt: '',
              width: '320',
              height: '320',
              loading: 'lazy',
            })
          : el('span', { class: 'initial', 'aria-hidden': 'true' }, name.charAt(0)),
        el('strong', {}, name),
        el('span', {}, role),
      ),
    ),
  );
}
