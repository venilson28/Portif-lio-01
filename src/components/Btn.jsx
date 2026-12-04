import React from 'react'
import './Btn.css'
import { ArrowUpRight } from 'lucide-react'

const Btn = ({ id, text, className = '', showIcon = true, href, children }) => {
  const content = (
    <>
      <span>{text}</span>
      {showIcon && <ArrowUpRight size={18} />}
      {children}
    </>
  );

  if (href) {
    return (
      <a 
        id={id} 
        href={href} 
        className={`btn-base ${className}`} 
        target="_blank" 
        rel="noopener noreferrer"
      >
        {content}
      </a>
    );
  }

  return (
    <button id={id} className={`btn-base ${className}`}>
      {content}
    </button>
  );
}

export default Btn