import React, { useEffect } from 'react';
import { useStore } from '../context/StoreContext';
import { isPendingWhatsAppHref, WHATSAPP_PENDING_MESSAGE } from '../data/whatsapp';

/**
 * Guards every WhatsApp action while the store line is unconfigured.
 *
 * Rather than rewriting ~25 WhatsApp anchors across the storefront, all of them
 * route through `buildWhatsAppUrl()`, which resolves to `#whatsapp-pending` when
 * no owner-confirmed number exists. This listener turns those clicks into a clear
 * explanation instead of opening a chat with an invented number. Once
 * `VITE_WHATSAPP_NUMBER` is set the anchors become real `wa.me` links and this
 * guard never matches.
 */
export const WhatsAppPendingGuard: React.FC = () => {
  const { lang, showToast } = useStore();

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (event.defaultPrevented) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest('a');
      if (!anchor) return;
      if (!isPendingWhatsAppHref(anchor.getAttribute('href'))) return;
      event.preventDefault();
      event.stopPropagation();
      showToast(WHATSAPP_PENDING_MESSAGE[lang]);
    };

    document.addEventListener('click', handleClick, true);
    return () => document.removeEventListener('click', handleClick, true);
  }, [lang, showToast]);

  return null;
};
