
import './SobreMim.css'
import Perfil from '../assets/perfil.png'
import { ArrowUpRight } from 'lucide-react'

const SobreMim = () => {
    return (
        <div className='base'>
            <div className="titulo">
                <p>01</p>
                <div className="linha-decorativa"></div>
                <p>um pouco sobre mim</p>
            </div>
            <div className="sobreMim">


                <div className="text">
                      <h1>Construo com intenção.</h1>
                    <h2>Sou um desenvolvedor front-end apaixonado por transformar problemas complexos em produtos digitais simples de usar e bons de sentir.</h2>

                </div>
                <div className="sub-text">
                    <div className="mais-sobre-mim">
                        <p>Minha trajetória começou com curiosidade e um editor de código aberto. Hoje, trabalho entre design e tecnologia para criar interfaces que equilibram estética, performance e propósito.</p>
                        <a href=""><span>Mais  sobre mim <ArrowUpRight size={13} color="#ff7700" className='abolt' /></span></a>
                    </div>
                </div>


            </div>
        </div>
    )
}

export default SobreMim
