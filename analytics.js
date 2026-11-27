/* ==========================================================================
   GA4 CONVERSION EVENTS
   One delegated click listener and one delegated submit listener on the
   document, so elements added after load (e.g. the shared footer script.js
   pulls in from footer.html) are tracked too. Every gtag call is guarded, so
   nothing breaks if analytics is blocked.

   Events: whatsapp_click, email_click, phone_click, cta_click,
           outbound_click, generate_lead
   ========================================================================== */
(function () {
  // Enquiry/booking forms -> generate_lead. The value is the form_name sent to GA4.
  var LEAD_FORMS = {
    '#leadForm': 'itinerary_request',   // pop-up on index.html
    '.contact-form': 'contact_enquiry'  // contact.html
  };

  // Main calls to action: every link to the enquiry page outside the header menu.
  var CTA_SELECTOR = 'a[href*="contact.html"]';

  function track(eventName, params) {
    if (typeof gtag === 'function') {
      gtag('event', eventName, params);
    }
  }

  // Visible text of a link, falling back to aria-label for icon-only links.
  function textOf(el) {
    var text = el.innerText || el.textContent || el.getAttribute('aria-label') || '';
    return text.replace(/\s+/g, ' ').trim().slice(0, 100);
  }

  document.addEventListener('click', function (e) {
    var link = e.target.closest && e.target.closest('a[href]');
    if (!link) return;

    var href = link.getAttribute('href');
    var url = link.href;

    if (/^https?:\/\/(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com)\//i.test(url) || /^whatsapp:/i.test(href)) {
      track('whatsapp_click', { link_url: url, link_text: textOf(link) });
    } else if (/^mailto:/i.test(href) || /^https:\/\/mail\.google\.com\/mail\/.*[?&]to=/i.test(url)) {
      // The footer's email address is a Gmail compose link, not mailto:
      track('email_click', { link_url: url, link_text: textOf(link) });
    } else if (/^tel:/i.test(href)) {
      track('phone_click', { link_url: url, link_text: textOf(link) });
    } else if (link.matches(CTA_SELECTOR) && !link.closest('header')) {
      track('cta_click', { button_text: textOf(link), link_url: url });
    } else if (/^https?:$/.test(link.protocol) && link.hostname !== location.hostname) {
      // Partner lodges, TripAdvisor, social profiles
      track('outbound_click', { link_url: url, link_domain: link.hostname, link_text: textOf(link) });
    }
  }, true);

  // Fires only after the browser's required-field validation passes.
  document.addEventListener('submit', function (e) {
    var form = e.target;
    for (var selector in LEAD_FORMS) {
      if (form.matches(selector)) {
        track('generate_lead', { form_name: LEAD_FORMS[selector], page_path: location.pathname });
        return;
      }
    }
  }, true);
})();
