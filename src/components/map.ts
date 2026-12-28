import map from '../data/map.json';

const SVG = 'http://www.w3.org/2000/svg';
const BOUNDS = { left: -1138, right: 1989, top: -1128, bottom: 864 };
const SMALL_SCREEN = 600;

type Attributes = Record<string, string | number>;

function shape(tag: string, attributes: Attributes, text = ''): SVGElement {
  const node = document.createElementNS(SVG, tag);
  for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, String(value));
  node.textContent = text;
  return node;
}

function ambulance(x: number, y: number, scale: number): SVGElement {
  const group = shape('g', { transform: `translate(${x} ${y}) scale(${scale})` });
  group.append(
    shape('ellipse', { cy: 2, rx: 46, ry: 5, fill: '#0006' }),
    shape('path', {
      d: 'M-44-6v-40q0-6 6-6h52q6 0 10 5l12 17 7 4q3 2 3 6v14z',
      fill: '#f4c534',
    }),
    shape('path', { d: 'M-44-6v-8h90v8z', fill: '#b98a12' }),
    shape('path', { d: 'M14-46h2q3 0 5 3l9 14H14z', fill: '#1c3550' }),
    shape('path', { d: 'M-44-26h58v6h-58z', fill: '#e2483d' }),
    shape('path', {
      d: 'M-17-45v16M-24-41l14 8M-24-33l14-8',
      stroke: '#1f5fa8',
      'stroke-width': 4.5,
    }),
    shape('path', { d: 'M-6-57h16v5H-6z', fill: '#4aa3ff' }),
  );
  for (const cx of [-25, 25])
    group.append(
      shape('circle', { cx, cy: -6, r: 9, fill: '#0b1219' }),
      shape('circle', { cx, cy: -6, r: 4, fill: '#b9c5d0' }),
    );
  return group;
}

export interface RouteMap {
  /** Marca en blanco hasta dónde llegaría la ambulancia con un donativo más. */
  preview: (fraction: number) => void;
}

/** Dibuja la ruta: en dorado lo ya recaudado, con la ambulancia en la punta. */
export function createRouteMap(container: HTMLElement, done: number): RouteMap {
  const svg = shape('svg', {
    role: 'img',
    'aria-label': 'Mapa de la ruta de Barcelona a la frontera de Ucrania',
  });
  container.append(svg);
  let next = done;

  function draw(): void {
    const { clientWidth: width, clientHeight: height } = container;
    if (!width || !height) return;

    const small = width < SMALL_SCREEN;
    const margin = small ? 34 : 64;
    const scale = Math.min(
      (width - 2 * margin) / (BOUNDS.right - BOUNDS.left),
      (height - 110) / (BOUNDS.bottom - BOUNDS.top),
    );
    const px = (pixels: number): number => pixels / scale;
    const [w, h] = [px(width), px(height)];
    const x = (BOUNDS.left + BOUNDS.right - w) / 2;
    const y = (BOUNDS.top + BOUNDS.bottom - h) / 2;
    svg.setAttribute('viewBox', `${x} ${y} ${w} ${h}`);

    const border = { stroke: '#121d28', 'stroke-width': px(1.2) };
    const line = (stroke: string, thickness: number, extra: Attributes = {}): SVGPathElement =>
      shape('path', {
        d: map.route,
        fill: 'none',
        stroke,
        'stroke-width': px(thickness),
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
        ...extra,
      }) as SVGPathElement;

    const route = line('#8fa3b6', 3, { 'stroke-dasharray': `${px(1)} ${px(8)}` });
    svg.replaceChildren(
      shape('path', { d: map.land, fill: '#24364a', ...border }),
      shape('path', { d: map.ukraine, fill: '#2f5f94', ...border }),
      route,
    );

    const length = route.getTotalLength();
    const upTo = (fraction: number): Attributes => ({
      'stroke-dasharray': `${fraction * length} ${2 * length}`,
    });
    if (next > done) svg.append(line('#f6f1e7', 5, upTo(next)));
    if (done > 0) svg.append(line('#e0b167', 6, upTo(done)));

    for (const { name, at, anchor, offset } of map.cities) {
      const [cx = 0, cy = 0] = at;
      const [dx = 0, dy = 0] = offset;
      svg.append(
        shape('circle', { cx, cy, r: px(5), fill: '#f6f1e7' }),
        shape(
          'text',
          {
            x: cx + px(dx),
            y: cy + px(dy),
            'text-anchor': anchor,
            'font-size': px(small ? 13 : 15),
            'font-weight': 700,
            fill: '#f6f1e7',
            stroke: '#121d28',
            'stroke-width': px(4),
            'paint-order': 'stroke',
          },
          name,
        ),
      );
    }

    const tip = route.getPointAtLength(done * length);
    svg.append(ambulance(tip.x, tip.y - px(6), px(small ? 0.62 : 0.85)));
  }

  new ResizeObserver(draw).observe(container);
  return {
    preview(fraction) {
      next = Math.min(1, fraction);
      draw();
    },
  };
}
