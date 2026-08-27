(function () {
  const STORAGE_KEYS = {
    overrides: 'whitePearlClinicOverrides',
  };

  function deepClone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function isPlainObject(value) {
    return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
  }

  function mergeDeep(target, source) {
    if (!isPlainObject(source)) {
      return deepClone(source);
    }

    const output = isPlainObject(target) ? deepClone(target) : {};

    Object.keys(source).forEach((key) => {
      const sourceValue = source[key];
      const targetValue = output[key];

      if (Array.isArray(sourceValue)) {
        output[key] = deepClone(sourceValue);
      } else if (isPlainObject(sourceValue) && isPlainObject(targetValue)) {
        output[key] = mergeDeep(targetValue, sourceValue);
      } else if (sourceValue === undefined) {
        output[key] = deepClone(targetValue);
      } else {
        output[key] = deepClone(sourceValue);
      }
    });

    return output;
  }

  function getDefaultContent() {
    return deepClone(window.clinicContent || {});
  }

  function safeParseJSON(rawValue, defaultValue) {
    try {
      return rawValue ? JSON.parse(rawValue) : defaultValue;
    } catch (error) {
      return defaultValue;
    }
  }

  function loadContent() {
    const defaults = getDefaultContent();
    const rawOverrides = localStorage.getItem(STORAGE_KEYS.overrides);
    const overrides = safeParseJSON(rawOverrides, {});
    return mergeDeep(defaults, overrides);
  }

  function saveContent(content) {
    localStorage.setItem(STORAGE_KEYS.overrides, JSON.stringify(content || {}));
    return true;
  }

  function resetContent() {
    localStorage.removeItem(STORAGE_KEYS.overrides);
    return true;
  }

  function saveImage(key, dataUrl) {
    const existing = safeParseJSON(localStorage.getItem(STORAGE_KEYS.overrides), {});
    existing[key] = dataUrl;
    localStorage.setItem(STORAGE_KEYS.overrides, JSON.stringify(existing));
    return dataUrl;
  }

  function getImage(key, fallback) {
    const rawOverrides = safeParseJSON(localStorage.getItem(STORAGE_KEYS.overrides), {});
    const currentValue = rawOverrides[key];
    return currentValue || fallback || '';
  }

  function removeImage(key) {
    const existing = safeParseJSON(localStorage.getItem(STORAGE_KEYS.overrides), {});
    delete existing[key];
    localStorage.setItem(STORAGE_KEYS.overrides, JSON.stringify(existing));
    return true;
  }

  window.clinicStorage = {
    STORAGE_KEYS,
    getDefaultContent,
    loadContent,
    saveContent,
    resetContent,
    saveImage,
    getImage,
    removeImage,
  };

  window.getDefaultContent = getDefaultContent;
  window.loadContent = loadContent;
  window.saveContent = saveContent;
  window.resetContent = resetContent;
  window.getImage = getImage;
  window.saveImage = saveImage;
  window.removeImage = removeImage;
})();
