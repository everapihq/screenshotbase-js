(function (root, factory) {
  if (typeof define === 'function' && define.amd) {
    define([], factory);
  } else if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.Screenshotbase = factory();
  }
}(typeof self !== 'undefined' ? self : this, function () {
  const DEFAULT_BASE = 'https://api.screenshotbase.com';

  class Screenshotbase {
    constructor(apiKey, options = {}) {
      if (!apiKey) throw new Error('API key required');
      this.apiKey = apiKey;
      this.baseUrl = (options.baseUrl || DEFAULT_BASE).replace(/\/$/, '');
    }

    async status() {
      const url = this.baseUrl + '/v1/status';
      const res = await fetch(url, { headers: { 'apikey': this.apiKey } });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.json();
    }

    async take(params) {
      if (!params || !params.url) throw new Error('url parameter is required');
      const qs = new URLSearchParams();
      qs.set('url', params.url);
      if (params.format) qs.set('format', params.format);
      if (params.quality != null) qs.set('quality', String(params.quality));
      if (params.full_page != null) qs.set('full_page', params.full_page ? '1' : '0');
      if (params.viewport_width != null) qs.set('viewport_width', String(params.viewport_width));
      if (params.viewport_height != null) qs.set('viewport_height', String(params.viewport_height));
      const url = this.baseUrl + '/v1/take?' + qs.toString();
      const res = await fetch(url, { headers: { 'apikey': this.apiKey } });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.arrayBuffer();
    }
  }

  return Screenshotbase;
}));
