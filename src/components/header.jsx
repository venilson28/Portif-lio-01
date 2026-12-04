import React, { useState, useEffect } from 'react';
import './header.css';
import { ExternalLink } from 'lucide-react';
import Logo from './Logo'; // Importando a logo aqui!

const Header = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`header-container ${scrolled ? 'header-scrolled' : ''}`}>
      <div className="header-content">
        
        {/* Renderizando a Logo aqui */}
        <div className="logo">
          <Logo size={36} />
        </div>

        <div className="header-right">
          <nav>
            <ul>
              <li><a href="#home"><span>01</span> Sobre</a></li>
              <li><a href="#about"><span>02</span> Skills</a></li>
              <li><a href="#skills"><span>03</span> Projetos</a></li>
              <li><a href="#projects"><span>04</span> Contatos</a></li>
             
            </ul>
          </nav>
          <div className="botoes">
            <button className="btn-fale-comigo">
              <span className='nome'>Fale comigo</span>
              <ExternalLink size={15} className="btn-icon" />
            </button>
          </div>
        </div>

      </div>
    </header>
  );
};

export default Header;