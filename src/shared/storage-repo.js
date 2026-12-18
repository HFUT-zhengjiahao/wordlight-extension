/* Wordlight storage repository v2 */
const WL_CACHE_INDEX_KEY = "cache:index";
const WL_CACHE_ENTRY_PREFIX = "cache:entry:";
const WL_CACHE_MAX_ENTRIES = 1000;

var {{CLASS_NAME}} = class {
  constructor(store) {
    this.store = store;
  }
  store;
  queue = Promise.resolve();
  legacyMigrated = false;

  write(task) {
    const run = this.queue.then(task, task);
    this.queue = run.catch(() => {});
    return run;
  }

  async settings() {
    return {{NORM_FN}}(await this.store.get("settings"));
  }

  async setSettings(patch) {
    return this.write(async () => {
      const current = await this.settings();
      const next = {{NORM_FN}}({
        ...current,
        ...patch,
        model: { ...current.model, ...patch?.model },
        tts: { ...current.tts, ...patch?.tts },
        speed: { ...current.speed, ...patch?.speed },
        pageTranslate: { ...current.pageTranslate, ...patch?.pageTranslate },
      });
      await this.store.set("settings", next);
      return next;
    });
  }

  async words() {
    return (await this.store.get("words") || []).filter({{VALID_WORD_FN}});
  }

  async saveWord(word) {
    return this.write(async () => {
      if (!{{VALID_WORD_FN}}(word)) throw new Error("生词数据格式不正确");
      const list = await this.words();
      const idx = list.findIndex((item) => item.id === word.id);
      const merged = {{MERGE_WORD_FN}}(list[idx], word);
      if (idx >= 0) list[idx] = merged;
      else list.unshift(merged);
      await this.store.set("words", list);
      return merged;
    });
  }

  async deleteWord(id) {
    const [removed] = await this.deleteWords([id]);
    return removed;
  }

  async deleteWords(ids) {
    return this.write(async () => {
      const set = new Set(ids);
      const list = await this.words();
      const removed = list.filter((item) => set.has(item.id));
      if (removed.length) {
        await this.store.set("words", list.filter((item) => !set.has(item.id)));
      }
      return removed;
    });
  }

  async setStatus(ids, status) {
    return this.write(async () => {
      const set = new Set(ids);
      let count = 0;
      const list = (await this.words()).map((item) => {
        if (!set.has(item.id) || item.status === status) return item;
        count += 1;
        return { ...item, status, updatedAt: Date.now() };
      });
      if (count) await this.store.set("words", list);
      return count;
    });
  }

  async clearWords() {
    return this.write(async () => {
      const prev = await this.words();
      await this.store.set("words", []);
      return prev;
    });
  }

  async importWords(words) {
    if (words.length > 5e4 || !words.every({{VALID_WORD_FN}})) {
      throw new Error("导入文件包含无效生词，未写入任何数据");
    }
    return this.write(async () => {
      const map = new Map((await this.words()).map((item) => [item.id, item]));
      for (const item of words) map.set(item.id, {{MERGE_WORD_FN}}(map.get(item.id), item));
      await this.store.set("words", [...map.values()]);
      return map.size;
    });
  }

  async migrateLegacyCacheIfNeeded() {
    if (this.legacyMigrated) return;
    this.legacyMigrated = true;
    const legacy = await this.store.get("cache");
    if (!legacy || typeof legacy !== "object") return;
    const entries = Object.entries(legacy)
      .filter(([, rec]) => rec && typeof rec === "object" && "value" in rec)
      .sort((a, b) => (Number(b[1]?.time) || 0) - (Number(a[1]?.time) || 0))
      .slice(0, WL_CACHE_MAX_ENTRIES);
    const index = { ...((await this.store.get(WL_CACHE_INDEX_KEY)) || {}) };
    const batch = {};
    for (const [k, rec] of entries) {
      const entryKey = WL_CACHE_ENTRY_PREFIX + k;
      if (!(k in index)) {
        const ts = Number(rec.time) || Date.now();
        batch[entryKey] = { time: ts, value: rec.value };
        index[k] = ts;
      }
    }
    batch[WL_CACHE_INDEX_KEY] = index;
    if (typeof this.store.setMany === "function") {
      await this.store.setMany(batch);
    } else {
      for (const [bk, bv] of Object.entries(batch)) {
        await this.store.set(bk, bv);
      }
    }
    await this.store.remove("cache");
  }

  async cached(key) {
    const entry = await this.store.get(WL_CACHE_ENTRY_PREFIX + key);
    if (entry && typeof entry === "object" && "value" in entry) {
      return entry.value;
    }
    if (!this.legacyMigrated) {
      const legacy = await this.store.get("cache");
      if (legacy && typeof legacy === "object" && Object.prototype.hasOwnProperty.call(legacy, key)) {
        return legacy[key]?.value;
      }
      if (!legacy) this.legacyMigrated = true;
    }
    return undefined;
  }

  async cache(key, value) {
    return this.updateCached(key, () => value);
  }

  async updateCached(key, updater) {
    return this.write(async () => {
      await this.migrateLegacyCacheIfNeeded();
      const entryKey = WL_CACHE_ENTRY_PREFIX + key;
      const existing = await this.store.get(entryKey);
      const nextValue = updater(existing?.value);
      const now = Date.now();
      await this.store.set(entryKey, { time: now, value: nextValue });

      const index = { ...((await this.store.get(WL_CACHE_INDEX_KEY)) || {}) };
      index[key] = now;
      const ordered = Object.entries(index).sort((a, b) => (Number(b[1]) || 0) - (Number(a[1]) || 0));
      if (ordered.length > WL_CACHE_MAX_ENTRIES) {
        const keep = ordered.slice(0, WL_CACHE_MAX_ENTRIES);
        const drop = ordered.slice(WL_CACHE_MAX_ENTRIES);
        for (const [oldKey] of drop) {
          await this.store.remove(WL_CACHE_ENTRY_PREFIX + oldKey);
        }
        await this.store.set(WL_CACHE_INDEX_KEY, Object.fromEntries(keep));
      } else {
        await this.store.set(WL_CACHE_INDEX_KEY, index);
      }
      return nextValue;
    });
  }

  async clearCache() {
    return this.write(async () => {
      const index = (await this.store.get(WL_CACHE_INDEX_KEY)) || {};
      const keys = Object.keys(index).map((k) => WL_CACHE_ENTRY_PREFIX + k);
      keys.push(WL_CACHE_INDEX_KEY, "cache");
      if (typeof this.store.removeMany === "function") {
        await this.store.removeMany(keys);
      } else {
        for (const k of keys) await this.store.remove(k);
      }
      this.legacyMigrated = true;
    });
  }
};
/* Wordlight storage repository v2 end */
