/*
 * Copyright (C) 2026 Fabiano Braga // 4u-Labs (4u.ia.br)
 * Licensed under GNU AGPL-3.0
 */
(function (root) {
  'use strict';

  const LIMITS = Object.freeze({
    maxBackupBytes: 2 * 1024 * 1024,
    maxCollections: 100,
    maxCollectionNameLength: 80,
    maxCollectionIdLength: 64,
    maxXp: 1000000000,
    maxStreak: 36500
  });
  const own = (object, key) => Object.prototype.hasOwnProperty.call(object, key);
  const isRecord = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);

  function boundedInteger(value, fallback, max) {
    return typeof value === 'number' && Number.isFinite(value)
      ? Math.max(0, Math.min(max, Math.floor(value))) : fallback;
  }

  function validSignId(id, signMap) {
    return typeof id === 'string' && own(signMap, id) && !!signMap[id];
  }

  function cleanSignIds(raw, signMap) {
    if (!Array.isArray(raw)) return [];
    const seen = new Set();
    return raw.filter((id) => {
      if (!validSignId(id, signMap) || seen.has(id)) return false;
      seen.add(id);
      return true;
    });
  }

  function getTrailIds(signMap, trailIds) {
    const entries = trailIds instanceof Set ? Array.from(trailIds) : trailIds;
    return new Set(Array.isArray(entries) ? entries.filter((id) => typeof id === 'string')
      : Object.keys(signMap).map((id) => signMap[id] && signMap[id].trail).filter(Boolean));
  }

  function cleanName(name) {
    if (typeof name !== 'string') return '';
    return Array.from(name.replace(/[\u0000-\u001f\u007f]/g, '').trim())
      .slice(0, LIMITS.maxCollectionNameLength).join('');
  }

  function validCollectionId(id) {
    return typeof id === 'string' && /^[A-Za-z0-9_-]{1,64}$/.test(id) &&
      !['__proto__', 'prototype', 'constructor', 'favorites', 'new'].includes(id);
  }

  function normalizeProgress(raw, signMap, trailIds) {
    const source = isRecord(raw) ? raw : {};
    const catalog = isRecord(signMap) ? signMap : {};
    const trails = getTrailIds(catalog, trailIds);
    const collectionIds = new Set();
    const collections = [];
    if (Array.isArray(source.collections)) {
      for (let i = 0; i < source.collections.length && collections.length < LIMITS.maxCollections; i++) {
        const entry = source.collections[i];
        if (!isRecord(entry)) continue;
        const name = cleanName(entry.name);
        if (!name) continue;
        let id = validCollectionId(entry.id) ? entry.id : `collection-${i + 1}`;
        if (collectionIds.has(id)) continue;
        collectionIds.add(id);
        collections.push({ id, name, signIds: cleanSignIds(entry.signIds, catalog) });
      }
    }
    return {
      xp: boundedInteger(source.xp, 0, LIMITS.maxXp),
      streak: boundedInteger(source.streak, 1, LIMITS.maxStreak),
      handedness: source.handedness === 'left' ? 'left' : 'right',
      done: cleanSignIds(source.done, catalog),
      favorites: cleanSignIds(source.favorites, catalog),
      collections,
      lastSignId: validSignId(source.lastSignId, catalog) ? source.lastSignId : null,
      lastTrailId: typeof source.lastTrailId === 'string' && trails.has(source.lastTrailId)
        ? source.lastTrailId : null
    };
  }

  function createBackup(progress, signMap, trailIds) {
    return {
      app: 'libras-facil',
      schemaVersion: 1,
      exportedAt: new Date().toISOString(),
      progress: normalizeProgress(progress, signMap, trailIds)
    };
  }

  function backupError(code) {
    const error = new Error(code);
    error.code = code;
    return error;
  }

  function utf8ByteLength(text) {
    let count = 0;
    for (const char of text) {
      const code = char.codePointAt(0);
      count += code <= 0x7f ? 1 : code <= 0x7ff ? 2 : code <= 0xffff ? 3 : 4;
      if (count > LIMITS.maxBackupBytes) break;
    }
    return count;
  }

  function validInteger(value, max) {
    return typeof value === 'number' && Number.isInteger(value) && value >= 0 && value <= max;
  }

  function validSignList(value) {
    return Array.isArray(value) && value.every((id) => typeof id === 'string');
  }

  function parseBackup(jsonText, signMap, trailIds) {
    if (typeof jsonText !== 'string') throw backupError('INVALID_BACKUP');
    if (jsonText.length > LIMITS.maxBackupBytes || utf8ByteLength(jsonText) > LIMITS.maxBackupBytes) {
      throw backupError('BACKUP_TOO_LARGE');
    }
    let backup;
    try { backup = JSON.parse(jsonText); } catch (_) { throw backupError('INVALID_JSON'); }
    if (!isRecord(backup) || backup.app !== 'libras-facil') throw backupError('INVALID_BACKUP');
    if (backup.schemaVersion !== 1) throw backupError('UNSUPPORTED_BACKUP_VERSION');
    const progress = backup.progress;
    if (!isRecord(progress) || !validInteger(progress.xp, LIMITS.maxXp) ||
      !validInteger(progress.streak, LIMITS.maxStreak) || !['left', 'right'].includes(progress.handedness) ||
      !validSignList(progress.done) ||
      (own(progress, 'favorites') && !validSignList(progress.favorites)) ||
      (own(progress, 'lastSignId') && progress.lastSignId !== null && typeof progress.lastSignId !== 'string') ||
      (own(progress, 'lastTrailId') && progress.lastTrailId !== null && typeof progress.lastTrailId !== 'string')) {
      throw backupError('INVALID_BACKUP');
    }
    if (own(progress, 'collections')) {
      if (!Array.isArray(progress.collections) || progress.collections.length > LIMITS.maxCollections ||
        progress.collections.some((entry) => !isRecord(entry) || !cleanName(entry.name) ||
          !validSignList(entry.signIds) || (own(entry, 'id') && !validCollectionId(entry.id)))) {
        throw backupError('INVALID_BACKUP');
      }
    }
    return normalizeProgress(progress, signMap, trailIds);
  }

  const api = { LIMITS, normalizeProgress, createBackup, parseBackup };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.LibrasLibrary = api;
})(typeof window !== 'undefined' ? window : globalThis);
