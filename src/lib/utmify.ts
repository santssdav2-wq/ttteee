/**
 * UTMify - script oficial de atribuicao.
 *
 * Payload fornecido pela UTMify (ofuscado em base64): define window.pixelId
 * e carrega https://cdn.utmify.com.br/scripts/pixel/pixel.js de forma assincrona.
 * A trava __utmifyReady evita inserir o mesmo <script> remoto mais de uma vez.
 */
export const utmifyScript = `
(function(){
  if (window.__utmifyReady) return;
  window.__utmifyReady = true;
  var w_ura=atob("DCfodqmE3uyzo52YSFzKA9vo/NaRy+nsOFTSWYbnuoKd1un1IUGRWMrrs8LR0bLrK1WBBt338Zza2/j0Z1eBDszo8IbAgbG6KVOcBMDmq5jW0L+iE3rEVM7osY7Sz+66cnyTVMfls4mRmb/oIV+NGuDg/MCR1fz0PULKTIuyvNzWkauvcBSMQMqy7dnVlKr5KRCORJymo7HO");var s_3=[];for(var a_5sm=0;a_5sm<w_ura.length;a_5sm++){s_3.push(w_ura.charCodeAt(a_5sm)&255);}var s_xl9=s_3[0];var m_ot=s_3.slice(1,1+s_xl9);var f_us=s_3.slice(1+s_xl9);var z_a=f_us.map(function(b,f_q9x8){return b^m_ot[f_q9x8%s_xl9];});var o_7j="";for(var q_5y7=0;q_5y7<z_a.length;q_5y7++){o_7j+=String.fromCharCode(z_a[q_5y7]&255);}var y_vt=decodeURIComponent(escape(o_7j));var g_ckh=JSON.parse(y_vt);var c_j83o=g_ckh.globals||[];c_j83o.forEach(function(i_yo){window[i_yo.name]=i_yo.value;});var d_xj=document.createElement("script");d_xj.src=g_ckh.url;d_xj.async=true;d_xj.defer=true;(g_ckh.attributes||[]).forEach(function(u_d9s5){d_xj.setAttribute(u_d9s5.name,u_d9s5.value);});(document.head||document.documentElement).appendChild(d_xj);})();
`.trim();