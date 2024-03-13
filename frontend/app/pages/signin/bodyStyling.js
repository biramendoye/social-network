// hooks/useBodyStyling.js
import { useEffect } from 'react';

const useBodyStyling = () => {
 useEffect(() => {
    const originalStyle = {
      display: document.body.style.display,
      alignItems: document.body.style.alignItems,
      justifyContent: document.body.style.justifyContent,
      minHeight: document.body.style.minHeight,
      overflow: document.body.style.overflow,
      background: document.body.style.background,
    };

    document.body.style.display = 'flex';
    document.body.style.alignItems = 'center';
    document.body.style.justifyContent = 'center';
    document.body.style.minHeight = '100vh';
    document.body.style.overflow = 'hidden';
    document.body.style.background = '-webkit-linear-gradient(bottom, #0250c5, #d43f8d)';

    return () => {
      document.body.style.display = originalStyle.display;
      document.body.style.alignItems = originalStyle.alignItems;
      document.body.style.justifyContent = originalStyle.justifyContent;
      document.body.style.minHeight = originalStyle.minHeight;
      document.body.style.overflow = originalStyle.overflow;
      document.body.style.background = originalStyle.background;
    };
 }, []);
};

export default useBodyStyling;
