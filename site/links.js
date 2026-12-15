function icon(name) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 32 32');
  svg.setAttribute('aria-hidden', 'true');
  const use = document.createElementNS(ns, 'use');
  use.setAttribute('href', '#' + name);
  svg.append(use);
  return svg;
}

const list = document.querySelector('ul');
try {
  const response = await fetch(new URL('./links.json', import.meta.url), { cache: 'no-cache' });
  if (!response.ok) throw new Error(response.status);
  for (const { label, detail, url, icon: service } of await response.json()) {
    const item = document.createElement('li');
    const link = document.createElement('a');
    link.href = url;
    const title = document.createElement('span');
    title.textContent = label;
    if (detail) {
      const description = document.createElement('small');
      description.textContent = detail;
      title.append(description);
    }
    link.append(icon(service), title, icon('arrow'));
    item.append(link);
    list.append(item);
  }
} catch (error) {
  console.error(error);
  list.replaceWith('링크를 불러오지 못했습니다. 페이지를 새로고침해 주세요.');
}
