// Google Analytics event tracking utility
export const trackEvent = (eventName: string, eventData?: Record<string, any>) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', eventName, eventData || {});
  }
};

// Track specific user interactions
export const trackArticleClick = (articleTitle: string) => {
  trackEvent('article_click', {
    article_title: articleTitle,
    event_category: 'engagement',
  });
};

export const trackContactFormSubmit = (formType: string) => {
  trackEvent('contact_form_submit', {
    form_type: formType,
    event_category: 'conversion',
  });
};

export const trackWhatsAppClick = () => {
  trackEvent('whatsapp_click', {
    event_category: 'engagement',
  });
};

export const trackInstagramClick = () => {
  trackEvent('instagram_click', {
    event_category: 'engagement',
  });
};

export const trackAgendamentoClick = () => {
  trackEvent('agendamento_click', {
    event_category: 'conversion',
  });
};

export const trackBlogCategoryFilter = (category: string) => {
  trackEvent('blog_category_filter', {
    category: category,
    event_category: 'engagement',
  });
};

export const trackMapView = () => {
  trackEvent('map_view', {
    event_category: 'engagement',
  });
};

export const trackNewsletterSignup = () => {
  trackEvent('newsletter_signup', {
    event_category: 'conversion',
  });
};
