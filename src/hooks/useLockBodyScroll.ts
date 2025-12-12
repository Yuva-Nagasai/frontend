import { useEffect } from 'react';

/**
 * Locks page scroll while a mobile drawer/menu is open.
 * Pass `true` to disable body scrolling; it restores automatically on cleanup.
 */
const useLockBodyScroll = (isLocked: boolean) => {
  useEffect(() => {
    if (typeof document === 'undefined') return;

    const body = document.body;
    const html = document.documentElement;

    const previousBodyOverflow = body.style.overflow;
    const previousBodyPosition = body.style.position;
    const previousBodyWidth = body.style.width;
    const previousBodyTouchAction = body.style.touchAction;

    const previousHtmlOverflow = html.style.overflow;
    const previousHtmlPosition = html.style.position;
    const previousHtmlWidth = html.style.width;
    const previousHtmlTouchAction = html.style.touchAction;

    if (isLocked) {
      // Lock both html and body to prevent scrolling on mobile overlays
      html.style.overflow = 'hidden';
      html.style.position = 'relative';
      html.style.width = '100%';
      html.style.touchAction = 'none';

      body.style.overflow = 'hidden';
      body.style.position = 'relative';
      body.style.width = '100%';
      body.style.touchAction = 'none';
    } else {
      html.style.overflow = previousHtmlOverflow || '';
      html.style.position = previousHtmlPosition || '';
      html.style.width = previousHtmlWidth || '';
      html.style.touchAction = previousHtmlTouchAction || '';

      body.style.overflow = previousBodyOverflow || '';
      body.style.position = previousBodyPosition || '';
      body.style.width = previousBodyWidth || '';
      body.style.touchAction = previousBodyTouchAction || '';
    }

    return () => {
      html.style.overflow = previousHtmlOverflow || '';
      html.style.position = previousHtmlPosition || '';
      html.style.width = previousHtmlWidth || '';
      html.style.touchAction = previousHtmlTouchAction || '';

      body.style.overflow = previousBodyOverflow || '';
      body.style.position = previousBodyPosition || '';
      body.style.width = previousBodyWidth || '';
      body.style.touchAction = previousBodyTouchAction || '';
    };
  }, [isLocked]);
};

export default useLockBodyScroll;

