const detailLabels = document.documentElement.lang === 'sv'
  ? ['Utmaningen', 'Så kan jag hjälpa till', 'Möjlig nytta för verksamheten']
  : ['The Challenge', 'How I Can Help', 'Potential Business Value'];
const industryGrid = document.querySelector('#industry-grid');
const iconPaths = {
  'Factory': 'M3 21V10l6 3V9l6 4V3h4l2 18zM7 17h1m4 0h1m4 0h1',
  'Shopping cart': 'M2 3h3l3 13h11l3-9H6 M10 21h.01 M18 21h.01',
  'Graduation cap': 'm2 9 10-5 10 5-10 5z M6 11v5q6 5 12 0v-5m4-2v7',
  'Monitor': 'M3 4h18v13H3z M12 17v4m-4 0h8',
  'Truck': 'M2 5h12v12H2z M14 9h4l4 4v4h-8 M18 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4 M7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4',
  'Landmark': 'm2 8 10-5 10 5z M3 21h18M4 18h16M6 9v9m6-9v9m6-9v9',
  'Building': 'M4 21V3h12v18m0-12h4v12M2 21h20M8 7h4m-4 4h4m-4 4h4m-3 6v-3h2v3',
  'Wallet or bank': 'M20 7V4H5a2 2 0 0 0 0 4h16v12H5a2 2 0 0 1-2-2V6 M21 12h-6v4h6',
  'Users': 'M15 20v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M12 7a3 3 0 1 1-6 0 3 3 0 0 1 6 0 M16 4a3 3 0 0 1 0 6m2 4a4 4 0 0 1 4 4v2',
  'Gamepad': 'M7 7h10a4 4 0 0 1 4 3l1 5a2.5 2.5 0 0 1-4 3l-3-3H9l-3 3a2.5 2.5 0 0 1-4-3l1-5a4 4 0 0 1 4-3z M8 9v5m-2.5-2.5h5m5 0h.01m3 0h.01'
};

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function industryIcon(name) {
  const namespace = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(namespace, 'svg');
  const path = document.createElementNS(namespace, 'path');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '1.65');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  path.setAttribute('d', iconPaths[name]);
  svg.append(path);
  return svg;
}

function detailBlock(title, content) {
  const block = element('div');
  block.append(element('h4', title), content);
  return block;
}

const entries = industries.map((industry, index) => {
  const id = 'industry-' + (index + 1);
  const card = element('button', '', 'industry-card');
  card.type = 'button';
  card.id = id;
  card.setAttribute('aria-labelledby', id + '-name');
  card.setAttribute('aria-describedby', id + '-challenge');
  card.setAttribute('aria-expanded', 'false');
  card.setAttribute('aria-controls', id + '-detail');

  const name = element('strong', industry.name, 'industry-name');
  name.id = id + '-name';
  const challenge = element('span', industry.challenge, 'industry-challenge');
  challenge.id = id + '-challenge';
  const indicator = element('span', '+', 'industry-indicator');
  indicator.setAttribute('aria-hidden', 'true');
  card.append(industryIcon(industry.icon), indicator, name, challenge);

  const detail = element('section', '', 'industry-detail');
  detail.id = id + '-detail';
  detail.hidden = true;
  detail.setAttribute('aria-labelledby', id + '-detail-title');
  const heading = element('h3', industry.name);
  heading.id = id + '-detail-title';
  const list = element('ul');
  industry.help.forEach(item => list.append(element('li', item)));
  const columns = element('div', '', 'industry-detail-columns');
  columns.append(
    detailBlock(detailLabels[0], element('p', industry.challenge)),
    detailBlock(detailLabels[1], list),
    detailBlock(detailLabels[2], element('p', industry.value))
  );
  detail.append(heading, columns);
  industryGrid.append(card, detail);
  return { card, detail, indicator };
});

let activeIndex = -1;

function placeDetail() {
  if (activeIndex === -1) return;
  const count = Number(getComputedStyle(industryGrid).getPropertyValue('--industry-columns'));
  const last = Math.min(Math.ceil((activeIndex + 1) / count) * count, entries.length) - 1;
  const { detail } = entries[activeIndex];
  const anchor = entries[last].card;
  if (anchor.nextElementSibling !== detail) anchor.after(detail);
}

function setExpanded(index, expanded) {
  const { card, detail, indicator } = entries[index];
  card.setAttribute('aria-expanded', String(expanded));
  detail.hidden = !expanded;
  indicator.textContent = expanded ? '−' : '+';
}

entries.forEach(({ card }, index) => {
  card.addEventListener('click', () => {
    const next = index === activeIndex ? -1 : index;
    if (activeIndex !== -1) setExpanded(activeIndex, false);
    activeIndex = next;
    if (activeIndex !== -1) {
      placeDetail();
      setExpanded(activeIndex, true);
    }
  });
});
window.addEventListener('resize', placeDetail);
