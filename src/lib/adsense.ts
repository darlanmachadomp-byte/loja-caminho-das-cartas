// Google AdSense (anúncios automáticos). Os lugares onde os anúncios aparecem são
// escolhidos no painel do AdSense (lá ficaram de fora a página inicial, produto,
// finalizar, sucesso e minha-conta). O código fica em todas as páginas pra o Google
// conseguir verificar o site.
export const ADSENSE_CLIENT = "ca-pub-9166630384404590";

export const ADSENSE_SRC = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`;

// Roda antes do script do AdSense: enquanto a pessoa não aceitar os cookies, pede só
// anúncios não personalizados (requestNonPersonalizedAds=1, como o Google recomenda).
export const ADSENSE_CONSENTIMENTO_INICIAL = `(function(){var a=window.adsbygoogle=window.adsbygoogle||[];var ok=false;try{ok=localStorage.getItem("cdc_cookies")==="aceito"}catch(e){}a.requestNonPersonalizedAds=ok?0:1;})();`;
