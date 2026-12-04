// Модель цены, выученная на рынке (tests/tools/market_train.mjs -> ui/data/model.json).
// По каждому классу вещей: какие свойства и насколько поднимают цену (log-линейная модель), плюс параметры умного поиска.
// Чистые функции: на вход предмет (разобранный ядром EE2) и его фильтры, на выход цена в возвышениях.

/** Группа модели: уник — по имени, остальное — по классу трейда. */
export function groupOf(item, tradeCategory) {
  if (item.rarity === "Unique") return "u:" + item.info.refName;
  return tradeCategory || null;
}

/** Значения свойств предмета так же, как их видел обучатель: по всем наборам фильтров, первое попадание. */
export function statValues(presets) {
  const out = new Map();
  for (const p of presets?.presets || []) for (const f of p.stats) {
    if (!f.statRef || out.has(f.statRef)) continue;
    const v = f.roll?.value ?? f.option?.value;
    if (typeof v === "number") out.set(f.statRef, v);
  }
  return out;
}

/** Цена по модели группы (null — модели нет). */
export function predict(groupModel, item, values) {
  if (!groupModel?.w?.length) return null;
  const { feats, scale, w } = groupModel;
  const x = [1, ...feats.map((ref) => Math.min(2, (values.get(ref) || 0) / (scale[ref] || 1))), item.isCorrupted ? 1 : 0, (item.itemLevel || 0) / 80];
  const z = x.reduce((s, v, i) => s + v * (w[i] ?? 0), 0);
  return isFinite(z) ? Math.exp(z) : null;
}

/** Смешать рыночную оценку и модель: чем увереннее рынок, тем больше его вес (веса подобраны на обучении). */
export function blend(market, model, confidence, W) {
  if (market == null) return model ?? null;
  if (model == null || !W) return market;
  const w = W[confidence] ?? 1;
  return Math.exp(w * Math.log(market) + (1 - w) * Math.log(model));
}
