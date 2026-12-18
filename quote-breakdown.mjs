// Shared "what a surgical quote includes" table. No procedure prices.
// Visible copy cannot contain dashes. Reuses article-body table styles.
import {esc} from './editorial.mjs';

const copy = {
  en: {
    title: 'What a surgical quote includes and what is billed separately',
    intro: 'These rows separate what usually sits inside a personalized surgical quote in Cartagena from what is usually arranged and paid on its own.',
    heads: ['Item', 'Where it usually sits'],
    note: 'The exact breakdown is confirmed in writing after your medical valuation. Every surgical plan is individual, so this table is a usual pattern, not a promise that a line is included.',
    warnTitle: 'Warning signs: when a quote that looks too low can be risky',
    warnIntro: 'A lower figure is not a problem by itself. It deserves a closer look when the quote leaves out the details that keep a surgery safe.',
    flags: [
      'A fixed price is given before any medical evaluation.',
      'The clinic and the operating room are not named, or their authorization is unclear.',
      'No one confirms who the anesthesiologist will be.',
      'Important items, such as clinic fees or implants, are left out and appear only later.',
      'There is no structured plan for postoperative visits with the surgeon.',
    ],
    rows: [
      ['Surgical team fees', 'In the personalized quote.', ''],
      ['Anesthesiologist', 'In the personalized quote.', 'The written quote names who provides the anesthesia.'],
      ['Accredited clinic and operating room', 'In the personalized quote.', 'Surgery with this practice is at {clinic}. Ask any quote for the facility name and whether that operating room is currently authorized for surgery.'],
      ['Preoperative medical clearance and lab tests', 'Confirmed in writing.', 'Do not assume clearance and lab tests are included until you see them listed.'],
      ['Implants or specialized supplies, when the plan uses them', 'Confirmed in writing.', 'Some plans name them inside the figure and some list them apart.'],
      ['Postoperative visits with the surgeon', 'Confirmed in writing.', 'The quote states how many visits take place while you are in Cartagena.'],
      ['Compression garments and postoperative care items', 'Often separate.', 'The quote says whether any garment or care item is included.'],
      ['Prescribed medications', 'Often separate.', 'The quote says which medications are provided for the first days.'],
      ['Lymphatic drainage massages', 'Separate.', 'Only when the surgeon prescribes them.'],
      ['Flights, lodging, and a {house} for patients who travel', 'Separate.', 'Travel and the recovery house are arranged apart from the surgical quote.'],
    ],
    clinic: 'CAPRI Clinic',
    house: 'recovery house',
  },
  es: {
    title: 'Qué incluye una cotización quirúrgica y qué se paga aparte',
    intro: 'Estas filas separan lo que suele entrar en una cotización quirúrgica personalizada en Cartagena de lo que normalmente se organiza y se paga por separado.',
    heads: ['Concepto', 'Dónde suele quedar'],
    note: 'El desglose exacto se confirma por escrito después de la valoración médica. Cada plan quirúrgico es individual, así que esta tabla describe un patrón habitual y no promete que un renglón esté incluido.',
    warnTitle: 'Señales de alerta: cuándo desconfiar de una cotización demasiado baja',
    warnIntro: 'Una cifra más baja no es un problema por sí sola. Conviene mirarla con más calma cuando omite los datos que cuidan la seguridad de la cirugía.',
    flags: [
      'Te ofrecen un precio fijo antes de cualquier valoración médica.',
      'No nombran la clínica ni el quirófano, o no aclaran si están habilitados.',
      'Nadie confirma quién será el anestesiólogo.',
      'Renglones importantes, como los honorarios de la clínica o los implantes, se omiten y aparecen solo más adelante.',
      'No hay un plan estructurado de controles postoperatorios con el cirujano.',
    ],
    rows: [
      ['Honorarios del equipo quirúrgico', 'En la cotización personalizada.', ''],
      ['Anestesiólogo', 'En la cotización personalizada.', 'La cotización escrita dice quién pone la anestesia.'],
      ['Clínica acreditada y quirófano', 'En la cotización personalizada.', 'En este consultorio la cirugía es en {clinic}. En cualquier cotización, pide el nombre de la clínica y si ese quirófano está habilitado hoy.'],
      ['Valoración médica preoperatoria y exámenes de laboratorio', 'Se confirma por escrito.', 'No des por incluidos la valoración previa ni los exámenes hasta verlos en la lista.'],
      ['Implantes o insumos especializados, cuando el plan los usa', 'Se confirma por escrito.', 'Algunos planes los nombran dentro de la cifra y otros los listan aparte.'],
      ['Controles postoperatorios con el cirujano', 'Se confirma por escrito.', 'La cotización dice cuántos controles hay mientras estás en Cartagena.'],
      ['Faja de compresión y elementos de cuidado postoperatorio', 'Con frecuencia, aparte.', 'La cotización escrita dice si alguno está incluido.'],
      ['Medicamentos formulados', 'Con frecuencia, aparte.', 'La cotización escrita dice qué se entrega los primeros días.'],
      ['Masajes de drenaje linfático', 'Aparte.', 'Solo si el cirujano los indica.'],
      ['Tiquetes, alojamiento y {house} para quien viaja', 'Aparte.', 'El viaje y la casa de recuperación se organizan fuera de la cotización quirúrgica.'],
    ],
    clinic: 'Clínica CAPRI',
    house: 'casa de recuperación',
  },
};

function rich(text, links) {
  return esc(text).replaceAll('{clinic}', links.clinic).replaceAll('{house}', links.house);
}

export function quoteBreakdown(lang, {level = 2} = {}) {
  const c = copy[lang];
  if (!c) throw new Error('quote breakdown language');
  const H = level === 2 ? 'h2' : 'h3';
  const links = {
    clinic: `<a href="/${lang}/capri-clinic/">${esc(c.clinic)}</a>`,
    house: `<a href="/${lang}/recovery-house-cartagena/">${esc(c.house)}</a>`,
  };
  const cell = 'padding:8px 10px;border-bottom:1px solid var(--line);text-align:left;vertical-align:top;overflow-wrap:break-word';
  const head = `<tr>${c.heads.map(h => `<th scope="col" class="small-label" style="${cell}">${esc(h)}</th>`).join('')}</tr>`;
  const rows = c.rows.map(([item, lead, rest]) => `<tr><th scope="row" style="${cell}">${rich(item, links)}</th><td style="${cell}"><em>${esc(lead)}</em>${rest ? ` ${rich(rest, links)}` : ''}</td></tr>`).join('');
  const flags = c.flags.map(f => `<li>${esc(f)}</li>`).join('');
  const html = `<${H} id="quote-breakdown">${esc(c.title)}</${H}><div class="article-body"><p>${esc(c.intro)}</p><div class="table-scroll" tabindex="0"><table aria-labelledby="quote-breakdown"><colgroup><col style="width:46%"><col style="width:54%"></colgroup><thead>${head}</thead><tbody>${rows}</tbody></table></div><p class="note">${esc(c.note)}</p><h3>${esc(c.warnTitle)}</h3><p>${esc(c.warnIntro)}</p><ul class="question-list">${flags}</ul></div>`;
  const visible = html.replace(/<[^>]+>/g, ' ');
  if (/[-–—]/.test(visible)) throw new Error('quote breakdown contains a dash');
  if (/certificado|board-certified|asistente virtual|virtual assistant|consulta gratis/i.test(visible)) throw new Error('quote breakdown contains a banned phrase');
  if (/\$|\bUSD\b|\bCOP\b/.test(visible)) throw new Error('quote breakdown contains a price');
  return html;
}
