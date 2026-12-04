import React from 'react'
import Typewriter from 'typewriter-effect'
import './Hero.css'
import Btn from './Btn'

const Hero = () => {
  return (
    <div className="hero">
      <div className="hero-content">
        <div className="apresentacao">

          <p className='circulos'>
            <div className="circulo"></div>
            DISPONÍVEL PARA NOVOS PROJETOS
            <div className="linha-decorativa"></div>
          </p>
          <p><span>OLÁ, EU SOU</span></p>
        </div>

        <h1>   {/* Desenvolvedor{' '}
          <span>
          
            <Typewriter
              options={{
                strings: ['Front-end', 'React', 'Next.js', 'UI/UX'],
                autoStart: true,
                loop: true,
                delay: 145,
                deleteSpeed: 50,
              }}
            />
          </span>*/}
          Venilson <span className='sobre-nome'>Paula</span><span className='ponto-final'>.</span>
        </h1>

        <p className="tech-stack">Front-end developer <span>/</span>  UI enthusiast</p>

        <p>Transformo ideias em experiências digitais claras, rápidas e com personalidade.</p>

        <div className="hero-buttons">
          <Btn id="projects" text="Ver Projetos" href="#projects" />
          <Btn id="github-btn" text="GitHub" showIcon={true} href="https://github.com/seu-usuario" />
        </div>
      </div>{/*    <div className="code-card">
        <p>
          <span className="line-number">01</span>{' '}
          <span className="keyword">const</span> <span className="variable">designer</span>  = {'{'}
        </p>
        <p className="indent">
          <span className="property">name</span>: <span className="string">'Venilson'</span>,
        </p>
        <p className="indent">
          <span className="property">focus</span>: <span className="string">'Front-end'</span>,
        </p>
        <p className="indent">
          <span className="property">available</span>: <span className="boolean">true</span>
        </p>
        <p>{'}'}</p>
      </div>*/}
     <div className="code-card">
  <div className="line-number-col">
    <span>01</span>

  </div>

  <div className="code-content">
    <Typewriter
      onInit={(typewriter) => {
        typewriter
          .changeDelay(120)
          .typeString('<span class="keyword">const</span> <span class="variable">developer</span> = <span class="punctuation">&#123;</span><br/>')
          .pauseFor(300)
          .typeString('&nbsp;&nbsp;<span class="property">name</span><span class="punctuation">:</span> <span class="string">\'Venilson\'</span><span class="punctuation">,</span><br/>')
          .pauseFor(200)
          .typeString('&nbsp;&nbsp;<span class="property">focus</span><span class="punctuation">:</span> <span class="string">\'Front-end\'</span><span class="punctuation">,</span><br/>')
          .pauseFor(200)
          .typeString('&nbsp;&nbsp;<span class="property">available</span><span class="punctuation">:</span> <span class="boolean">true</span><br/>')
          .pauseFor(300)
          .typeString('<span class="punctuation">&#125 ;</span>')
          .start();
      }}
      options={{
        autoStart: true,
        loop: false,
        cursor: '|'
      }}
    />
  </div>
</div>

    </div>
  )
}

export default Hero