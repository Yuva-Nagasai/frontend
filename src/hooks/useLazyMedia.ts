import { useEffect } from 'react';

const TRANSPARENT_PLACEHOLDER =
  'data:image/gif;base64,R0lGODlhAQABAAAAACw=';

const isPriorityImage = (img: HTMLImageElement) =>
  img.dataset.priority === 'true' || img.classList.contains('hero-priority');

export const useLazyMedia = () => {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const images = Array.from(document.querySelectorAll<HTMLImageElement>('img'));
    const backgroundTargets = Array.from(
      document.querySelectorAll<HTMLElement>('[data-bg-src]')
    );

    const imageObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const img = entry.target as HTMLImageElement;
          const dataSrc = img.dataset.src;
          const dataSrcSet = img.dataset.srcset;
          const dataSizes = img.dataset.sizes;

          const parentPicture =
            img.parentElement && img.parentElement.tagName.toLowerCase() === 'picture'
              ? (img.parentElement as HTMLPictureElement)
              : null;
          if (parentPicture) {
            const sources = Array.from(parentPicture.querySelectorAll<HTMLSourceElement>('source'));
            sources.forEach((source) => {
              if (source.dataset.srcset) {
                source.srcset = source.dataset.srcset;
              }
              if (source.dataset.sizes) {
                source.sizes = source.dataset.sizes;
              }
              if (source.dataset.type) {
                source.type = source.dataset.type;
              }
            });
          }

          if (dataSrc) {
            img.src = dataSrc;
          }

          if (dataSrcSet) {
            img.srcset = dataSrcSet;
          }

          if (dataSizes) {
            img.sizes = dataSizes;
          }

          img.removeAttribute('data-placeholder-active');
          imageObserver.unobserve(img);
        });
      },
      { rootMargin: '300px 0px', threshold: 0.05 }
    );

    const bgObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const node = entry.target as HTMLElement;
          const bg = node.dataset.bgSrc;
          const bgWebp = node.dataset.bgWebp;
          const bgAvif = node.dataset.bgAvif;

          if (bgAvif || bgWebp) {
            const sources = [
              bgAvif ? `url("${bgAvif}") type("image/avif")` : null,
              bgWebp ? `url("${bgWebp}") type("image/webp")` : null,
              bg ? `url("${bg}") type("image/jpeg")` : null,
            ]
              .filter(Boolean)
              .join(', ');

            if (sources) {
              node.style.backgroundImage = `image-set(${sources})`;
            }
          } else if (bg) {
            node.style.backgroundImage = `url("${bg}")`;
          }

          bgObserver.unobserve(node);
        });
      },
      { rootMargin: '400px 0px', threshold: 0.1 }
    );

    images.forEach((img) => {
      if (isPriorityImage(img)) return;

      const existingSrc = img.getAttribute('src');
      if (!img.dataset.src && existingSrc) {
        img.dataset.src = existingSrc;
      }

      const existingSrcset = img.getAttribute('srcset');
      if (existingSrcset && !img.dataset.srcset) {
        img.dataset.srcset = existingSrcset;
        img.removeAttribute('srcset');
      }

      const existingSizes = img.getAttribute('sizes');
      if (existingSizes && !img.dataset.sizes) {
        img.dataset.sizes = existingSizes;
        img.removeAttribute('sizes');
      }

      if (!img.dataset.skipPlaceholder && img.dataset.src) {
        img.dataset.placeholderActive = 'true';
        img.src = img.dataset.placeholder || TRANSPARENT_PLACEHOLDER;
      }

      img.loading = 'lazy';
      img.decoding = 'async';
      img.setAttribute('fetchpriority', 'low');

      imageObserver.observe(img);
    });

    backgroundTargets.forEach((node) => {
      bgObserver.observe(node);
    });

    return () => {
      imageObserver.disconnect();
      bgObserver.disconnect();
    };
  }, []);
};

export default useLazyMedia;

