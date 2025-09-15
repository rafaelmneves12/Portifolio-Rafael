import './mainContent.css';

import { useEffect, useRef, useState } from 'react'

import ProjetoArea from '../../elements/ProjetoArea';
import CertificadoArea from '../../elements/CertificadoArea';
import IdiomaArea from '../../elements/IdiomaArea';
import InitialArea from '../../elements/InitialArea';
import FormularioArea from '../../elements/FormularioArea';


export default function MainContent() {
    const imgRef = useRef(null);
    const headingsRef = useRef([]); // array de refs    


    useEffect(() => {

        // Efeito de linha no h1
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("animate-line");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.5 }
        );

        headingsRef.current.forEach((el) => {
            if (el) observer.observe(el);
        });

        return () => observer.disconnect();
    }, []);


    


    return (
        <div className="main-content">
            <div className='container-secundary'>
                
                <InitialArea/>


                <ProjetoArea/>


                <CertificadoArea/>


                <IdiomaArea/>

                <FormularioArea/>

            </div>
        </div>
    );
}