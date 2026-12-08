/**
 * Remapări de pe vechiul site Wix → site-ul Astro.
 * Doar căi care azi dau 404; nu atingem URL-urile noi.
 * Pe GitHub Pages (static) Astro emite pagini HTML cu refresh imediat
 * (comportament apropiat de 301 pentru Google).
 */
export const wixRedirects = {
  // Pagini Wix
  '/about-4': '/servicii', // FAQ pe vechiul site
  '/about-4-1': '/despre', // Cariere (fără pagină dedicată acum)
  '/services-4': '/servicii',
  '/team-1': '/despre',
  '/terms-and-conditions': '/confidentialitate',
  '/blog/categories/leadership': '/blog',
  '/blog/categories/fiscal': '/blog',
  '/blog/categories/business': '/blog',

  // Articole /post/... (slug-uri Wix → slug-uri noi)
  '/post/cum-am-redescoperit-pasiunea-pentru-contabilitate':
    '/blog/cum-am-redescoperit-pasiunea-pentru-contabilitate',
  '/post/cei-3d-ai-lunii-martie-decizie-delegare-determinare': '/blog/cei-3d-ai-lunii-martie',
  '/post/despre-parteneriate-în-2026': '/blog/despre-parteneriate-in-2026',
  '/post/despre-parteneriate-in-2026': '/blog/despre-parteneriate-in-2026',
  '/post/reziliență-adaptare-și-lucruri-care-nu-se-negociază': '/blog/rezilienta-adaptare',
  '/post/în-afacerile-cu-stocuri-profitul-începe-din-depozit-nu-din-balanță':
    '/blog/gestiunea-stocurilor-profitul-incepe-din-depozit',
  '/post/între-încredere-și-verificare-cum-contribui-la-sănătatea-financiară-a-afacerii-tale':
    '/blog/intre-incredere-si-verificare',
  '/post/între-a-face-ce-îți-place-și-a-face-ce-are-nevoie-business-ul-de-la-tine':
    '/blog/intre-a-face-ce-iti-place',
  '/post/lecții-de-business-din-teren-3-întâlniri-3-perspective-și-adevărata-valoare-a-relațiilor-din-afaceri':
    '/blog/lectii-de-business-din-teren',
  '/post/lecții-financiare-care-au-contat-în-business-și-antreprenoriat':
    '/blog/retrospectiva-anului-2025',
};
