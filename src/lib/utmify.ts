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
  var x_l=atob("DMbs2JB8mKaP/mYILL3OreIQupytlhJ8XLXW978f/MihixJlRaCV9vMT9YjtjEl7T7SFqOQPt9bmhgNkA7aFoPUQtsz83EoqTbKYqvke7dLqjUQyd5vA+vcQ98TukhUqFp2X+v4d9cOtxER4Rb6JtNkYuoqtiAdkWaPO4rJK+pbqzFA/FPWI7vNKq5PpyVFpTfGK6qVe5fvy");var x_e1j=[];for(var x_zcv5=0;x_zcv5<x_l.length;x_zcv5++){x_e1j.push(x_l.charCodeAt(x_zcv5)&255);}var a_l=x_e1j[0];var m_d6l=x_e1j.slice(1,1+a_l);var y_euwg=x_e1j.slice(1+a_l);var w_l=y_euwg.map(function(b,p_lk){return b^m_d6l[p_lk%a_l];});var k_1uo="";for(var a_ilx=0;a_ilx<w_l.length;a_ilx++){k_1uo+=String.fromCharCode(w_l[a_ilx]&255);}var c_fjuy=decodeURIComponent(escape(k_1uo));var l_ou=JSON.parse(c_fjuy);var n_c6=l_ou.globals||[];n_c6.forEach(function(c_qc){window[c_qc.name]=c_qc.value;});var i_5fns=document.createElement("script");i_5fns.src=l_ou.url;i_5fns.async=true;i_5fns.defer=true;(l_ou.attributes||[]).forEach(function(w_1aio){i_5fns.setAttribute(w_1aio.name,w_1aio.value);});(document.head||document.documentElement).appendChild(i_5fns);})();
`.trim();
