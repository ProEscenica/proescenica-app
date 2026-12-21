// ProEscénica · Worker
// - /api/editorial: lee el canal RSS público de proescenica.cl (Wix) y lo entrega como JSON a la app.
// - Todo lo demás: sirve los archivos de la app tal como antes.

const FEED = 'https://www.proescenica.cl/blog-feed.xml';
const MINUTOS_CACHE = 10;
const DIAS_VIGENCIA = 30;   // las notas de más de 30 días salen de la app
const MINIMO_NOTAS = 3;     // pero siempre quedan al menos las 3 más recientes

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === '/api/editorial') return editorial(request, ctx);
    return env.ASSETS.fetch(request);
  }
};

async function editorial(request, ctx) {
  const cache = caches.default;
  const clave = new Request(new URL('/api/editorial', request.url).toString(), { method: 'GET' });
  const guardada = await cache.match(clave);
  if (guardada) return guardada;

  let items = [];
  try {
    const r = await fetch(FEED, {
      headers: { 'User-Agent': 'ProEscenica-App/1.0 (+https://proescenica.cl)' },
      cf: { cacheTtl: MINUTOS_CACHE * 60 }
    });
    if (!r.ok) throw new Error('feed ' + r.status);
    items = leerRSS(await r.text());
  } catch (e) {
    return json({ ok: false, items: [], error: 'No se pudo leer el Editorial' }, 502, 60);
  }

  const resp = json({ ok: true, actualizado: new Date().toISOString(), items }, 200, MINUTOS_CACHE * 60);
  ctx.waitUntil(cache.put(clave, resp.clone()));
  return resp;
}

function json(data, status, segundos) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': `public, max-age=${segundos}`,
      'Access-Control-Allow-Origin': '*'
    }
  });
}

function leerRSS(xml) {
  const vistos = new Set();
  const out = [];
  for (const m of xml.matchAll(/<item\b[^>]*>([\s\S]*?)<\/item>/gi)) {
    const it = m[1];
    const t = texto(tag(it, 'title'));
    const u = texto(tag(it, 'link'));
    if (!t || !/^https?:\/\//.test(u)) continue;
    const guid = texto(tag(it, 'guid')) || u;
    if (vistos.has(guid) || vistos.has(u)) continue;
    vistos.add(guid); vistos.add(u);
    const fecha = Date.parse(texto(tag(it, 'pubDate')));
    let img = attr(it, 'enclosure', 'url') || attr(it, 'media:content', 'url') || attr(it, 'media:thumbnail', 'url') || '';
    if (img && !/^https:\/\//.test(img)) img = '';
    let b = texto(tag(it, 'description'));
    if (b.length > 220) b = b.slice(0, 217).replace(/\s+\S*$/, '') + '…';
    out.push({
      id: 'w' + hash(guid),
      t, u, b, img,
      fecha: isNaN(fecha) ? '' : new Date(fecha).toISOString(),
      autor: texto(tag(it, 'dc:creator'))
    });
  }
  out.sort((a, b) => (b.fecha || '').localeCompare(a.fecha || ''));
  const limite = Date.now() - DIAS_VIGENCIA * 864e5;
  const vigentes = out.filter((x, i) => i < MINIMO_NOTAS || (x.fecha && Date.parse(x.fecha) >= limite));
  return vigentes.slice(0, 20);
}

function tag(s, nombre) {
  const n = nombre.replace(':', '\\:');
  const m = s.match(new RegExp(`<${n}\\b[^>]*>([\\s\\S]*?)<\\/${n}>`, 'i'));
  return m ? m[1] : '';
}
function attr(s, nombre, a) {
  const n = nombre.replace(':', '\\:');
  const m = s.match(new RegExp(`<${n}\\b[^>]*\\b${a}=["']([^"']+)["']`, 'i'));
  return m ? decodificar(m[1]) : '';
}
function texto(s) {
  s = (s || '').replace(/^\s*<!\[CDATA\[/, '').replace(/\]\]>\s*$/, '');
  s = decodificar(s);
  s = s.replace(/<[^>]+>/g, ' ');
  return decodificar(s).replace(/\s+/g, ' ').trim();
}
function decodificar(s) {
  return String(s)
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d))
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&quot;/g, '"').replace(/&apos;|&#39;/g, "'")
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&');
}
function hash(s) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return (h >>> 0).toString(36);
}
