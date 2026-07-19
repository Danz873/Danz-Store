// ANTI REACT DEVTOOLS - Hanya aktif di Production (bukan localhost)
      var isLocal = location.hostname === 'localhost' || location.hostname === '127.0.0.1';
      if (!isLocal && typeof window !== 'undefined' && window.__REACT_DEVTOOLS_GLOBAL_HOOK__) {
        if (typeof window.__REACT_DEVTOOLS_GLOBAL_HOOK__ === 'object') {
          for (var key in window.__REACT_DEVTOOLS_GLOBAL_HOOK__) {
            window.__REACT_DEVTOOLS_GLOBAL_HOOK__[key] = typeof window.__REACT_DEVTOOLS_GLOBAL_HOOK__[key] === 'function' ? function(){} : null;
          }
        }
      }

