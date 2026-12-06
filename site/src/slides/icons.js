// Значки слайдов для списка в правом верхнем углу: контурные, 24×24, цвет берут у текста.
const I = {
  title: '<path d="M3 19l6-10 4 6 2.5-3.5L21 19z"/><circle cx="17.5" cy="5.8" r="1.8"/>',
  storm: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
  gis: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 12l9 5 9-5"/><path d="M3 16l9 5 9-5"/>',
  goals: '<path d="M6 21V4"/><path d="M6 4h11l-2 4 2 4H6"/>',
  resources: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1"/>',
  types: '<rect x="9" y="3" width="6" height="5"/><rect x="3" y="16" width="6" height="5"/><rect x="15" y="16" width="6" height="5"/><path d="M12 8v4M6 16v-4h12v4"/>',
  'c-stump': '<path d="M12 3l6 8h-3l4 6H5l4-6H6z"/><path d="M12 17v4"/>',
  'c-drop': '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',
  'c-carpet': '<path d="M12 21V8"/><path d="M12 8c-3 0-4-2-4-4 3 0 4 2 4 4zM12 8c3 0 4-2 4-4-3 0-4 2-4 4zM12 14c-3 0-4-2-4-4 3 0 4 2 4 4zM12 14c3 0 4-2 4-4-3 0-4 2-4 4z"/>',
  'c-mine': '<path d="M4 20L15 9"/><path d="M6 8c3-3 8-3 11 0s3 8 0 11"/>',
  core: '<path d="M3 6c4-2 6 2 9 0s6-2 9 0M3 12c4-2 6 2 9 0s6-2 9 0M3 18c4-2 6 2 9 0s6-2 9 0"/>',
  futures: '<path d="M12 21v-8"/><path d="M12 13c0-4-6-3-6-9M12 13c0-4 6-3 6-9"/><path d="M4 6l2-2 2 2M16 6l2-2 2 2"/>',
  assess: '<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l6 6"/>',
  groups: '<circle cx="12" cy="13" r="8"/><path d="M12 13V8M9 2h6"/>',
  test: '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 12.5l3 3 5-6"/>',
  marks: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
  finale: '<path d="M12 21v-9"/><path d="M12 15c-5 0-7-3-7-7 5 0 7 3 7 7zM12 12c0-4 3-6 7-6 0 4-3 6-7 6z"/>',
}
const svg = (body) => `<svg viewBox="0 0 24 24" aria-hidden="true">${body}</svg>`

/** Значок слайда по его id; для незнакомого id — точка. */
export const slideIcon = (id) => svg(I[id] ?? '<circle cx="12" cy="12" r="3"/>')
/** Значок кнопки списка. */
export const listIcon = svg('<path d="M4 6h16M4 12h16M4 18h10"/>')
export const chevron = svg('<path d="M6 9l6 6 6-6"/>')
