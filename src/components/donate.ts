import { suggestedAmounts } from '../data/content.ts';
import { byId, el } from '../lib/dom.ts';
import { euros } from '../lib/format.ts';
import { costAfterDeduction } from '../lib/tax.ts';

const DEFAULT_AMOUNT = 50;

/** Botones de importe. Avisa del importe elegido para enseñarlo en el mapa. */
export function setupAmounts(onChange: (amount: number) => void): void {
  const buttons = suggestedAmounts.map((amount) => {
    const button = el('button', { type: 'button' }, euros(amount));
    button.addEventListener('click', () => select(amount));
    return { amount, button };
  });
  byId('amounts').append(...buttons.map(({ button }) => button));

  function select(selected: number): void {
    for (const { amount, button } of buttons)
      button.setAttribute('aria-pressed', String(amount === selected));
    byId('amount-result').textContent =
      `${euros(selected)} son ${selected} km. Si desgravas el 80\u00a0%, te cuestan ${euros(costAfterDeduction(selected))}.`;
    onChange(selected);
  }
  select(DEFAULT_AMOUNT);
}

export function setupCopyButtons(): void {
  for (const button of document.querySelectorAll<HTMLButtonElement>('[data-copy]')) {
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(button.dataset.copy ?? '');
        button.textContent = 'Copiado';
      } catch {
        button.textContent = 'Cópialo a mano';
      }
      setTimeout(() => (button.textContent = 'Copiar'), 2500);
    });
  }
}

export function setupShare(url: string): void {
  const text = `Llevamos una ambulancia a la frontera de Ucrania con la Fundación Near You. Un euro, un kilómetro. ¿Cuántos te apuntas? ${url}`;
  for (const link of document.querySelectorAll<HTMLAnchorElement>('[data-share]'))
    link.href = `https://wa.me/?text=${encodeURIComponent(text)}`;
}

/** En el móvil, el botón fijo solo aparece cuando no se ve otro modo de donar. */
export function setupStickyButton(): void {
  const sticky = byId('sticky-donate');
  const visible = new Set<Element>();
  const observer = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting) visible.add(target);
      else visible.delete(target);
    }
    sticky.hidden = visible.size > 0;
  });
  observer.observe(byId('card-donate'));
  observer.observe(byId('donar'));
}

/** El aviso de fin de año solo tiene sentido hasta el 31 de diciembre de 2026. */
export function renderTaxDeadline(now: Date): void {
  byId('tax-deadline').hidden = now >= new Date(2027, 0, 1);
}
