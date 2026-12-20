import{D as e,b as t,c as n,d as r,j as i,m as a}from"./store-DNc9JN34.js";function o(e,t){let n=URL.createObjectURL(e),r=document.createElement(`a`);r.href=n,r.download=t,document.body.append(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(n),1e3)}function s(e,n){return{header:[`No struk`,`Tanggal`,`Waktu`,`Pelanggan`,`Kasir`,`Ikan`,`Berat gram`,`Jumlah ekor`,`Harga per kg Rp`,`Nilai Rp`,`Pembayaran`,`Foto bukti`,...n===`admin`?[`Harga pokok Rp`]:[]],body:e.flatMap(e=>e.items.map(i=>[e.receipt_no,e.occurred_at.slice(0,10),r(e.occurred_at),e.customer_label||`Pelanggan umum`,e.cashier_name||``,i.product_name,i.grams,i.pieces??``,i.unit_price_kg_rp,i.line_total_rp,t(e.payment_method),String(e.photos?.length||0),...n===`admin`?[i.cost_rp]:[]]))}}function c(e){return String(e??``).replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`)}function l(e,t){let{header:n,body:r}=s(e,t),a=(e,t)=>`<Row>`+e.map((e,n)=>t[n]?`<Cell><Data ss:Type="Number">${Number(e)||0}</Data></Cell>`:`<Cell><Data ss:Type="String">${c(e)}</Data></Cell>`).join(``)+`</Row>`,l=n.map(e=>/Rp|gram|ekor|Foto/.test(e)),u=`<?xml version="1.0"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">
<Worksheet ss:Name="Penjualan"><Table>${a(n,n.map(()=>!1))+r.map(e=>a(e,l)).join(``)}</Table></Worksheet>
</Workbook>`;o(new Blob([u],{type:`application/vnd.ms-excel`}),`penjualan-sidiq-`+i()+`.xls`)}function u(s,l){let u=s.reduce((e,t)=>e+t.total_rp,0),d=s.map(i=>{let o=i.items.map(e=>`${e.product_name} ${a(e.grams)}`).join(`, `);return`<tr>
        <td>${c(i.receipt_no)}</td>
        <td>${c(n(i.occurred_at,{day:`numeric`,month:`short`}))} ${c(r(i.occurred_at))}</td>
        <td>${c(i.customer_label||`Umum`)}<br/><small>${c(i.cashier_name||``)}</small></td>
        <td>${c(o)}</td>
        <td>${c(t(i.payment_method))}</td>
        <td style="text-align:right">${c(e(i.total_rp))}</td>
        ${l===`admin`?`<td style="text-align:right">${c(String(i.photos?.length||0))} foto</td>`:`<td>${c(String(i.photos?.length||0))}</td>`}
      </tr>`}).join(``),f=`<!doctype html><html><head><meta charset="utf-8"><title>Laporan penjualan</title>
    <style>
      body{font:13px/1.5 Inter,Segoe UI,Arial,sans-serif;color:#102c43;padding:24px}
      h1{font-size:20px;margin:0 0 4px}
      p{margin:0 0 16px;color:#617383}
      table{width:100%;border-collapse:collapse}
      th,td{border-bottom:1px solid #e3eaf0;padding:8px 6px;text-align:left;vertical-align:top}
      th{font-size:11px;text-transform:uppercase;color:#617383}
      tfoot td{font-weight:700}
      @media print { button{display:none} }
    </style></head><body>
    <h1>Penjualan Ikan Sidiq</h1>
    <p>Perikanan Sabak Sentral · ${s.length} transaksi · Total ${c(e(u))}</p>
    <table>
      <thead><tr><th>Struk</th><th>Waktu</th><th>Pelanggan</th><th>Ikan</th><th>Bayar</th><th>Total</th><th>Bukti</th></tr></thead>
      <tbody>${d||`<tr><td colspan="7">Tidak ada transaksi.</td></tr>`}</tbody>
      <tfoot><tr><td colspan="5">Total</td><td style="text-align:right">${c(e(u))}</td><td></td></tr></tfoot>
    </table>
    <p style="margin-top:18px"><button onclick="window.print()">Cetak / simpan PDF</button></p>
    <script>window.addEventListener('load',()=>setTimeout(()=>window.print(),200))<\/script>
    </body></html>`,p=window.open(``,`laporan-pdf`,`width=900,height=720`);if(!p){o(new Blob([f],{type:`text/html;charset=utf-8`}),`penjualan-sidiq-`+i()+`.html`);return}p.document.write(f),p.document.close()}function d(i){let o=String(i.receipt_no||``).replace(/^IKN-/,`PIS-`),s=[`*PENJUALAN IKAN SIDIQ*`,`Perikanan Sabak Sentral`,``];s.push(`No. struk : `+o),s.push(`Tanggal   : `+n(i.occurred_at,{weekday:`long`})+` `+r(i.occurred_at)+` WIB`),i.customer_label&&s.push(`Pelanggan : `+i.customer_label+(i.customer_phone?` (`+i.customer_phone+`)`:``)),s.push(``);for(let t of i.items||[]){let n=String(t.product_name||`Ikan`).padEnd(8,` `);s.push(n+` `+a(t.grams).replace(` kg`,``)+` kg x `+e(t.unit_price_kg_rp).replace(` `,``)+` = `+e(t.line_total_rp).replace(` `,``))}s.push(`------------------------------`),s.push(`Total     : `+e(i.total_rp).replace(` `,``));let c=i.payment_method===`hutang`&&!i.debt_cleared_at;c||(s.push(`Dibayar   : `+e(i.paid_rp).replace(` `,``)),s.push(`Kembalian : `+e(Math.max(0,(i.paid_rp||0)-(i.total_rp||0))).replace(` `,``)));let l=c?`Hutang · Belum lunas`:i.debt_cleared_at?`Hutang · Lunas`:t(i.payment_method)+` · Lunas`;return s.push(`Bayar     : `+l),i.pic_name&&s.push(`PJ        : `+i.pic_name),i.cashier_name&&s.push(`Kasir     : `+i.cashier_name),i.scale_note&&s.push(`Ket.      : `+i.scale_note),s.push(``),s.push(`Foto bukti timbangan terlampir.`),s.push(`Terima kasih 🙏`),s.join(`
`)}function f(e){let t=String(e.customer_phone||``).replace(/\D/g,``);return t.startsWith(`0`)&&(t=`62`+t.slice(1)),t.startsWith(`8`)&&(t=`62`+t),`https://wa.me/`+t+`?text=`+encodeURIComponent(d(e))}async function p(e){let t=1080,n=[];for(let t of e.photos||[])n.push(await new Promise(e=>{let n=new Image;n.onload=()=>e(n),n.onerror=()=>e(null),n.src=t}));let r=d(e).replaceAll(`*`,``).split(`
`),i=n.filter(Boolean).reduce((e,t)=>e+Math.round(1e3*(t.height/t.width))+24,0),a=document.createElement(`canvas`);a.width=t,a.height=180+r.length*42+i+48;let s=a.getContext(`2d`);s.fillStyle=`#ffffff`,s.fillRect(0,0,a.width,a.height),s.fillStyle=`#111111`,s.textAlign=`center`,s.font=`700 54px sans-serif`,s.fillText(`Penjualan Ikan Sidiq`,t/2,90),s.font=`400 32px sans-serif`,s.fillText(`Perikanan Sabak Sentral`,t/2,140),s.textAlign=`left`,s.font=`32px sans-serif`;let c=210;for(let e of r)s.fillText(e,60,c),c+=42;c+=20;for(let e of n){if(!e)continue;let t=Math.round(1e3*(e.height/e.width));s.drawImage(e,40,c,1e3,t),c+=t+24}o(await new Promise(e=>a.toBlob(e,`image/jpeg`,.92)),`struk-`+String(e.receipt_no||`nota`).replace(/^IKN-/,`PIS-`)+`.jpg`)}export{d as a,l as i,p as n,f as o,u as r,o as t};