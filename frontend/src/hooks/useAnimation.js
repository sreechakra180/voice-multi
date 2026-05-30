import { useState, useEffect } from 'react';

export function useAnimation() {
  const [circleStyle, setCircleStyle] = useState({
    background: '#4a5568',
    animation: 'none',
    boxShadow: 'none'
  });

  const startAnimation = (type) => {
    switch (type) {
      case 'listening':
        setCircleStyle({
          background: 'radial-gradient(circle, #00f, #0ff)',
          animation: 'pulse 1.5s infinite',
          boxShadow: '0 0 20px rgba(0, 255, 255, 0.7)'
        });
        break;
      case 'speaking':
        setCircleStyle({
          background: 'radial-gradient(circle, #f00, #ff0)',
          animation: 'spin 1s linear infinite',
          boxShadow: '0 0 20px rgba(255, 255, 0, 0.7)'
        });
        break;
      case 'processing':
        setCircleStyle({
          background: 'radial-gradient(circle, #800080, #ff00ff)',
          animation: 'pulse 1.5s infinite',
          boxShadow: '0 0 20px rgba(255, 0, 255, 0.7)'
        });
        break;
      default:
        setCircleStyle({
          background: '#4a5568',
          animation: 'none',
          boxShadow: 'none'
        });
    }
  };

  const stopAnimation = () => {
    setCircleStyle({
      background: '#4a5568',
      animation: 'none',
      boxShadow: 'none'
    });
  };

  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      @keyframes spin {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
      }
      @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.05); }
        100% { transform: scale(1); }
      }
    `;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
    };
  }, []);

  return { circleStyle, startAnimation, stopAnimation };
}