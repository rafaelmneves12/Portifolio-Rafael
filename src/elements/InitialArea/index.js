import profile from '../../assets/profile.jpg';
import fotoSite from '../../assets/fotoSite.png';

import './initialarea.css';
import '../area.css';

import { FaBootstrap, FaHtml5, FaCss3Alt, FaReact, FaWordpress, FaGitAlt, FaGithub, FaElementor } from 'react-icons/fa'
import { IoLogoJavascript } from "react-icons/io";

import { useRef, useEffect } from 'react';

export default function InitialArea(){
    const imgRef = useRef(null);


    useEffect(() => {
            // Animação da imagem de perfil
            if (imgRef.current) {
                imgRef.current.classList.add('animate-on-load');
            }
        }, []);



    return(
        <div className="area-container">

            <div id="sobre" className="profile-container">
                <div className="card-image">
                    <img src={profile} alt="profile" ref={imgRef} />
                </div>

                <div className="card-description">
                    <h2  style={{ textShadow: '2px 2px 2px  rgba(0, 0, 0, 0.5)' }}>Habilidades / Skills</h2>
                    <div className="description-skills">
                        <span>
                            <FaBootstrap size={20} color='#563D7C' />
                            Bootstrap
                        </span>
                        <span>
                            <FaHtml5 size={20} color='#E34C26' />
                            Html
                        </span>
                        <span>
                            <FaCss3Alt size={20} color='#264DE4' />
                            CSS
                        </span>
                        <span>
                            <IoLogoJavascript size={20} color='#F1E05A' />
                            JavaScript
                        </span>
                        <span>
                            <FaWordpress size={20} color='#2175BC' />
                            Wordpress
                        </span>
                        <span>
                            <FaElementor size={20} color='#b03db4ff' />
                            Elementor
                        </span>
                        <span>
                            <FaReact size={20} color='#61DAFB' />
                            React.js
                        </span>
                        <span>
                            <FaGitAlt size={20} color='#F05033' />
                            Git
                        </span>
                        <span>
                            <FaGithub size={20} color='#ffffffff' />
                            Github
                        </span>
                    </div>
                </div>
            </div>

            <br /><br /><br />

            <div className="paragraph-container">
                    <p>   Meu nome é Rafael, sou do Rio de Janeiro e curso <strong>Sistemas de Informação</strong> na área de TI. &nbsp;Atuo e me especializo
                        em <strong>desenvolvimento Front-end</strong>, utilizando tecnologias como React.js, JavaScript, HTML, CSS, WordPress, Bootstrap
                        e Elementor. &nbsp;Tenho grande interesse em criar interfaces modernas, responsivas e funcionais. &nbsp;Acredito que a prática
                        constante e a atualização contínua são fundamentais para entregar soluções criativas e eficientes no desenvolvimento web,
                        por isso sempre estou buscando aprimorar minhas habilidades e acompanhar as inovações do mercado.
                    </p>
                    <br />
                    <p>
                        Além da tecnologia, tenho uma forte paixão por idiomas e culturas. &nbsp;Possuo <strong>inglês nível A2 (básico)</strong>, que me permite manter
                        conversações simples, <strong>espanhol (intermediário)</strong> no qual consigo me comunicar de forma mais natural. &nbsp;Esse interesse
                        em aprender novas línguas também se conecta com meu desejo de morar fora do país e viver experiências internacionais,
                        ampliando minha visão de mundo e minha capacidade de colaborar em diferentes contextos culturais.

                    </p>
                </div>

        </div>
    )
}