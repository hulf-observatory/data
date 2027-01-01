// Shared by the Data sources page (index.html) and the download form (request/): the list of layers.
// layers.json is the map catalogue; sources.json (made by contribute-api/tools/make_data_catalogue.py) says for
// each layer "download" (a link is emailed at once), "request" (sent after approval) or "listed" (source only,
// no button), and adds the rows that are not map layers. No file address is in either: the links are made on the server.
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const MAIL = 'hulf.observatory@gmail.com';
// The filter buttons: a few broad themes. The list itself keeps the finer headings.
const THEMES = [['Boundaries', ['boundaries', 'old_boundaries', 'constituency']], ['Transport', ['public_transport', 'road_rail']],
  ['Amenities', ['amenities', 'open_spaces', 'waste', 'housing', 'risk_resilience', 'heritage']], ['Water and terrain', ['water', 'basins', 'drainage', 'elevation']],
  ['Built-up', ['builtup']], ['Land use', ['landuse']], ['Old maps', ['archive_maps', 'archive_imagery', 'toposheets']],
  ['Atlases', ['x_atlas']], ['Live data', ['x_live']], ['Community', ['x_comm']]];
async function loadLayers() {
  const get = async (f) => (await fetch(f, { cache: 'no-cache' })).json();
  const [d, s] = await Promise.all([get('layers.json'), get('sources.json')]);
  const gt = Object.fromEntries(d.groups.map(g => [g.id, g]));
  const grp = (l) => ({ groupTitle: l.groupTitle || (gt[l.group] || {}).title || l.group, groupOrder: l.groupOrder || (gt[l.group] || {}).order || 99 });
  const layers = d.layers.filter(l => l.display !== false).map(l => ({
    id: l.id, title: l.title, group: l.group, ...grp(l), source_name: l.source_name, source_url: l.source_url,
    licence: (l.licence || '').trim(), description: l.description, attribution: l.attribution }));
  const extra = s.extra.map(l => ({ ...l, ...grp(l) }));
  const all = [...layers, ...extra].map(l => ({ ...l, act: s.acts[l.id] || 'request' }));
  return { layers: all, groups: d.groups };
}
