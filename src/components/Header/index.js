import React, { useRef, useEffect, useState } from 'react';
import './header.css';
import profile from '../../assets/profile.jpg';

import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { AiFillInstagram } from 'react-icons/ai';
import { MdEmail } from 'react-icons/md';

export default function Header() {
  const [activeSection, setActiveSection] = useState('');


  useEffect(() => {
  const sections = ['sobre', 'projetos', 'certificados', 'idioma', 'contato'];

  const handleScroll = () => {
    const scrollPosition = window.scrollY + window.innerHeight / 3;

    let foundSection = '';

    sections.forEach((id) => {
      const section = document.getElementById(id);
      if (section) {
        const offsetTop = section.offsetTop;
        const offsetBottom = offsetTop + section.offsetHeight;

        if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
          foundSection = id;
        }
      }
    });

    if (foundSection && foundSection !== activeSection) {
      setActiveSection(foundSection);
    }
  };

  window.addEventListener('scroll', handleScroll);
  handleScroll(); // chama ao montar
  return () => window.removeEventListener('scroll', handleScroll);
}, [activeSection]);





  return (
    <div className="container">

      <div className="info-container">
        <h1 style={{ textShadow: '2px 2px 2px  rgba(0, 0, 0, 0.5)' }}>Rafael Neves</h1>
        <h3>Desenvolvedor Front-end</h3>
        <p>Transformamos ideias em experiências digitais interativas e memoráveis. </p>
      </div>


      <div className="btn-container">
        <a href="#sobre" className={activeSection === 'sobre' ? 'active' : ''}>Sobre</a>
        <a href="#projetos" className={activeSection === 'projetos' ? 'active' : ''}>Projetos</a>
        <a href="#certificados" className={activeSection === 'certificados' ? 'active' : ''}>Certificados</a>
        <a href="#idioma" className={activeSection === 'idioma' ? 'active' : ''}>Idioma</a>
        <a href="#contato" className={activeSection === 'contato' ? 'active' : ''}>Contato</a>
      </div>


      <div className="icon-container">
        <a href="www.linkedin.com/in/rafael-mattos-neves-97a180274" target="_blank" rel="noopener noreferrer">
          <FaLinkedin size={30} />
        </a>
        <a href="https://github.com/rafaelmneves12" target="_blank" rel="noopener noreferrer">
          <FaGithub size={30} />
        </a>
        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
          <AiFillInstagram size={30} />
        </a>
        <a href="https://mail.google.com/mail/?view=cm&fs=1&to=rafaelnevesrj12@gmail.com" target="_blank">
          <MdEmail size={30} />
        </a>
      </div>
    </div>
  );
}
