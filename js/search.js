/* Static prototype search. Supply real event records through window.furMeetEvents. */
(function () {
  const form = document.getElementById('EventQuickSearch');
  if (!form) return;
  const events = Array.isArray(window.furMeetEvents) ? window.furMeetEvents : [];
  const results = document.getElementById('results');
  const status = document.getElementById('search-status');
  const upcoming = document.getElementById('upcoming');
  const norm = value => String(value || '').trim().toLowerCase();
  const coords = e => Number.isFinite(e.latitude) && Number.isFinite(e.longitude);
  function prefersMiles() {
    try {
      const system = Intl.DateTimeFormat().resolvedOptions().locale;
      const language = navigator.language || system;
      for (const tag of [language, system]) {
        const preference = tag.match(/-ms-(metric|ussystem|uksystem)\b/i);
        if (preference) return preference[1].toLowerCase() !== 'metric';
      }
      const locale = new Intl.Locale(language);
      const region = locale.region || new Intl.Locale(system).region || locale.maximize().region;
      return ['US', 'GB', 'LR', 'MM'].includes(region);
    } catch {
      return false;
    }
  }
  const useMiles = prefersMiles();
  const distance = form.elements.namedItem('distance');
  for (const option of distance.options) {
    if (option.value !== '0') {
      option.textContent = option.value + (useMiles ? ' miles' : ' km');
    }
  }
  const earthRadius = useMiles ? 3958.8 : 6371;
  function distanceBetween(a,b) {
    const rad = n => n * Math.PI / 180;
    const x = Math.sin(rad(b.latitude-a.latitude)/2)**2 +
      Math.cos(rad(a.latitude))*Math.cos(rad(b.latitude))*Math.sin(rad(b.longitude-a.longitude)/2)**2;
    return earthRadius * 2 * Math.asin(Math.sqrt(Math.min(1,x)));
  }
  function render(list, target) {
    target.replaceChildren();
    list.forEach(e => {
      const li = document.createElement('li');
      li.textContent = [e.title, e.town, e.state, e.country].filter(Boolean).join(' — ');
      target.appendChild(li);
    });
  }
  const future = events.filter(e => Date.parse(e.date) >= Date.now()).sort((a,b)=>Date.parse(a.date)-Date.parse(b.date));
  render(future.slice(0,5), upcoming);
  document.getElementById('view-upcoming').addEventListener('click', () => render(future, upcoming));
  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    const d = new FormData(form), q = norm(d.get('location'));
    const region = norm(d.get('region')), country = norm(d.get('country')), state = norm(d.get('state'));
    const radius = Number(d.get('distance'));
    const fields = e => [e.zip,e.areaCode,e.town,e.state,e.country,e.region].map(norm);
    const exact = events.filter(e => coords(e) && fields(e).includes(q));
    const origin = exact.length && exact.every(e => e.latitude === exact[0].latitude && e.longitude === exact[0].longitude) ? exact[0] : null;
    if (!events.length) { render([],results); status.textContent = 'No event data is connected yet.'; return; }
    if (radius && !origin) { render([],results); status.textContent = 'Distance needs an unambiguous location with coordinates. Try a specific ZIP or choose Any distance.'; return; }
    const tags = ['fursuit','convention','Free','FamilyFriendly','Adult'].filter(k=>d.has(k));
    const matches = events.filter(e =>
      (!region || norm(e.region) === region) &&
      (!country || norm(e.country).includes(country)) &&
      (!state || norm(e.state).includes(state)) &&
      (radius ? coords(e) && distanceBetween(origin, e) <= radius : !q || fields(e).some(v=>v.includes(q))) &&
      tags.every(k=>Array.isArray(e.tags) && e.tags.includes(k)));
    render(matches,results);
    status.textContent = matches.length + ' matching FurMeet(s).';
  });
}());
