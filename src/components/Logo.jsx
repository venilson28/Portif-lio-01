import React from 'react';
import './Logo.css';

const Logo = ({ size = 36, className = "" }) => {
  return (
    <div className="brand-container">
      {/* Ícone SVG Original */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`brand-svg ${className}`}
      >
        {/* Fundo Arredondado */}
        <rect width="100" height="100" rx="16" fill="#080808" />
        
        {/* Elementos em Laranja */}
        <rect x="25" y="25" width="20" height="20" rx="2" fill="#ee6c02" />
        <rect x="25" y="55" width="20" height="20" rx="2" fill="#ee6c02" />
        <path d="M50 25H75L50 50V25Z" fill="#ee6c02" />
        <path d="M50 50L75 75H50V50Z" fill="#ee6c02" />
      </svg>

      {/* Identidade Visual em Texto */}
    <div className="brand-text">
 
</div>
    </div>
  );
};

export default Logo;