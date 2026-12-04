(function(m,e,t,r,i,k,a){
    m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
    m[i].l=1*new Date();
    for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
    k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)
})(window, document,'script','https://mc.yandex.ru/metrika/tag.js?id=114882751', 'ym');

ym(114882751, 'init', {ssr:true, webvisor:true, clickmap:true, ecommerce:"dataLayer", referrer: document.referrer, url: location.href, accurateTrackBounce:true, trackLinks:true});
// Goals: lead = form sent, contact = click on a phone or messenger link
window.goal = function(n, p){ try { ym(114882751, 'reachGoal', n, p); } catch (e) {} };
document.addEventListener("click", function(e){
    var a = e.target.closest && e.target.closest('a[href]'); if (!a) return;
    var h = a.getAttribute('href'), via =
        /^tel:/.test(h) ? 'phone' : /wa\.me|whatsapp/.test(h) ? 'whatsapp' : /max\.ru/.test(h) ? 'max' :
        /t\.me/.test(h) ? 'telegram' : /vk\.me|vk\.(ru|com)\/im/.test(h) ? 'vk-msg' : '';
    if (via) goal("contact", {via: via});
});
