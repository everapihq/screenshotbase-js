const fs = require('fs');
const path = require('path');

const root = __dirname + '/..';
const srcUmd = path.join(root, 'src', 'index.js');
const dist = path.join(root, 'dist');
fs.mkdirSync(dist, { recursive: true });

// UMD: copy source
fs.copyFileSync(srcUmd, path.join(dist, 'index.umd.js'));

// CJS: standalone implementation
const cjs = `const DEFAULT_BASE = 'https://api.screenshotbase.com';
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
module.exports = Screenshotbase;
`;
fs.writeFileSync(path.join(dist, 'index.cjs'), cjs);

// ESM: standalone implementation
const esm = `const DEFAULT_BASE = 'https://api.screenshotbase.com';
export default class Screenshotbase {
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
`;
fs.writeFileSync(path.join(dist, 'index.esm.js'), esm);

console.log('Built files:', fs.readdirSync(dist));
