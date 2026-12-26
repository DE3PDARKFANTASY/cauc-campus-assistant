(function (global) {
  'use strict';

  function nativeHttp() {
    var C = global.Capacitor;
    if (!C || !C.Plugins) return null;
    return C.Plugins.CapacitorHttp || C.Plugins.Http || null;
  }

  function TextRes(status, headers, raw) {
    this.status = status; this.headers = headers || {}; this._raw = raw;
  }
  TextRes.prototype.text = function () { return typeof this._raw === 'string' ? this._raw : JSON.stringify(this._raw); };
  TextRes.prototype.json = function () { return typeof this._raw === 'string' ? JSON.parse(this._raw) : this._raw; };

  var HTTP_PROBE_HOSTS = {
    'connect.rom.miui.com': true,
    'test6.ustc.edu.cn': true,
    'www.tsinghua.edu.cn': true,
    'www.baidu.com': true
  };

  function isPrivateIpv4(h) {
    var parts = h.split('.');
    if (parts.length !== 4) return false;
    var a = [], i, v;
    for (i = 0; i < 4; i++) {
      if (!/^\d+$/.test(parts[i])) return false;
      v = parseInt(parts[i], 10);
      if (v < 0 || v > 255) return false;
      a.push(v);
    }
    if (a[0] === 10 || a[0] === 127) return true;
    if (a[0] === 192 && a[1] === 168) return true;
    return a[0] === 172 && a[1] >= 16 && a[1] <= 31;
  }

  function isAllowedHttpHost(host) {
    var h = String(host || '').trim().toLowerCase();
    if (!h) return false;
    if (h.charAt(0) === '[' && h.charAt(h.length - 1) === ']') h = h.slice(1, -1);
    var pct = h.indexOf('%');
    if (pct >= 0) h = h.slice(0, pct);
    if (h === 'cauc.edu.cn' || h.slice(-12) === '.cauc.edu.cn') return true;
    if (h === 'localhost' || h === '127.0.0.1' || h === '::1') return true;
    if (HTTP_PROBE_HOSTS[h]) return true;
    if (h === '2001:da8:a012:ff09::3' ||
        h === '2001:0da8:a012:ff09:0000:0000:0000:0003' ||
        h.indexOf('fe80:') === 0) return true;
    return isPrivateIpv4(h);
  }

  function isAllowedHttpUrl(rawUrl) {
    if (!rawUrl || typeof rawUrl !== 'string') return false;
    try {
      var u = new URL(rawUrl.trim());
      var proto = (u.protocol || '').toLowerCase();
      if (proto === 'https:') return true;
      if (proto !== 'http:') return false;
      return isAllowedHttpHost(u.hostname);
    } catch (e) {
      return false;
    }
  }

  var Net = {
    isAllowedHttpUrl: isAllowedHttpUrl,
    canBypassCors: function () { return !!nativeHttp(); },

    _mergeCookieHeader: function (explicitCookie, hubCookie) {
      var map = {};
      var order = [];
      var pushList = function (raw) {
        String(raw || '').split(';').forEach(function (part) {
          var p = part.trim();
          var eq = p.indexOf('=');
          if (eq <= 0) return;
          var k = p.slice(0, eq).trim();
          if (!k) return;
          if (!Object.prototype.hasOwnProperty.call(map, k)) order.push(k);
          map[k] = p.slice(eq + 1).trim();
        });
      };
      pushList(hubCookie);
      pushList(explicitCookie);
      return order.map(function (k) { return k + '=' + map[k]; }).join('; ');
    },

    request: function (url, opts) {
      opts = opts || {};
      if (opts.noHub === true) return Net._rawRequest(url, opts);
      var Hub = global.Capacitor && global.Capacitor.Plugins && global.Capacitor.Plugins.LoginWebView;
      if (!Hub || !Hub.hubHeader) return Net._rawRequest(url, opts);
      return Hub.hubHeader({ url: url }).then(function (r) {
        var ck = (r && r.cookie) || '';
        if (!ck) return Net._rawRequest(url, opts);
        var o2 = {};
        for (var k in opts) o2[k] = opts[k];
        var h = {};
        for (var k2 in (opts.headers || {})) h[k2] = opts.headers[k2];
        var expCk = h['Cookie'] || h['cookie'] || '';
        delete h['cookie'];
        h['Cookie'] = Net._mergeCookieHeader(expCk, ck);
        o2.headers = h;
        return Net._rawRequest(url, o2);
      }).catch(function () { return Net._rawRequest(url, opts); })
        .then(function (res) {
          try { Net._hubIngest(url, res && res.headers); } catch (e) {}
          return res;
        });
    },

    _hubIngest: function (url, headers) {
      if (!headers || !url) return;
      var Hub = global.Capacitor && global.Capacitor.Plugins && global.Capacitor.Plugins.LoginWebView;
      if (!Hub || !Hub.hubIngest) return;
      var sc = headers['Set-Cookie'] || headers['set-cookie'] || headers['SET-COOKIE'];
      if (!sc) return;
      var arr = Array.isArray(sc) ? sc : [sc];
      Hub.hubIngest({ url: url, setCookie: arr }).catch(function () {});
    },

    _rawRequest: function (url, opts) {
      opts = opts || {};
      if (!isAllowedHttpUrl(url)) {
        return Promise.reject(new Error('已拦截非白名单明文 HTTP 请求：' + url));
      }
      var Http = nativeHttp();
      var timeout = opts.timeout || 15000;

      if (Http) {
        var cfg = {
          url: url,
          method: (opts.method || 'GET').toUpperCase(),
          headers: opts.headers || {},
          data: opts.data,
          connectTimeout: timeout,
          readTimeout: timeout
        };
        if (opts.responseType) cfg.responseType = opts.responseType;
        if (opts.disableRedirects) cfg.disableRedirects = true;
        if (opts.redirect === 'manual') cfg.disableRedirects = true;
        return new Promise(function (resolve, reject) {
          var done = false;
          var tp = setTimeout(function () {
            if (done) return; done = true;
            reject(new Error('请求超时（' + timeout + 'ms）—— 目标地址不可达或响应过慢'));
          }, timeout);
          Http.request(cfg).then(function (res) {
            if (done) return; done = true; clearTimeout(tp);
            var r = new TextRes(res.status, res.headers, res.data);
            try { Net._hubIngest(url, res.headers); } catch (e) {}
            resolve(r);
          }, function (e) {
            if (done) return; done = true; clearTimeout(tp);
            reject(e);
          });
        });
      }

      if (typeof fetch !== 'function') {
        return Promise.reject(new Error('当前环境没有可用的网络通道（真实数据需在 APK 中通过原生 HTTP）'));
      }
      var ctl = typeof AbortController !== 'undefined' ? new AbortController() : null;
      var timer = ctl ? setTimeout(function () { ctl.abort(); }, timeout) : null;
      var body = opts.data;
      var headers = Object.assign({}, opts.headers || {});
      if (body && typeof body === 'object' && !(body instanceof FormData)) {
        headers['Content-Type'] = headers['Content-Type'] || 'application/json';
        body = JSON.stringify(body);
      }
      return fetch(url, {
        method: opts.method || 'GET', headers: headers, body: body,
        credentials: 'include', signal: ctl ? ctl.signal : undefined,
        redirect: opts.redirect || (opts.disableRedirects ? 'manual' : 'follow')
      }).then(function (r) {
        if (timer) clearTimeout(timer);
        return r.text().then(function (t) { return new TextRes(r.status, {}, t); });
      });
    },

    probe: function (url, timeout) {
      return Net.request(url, { method: 'GET', timeout: timeout || 4000 })
        .then(function (r) { return { ok: true, status: r.status }; })
        .catch(function (e) { return { ok: false, error: String(e && e.message || e) }; });
    }
  };

  global.Net = Net;
})(window);
