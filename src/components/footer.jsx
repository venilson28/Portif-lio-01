import React from 'react'
import { FaGithub, FaLinkedin, FaInstagram, FaEnvelope, FaGlobe } from 'react-icons/fa'
import { Code2 } from 'lucide-react'
import './footer.css'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Linha Superior: Redes sociais à esquerda e Callout/Idioma à direita */}
        <div className="footer-top">
          <div className="social-links">
            <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub">
              <FaGithub size={18} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <FaLinkedin size={18} />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
              <FaInstagram size={18} />
            </a>
            <a href="mailto:contato@email.com" aria-label="E-mail">
              <FaEnvelope size={18} />
            </a>
          </div>

          <div className="footer-actions">
            <a href="https://github.com" target="_blank" rel="noreferrer" className="feedback-link">
              <span>Veja este projeto no</span>
              <strong><FaGithub size={15} /> GitHub</strong>
            </a>
            <div className="lang-selector">
              <FaGlobe size={16} />
              <span>PT-BR</span>
            </div>
          </div>
        </div>

        {/* Linha do Meio: Links Rápidos */}
        <div className="footer-middle">
        
          <a href="#about"><span>01</span> Sobre</a>
          <a href="#skills"><span>02</span> Skills</a>
          <a href="#projects"><span>03</span> Projetos</a>
          <a href="#contact"><span>04</span> Contato</a>
        </div>

        {/* Linha Inferior: Copyright e Créditos Dev */}
        <div className="footer-bottom">
          <p className="copyright">
            Copyright © 2026 Venilson de Paula. Todos os direitos reservados.
          </p>
          <p className="credits">
            Desenvolvido com <Code2 size={14} className="code-icon" /> React & JetBrains Mono
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer