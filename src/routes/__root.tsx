import { createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { App } from "../neonapp/App.jsx";
import appCss from "../styles.css?url";

const APP_NAME = "Penjualan Ikan Sidiq";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { title: APP_NAME + " — Dashboard Penjualan Ikan" },
      { name: "theme-color", content: "#070b1e" },
      {
        name: "description",
        content: "Perikanan Sabak Sentral — kasir, stok, dan laporan penjualan ikan.",
      },
    ],
    links: [
      { rel: "icon", type: "image/png", href: "/logo-mark-32.png" },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/__grok/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/__grok/icon-180.png" },
    ],
  }),
  component: RootDocument,
});

function RootDocument() {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <div
          id="boot-fallback"
          hidden
          dangerouslySetInnerHTML={{
            __html:
              '<div style="position:fixed;inset:0;display:grid;place-items:center;background:#070b1e;color:#fff;z-index:99999;text-align:center;padding:24px;font-family:sans-serif"><div style="max-width:36rem"><p id="boot-msg">Aplikasi gagal dimuat.</p><pre id="boot-detail" style="margin:12px 0 0;white-space:pre-wrap;text-align:left;font:12px/1.4 ui-monospace,monospace;color:#9ef6ff;max-height:40vh;overflow:auto"></pre><button type="button" onclick="location.reload()" style="margin-top:12px;padding:12px 18px;border:0;border-radius:10px;background:#5ce1ea;color:#070b1e;font-weight:700">Muat ulang</button></div></div>',
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){var el=document.getElementById('boot-fallback');var detail=document.getElementById('boot-detail');var notes=[];function paintNote(text){notes.push(text);if(detail)detail.textContent=notes.join('\\n\\n');}function painted(){return document.documentElement.hasAttribute('data-app-ready')||!!document.querySelector('.login-page,.app-shell,.boot');}function hide(){if(el&&painted())el.hidden=true;}function show(){if(!el||painted())return;el.hidden=false;}window.addEventListener('error',function(e){var t=e.target;if(t&&t!==window){paintNote('resource '+(t.tagName||'')+' '+(t.src||t.href||'')+' '+(e.message||''));return;}var err=e.error;var msg=String((err&&err.message)||e.message||'');var stack=err&&err.stack?String(err.stack):'';if(!msg&&!stack)return;paintNote(msg+(stack?'\\n'+stack:''));if(/manifest|Failed to load resource|webmanifest/i.test(msg+(e.filename||'')))return;if(painted())return;show();},true);window.addEventListener('unhandledrejection',function(e){var reason=e.reason;var msg=reason&&reason.message?String(reason.message):String(reason||'');var stack=reason&&reason.stack?String(reason.stack):'';paintNote(msg+(stack?'\\n'+stack:''));});window.addEventListener('load',function(){setTimeout(function(){if(!painted()){paintNote('timeout: aplikasi belum tergambar setelah load');show();}},4000);});setTimeout(function(){if(!painted()){paintNote('timeout: aplikasi belum tergambar 30 detik');show();}},30000);new MutationObserver(hide).observe(document.documentElement,{attributes:true,childList:true,subtree:true,attributeFilter:['data-app-ready']});setInterval(hide,400);setTimeout(function(){var l=document.createElement('link');l.rel='stylesheet';l.href='/assets/neon-ribbons.css';document.head.appendChild(l);},1500);})();",
          }}
        />
        <PreviewHostBridge />
        <AuthProvider>
          <App />
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  );
}