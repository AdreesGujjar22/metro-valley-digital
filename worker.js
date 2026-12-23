const redirects = {
  '/portfolio-single': '/portfolio',
  '/blog-sidebar': '/blog',
  '/blog-single': '/blog/local-seo-google-3-pack-ranking-guide',
  '/services': '/service',
  '/seo-services': '/service/seo-services',
  '/geo-generative-engine-optimization': '/service/geo-generative-engine-optimization',
  '/local-seo-google-business-profile': '/service/local-seo-google-business-profile',
  '/website-seo-optimization': '/service/website-seo-optimization',
  '/social-media-marketing': '/service/social-media-marketing',
  '/paid-advertising-ppc': '/service/paid-advertising-ppc',
  '/shopify-ecommerce-development': '/service/shopify-ecommerce-development',
  '/amazon-ebay-product-research': '/service/amazon-ebay-product-research',
  '/website-development': '/service/website-development',
  '/ai-chatbot-integration': '/service/ai-chatbot-integration',
  '/ai-website-building': '/service/ai-website-building',
  '/mobile-app-development': '/service/mobile-app-development',
  '/service-areas/kitsilano': '/local-seo-kitsilano',
  '/service-areas/mount-pleasant': '/web-design-mount-pleasant',
  '/service-areas/fairview': '/local-seo-fairview',
  '/service-areas/downtown-vancouver': '/seo-downtown-vancouver',
  '/service-areas/yaletown': '/web-design-yaletown',
  '/service-areas/commercial-drive': '/local-seo-commercial-drive',
  '/service-areas/kerrisdale': '/website-seo-kerrisdale',
  '/service-areas/dunbar-southlands': '/local-seo-dunbar-southlands',
  '/service-areas/marpole': '/local-seo-marpole',
  '/service-areas/renfrew-collingwood': '/local-seo-renfrew-collingwood',
  '/service-areas/grandview-woodland': '/social-media-grandview-woodland',
  '/service-areas/west-point-grey': '/seo-west-point-grey',
  '/service-areas/burnaby': '/seo-burnaby',
  '/service-areas/richmond': '/local-seo-richmond',
  '/service-areas/surrey': '/local-seo-surrey',
  '/service-areas/coquitlam': '/local-seo-coquitlam',
  '/service-areas/north-vancouver': '/local-seo-north-vancouver',
  '/service-areas/west-vancouver': '/web-design-west-vancouver',
  '/service-areas/new-westminster': '/local-seo-new-westminster',
  '/service-areas/delta': '/seo-delta',
  '/service-areas/langley': '/local-seo-langley',
  '/service-areas/port-moody': '/local-seo-port-moody',
  '/service-areas/port-coquitlam': '/local-seo-port-coquitlam',
  '/service-areas/toronto': '/seo-toronto',
  '/service-areas/calgary': '/ppc-ads-calgary',
  '/service-areas/seattle': '/service-areas',
  '/service-areas/victoria': '/local-seo-victoria',
  '/service-areas/kelowna': '/social-media-kelowna',
  '/service-areas/edmonton': '/seo-edmonton',
  '/service-areas/winnipeg': '/website-seo-winnipeg',
  '/service-areas/saskatoon': '/seo-saskatoon',
  '/service-areas/ottawa': '/seo-ottawa',
  '/service-areas/mississauga': '/ppc-ads-mississauga',
  '/service-areas/montreal': '/seo-montreal',
  '/service-areas/halifax': '/local-seo-halifax',
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const pathname = url.pathname.replace(/\/$/, '') || '/';
    let destination = redirects[pathname];

    if (!destination) {
      const servicesMatch = pathname.match(/^\/services\/([^/]+)$/);
      if (servicesMatch) destination = `/service/${servicesMatch[1]}`;
    }

    if (destination) {
      const redirectUrl = new URL(destination, url);
      redirectUrl.search = url.search;
      return Response.redirect(redirectUrl, 308);
    }

    return env.ASSETS.fetch(request);
  },
};
