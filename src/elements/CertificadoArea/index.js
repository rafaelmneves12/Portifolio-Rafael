import '../area.css';
import './certificadoarea.css';

import { IoEyeSharp } from "react-icons/io5";

import { useState, useRef, useEffect } from 'react';

import certificadoExcel from '../../assets/certificadoExcel.png';
import certificadoPowerPoint from '../../assets/certificadoPowerPoint.png';
import certificadoWord from '../../assets/certificadoWord.png';
import automacao from '../../assets/automacao.png';
import fundamentosProgramacao from '../../assets/fundamentosProgramacao.png';
import paginaWeb from '../../assets/paginaWeb.png';
import certificadoReact from '../../assets/certificadoReact.jpg'

export default function CertificadoArea(){
    const [show, setShow] = useState(null); 
    const certificadoRef = useRef(null);
    const headingsRef = useRef([]);


    function OpenImg(imgSrc) {
        setShow(imgSrc);
    }


    function CloseImg() {
        setShow(null);
    }


    function PopCertificate() {
        if (show === 0) {
            return (
                <div class="modal fade" id="meuModal" tabindex="-1" aria-labelledby="tituloModal" aria-hidden="true">
                    <div class="modal-dialog modal-dialog-centered">
                        <div class="modal-content">

                            <div class="modal-header">
                                <h5 class="modal-title" id="tituloModal">Certificado</h5>
                                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Fechar"></button>
                            </div>

                            <div class="modal-footer">
                                <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Fechar</button>
                                <button type="button" class="btn btn-success">Imprimir</button>
                            </div>

                        </div>
                    </div>
                </div>
            )
        }
    }


    



    return(
        <div className="area-container">
        
        <div id="certificados" className='certificado-container'>
            <h1 ref={(el => (headingsRef.current[0] = el))} style={{ textShadow: '2px 2px 2px  rgba(0, 0, 0, 0.5)' }}> Certificados</h1>
            <div className='card-certificado'>
                <div className='area-certificado'>
                    <div className='container-img' onClick={() => OpenImg(certificadoReact)}>
                        <img src={certificadoReact} />
                        <IoEyeSharp />
                    </div>
                    <h4 onClick={() => OpenImg(certificadoReact)}>
                        <p>2025 - Udemy por Matheus Fraga</p>
                        <IoEyeSharp /> React do Zero ao Avançado na Prática
                    </h4>
                </div>
                <div className='area-certificado'>
                    <div className='container-img' onClick={() => OpenImg(certificadoExcel)}>
                        <img src={certificadoExcel} />
                        <IoEyeSharp />
                    </div>
                    <h4 onClick={() => OpenImg(certificadoExcel)}>
                        <p>2025 - Fundação Bradesco</p>
                        <IoEyeSharp /> Excel - Office
                    </h4>
                </div>
                <div className='area-certificado'>
                    <div className='container-img' onClick={() => OpenImg(certificadoPowerPoint)}>
                        <img src={certificadoPowerPoint} />
                        <IoEyeSharp />
                    </div>
                    <h4 onClick={() => OpenImg(certificadoPowerPoint)}>
                        <p>2025 - Fundação Bradesco</p>
                        <IoEyeSharp /> Power Point - Office
                    </h4>
                </div>
                <div className='area-certificado'>
                    <div className='container-img' onClick={() => OpenImg(certificadoWord)}>
                        <img src={certificadoWord} />
                        <IoEyeSharp />
                    </div>
                    <h4 onClick={() => OpenImg(certificadoWord)}>
                        <p>2025 - Fundação Bradesco</p>
                        <IoEyeSharp /> Word - Office
                    </h4>
                </div>
                <div className='area-certificado'>
                    <div className='container-img' onClick={() => OpenImg(automacao)}>
                        <img src={automacao} />
                        <IoEyeSharp />
                    </div>
                    <h4 onClick={() => OpenImg(automacao)}>
                        <p>2025 - Grasshooper</p>
                        <IoEyeSharp /> Automação Básica
                    </h4>
                </div>
                <div className='area-certificado'>
                    <div className='container-img' onClick={() => OpenImg(fundamentosProgramacao)}>
                        <img src={fundamentosProgramacao} />
                        <IoEyeSharp />
                    </div>
                    <h4 onClick={() => OpenImg(fundamentosProgramacao)}>
                        <p>2025 - Grasshooper</p>
                        <IoEyeSharp /> Fundamentos de Programação
                    </h4>
                </div>
                <div className='area-certificado'>
                    <div className='container-img' onClick={() => OpenImg(paginaWeb)}>
                        <img src={paginaWeb} />
                        <IoEyeSharp />
                    </div>
                    <h4 onClick={() => OpenImg(paginaWeb)}>
                        <p>2025 - Grasshooper</p>
                        <IoEyeSharp /> Introdução a Pagina Web

                    </h4>
                </div>
                {show && (
                    <div className="modal">
                        <span className="close" onClick={CloseImg}>&times;</span>
                        <img
                            src={show} // Troque pela sua imagem
                            alt="react"
                            className="modal-content"
                        />
                    </div>
                )}
            </div>
        </div>                                                                                                     

        </div>
    );
}