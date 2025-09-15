import '../area.css';
import './idiomaarea.css';

import { useRef } from 'react';



export default function IdiomaArea({ nivelEspanhol = 40, nivelIngles = 30 }){
    const headingsRef = useRef([]); // array de refs   


    return(

            <div id="idioma" className='certificado-container'>
                    <h1 ref={(el => (headingsRef.current[1] = el))} style={{ textShadow: '2px 2px 2px  rgba(0, 0, 0, 0.5)' }}>Idiomas</h1>
                    <div className='container-barra'>
                        <div className='title-idioma'>
                            <h2>Inglês</h2><h3>Nível A2 - Conversação Básica</h3>
                            <h4 className='nivel-texto'>
                                {nivelIngles === 10
                                    ? "Conhecimento em 10%"
                                    : nivelIngles === 20
                                        ? "Conhecimento em 20%"
                                        : nivelIngles === 30
                                            ? "Conhecimento em 30%"
                                            : nivelIngles === 40
                                                ? "Conhecimento em 40%"
                                                : nivelIngles === 50
                                                    ? "Conhecimento em 50%"
                                                    : nivelIngles === 60
                                                        ? "Conhecimento em 60%"
                                                        : nivelIngles === 70
                                                            ? "Conhecimento em 70%"
                                                            : nivelIngles === 80
                                                                ? "Conhecimento em 80%"
                                                                : nivelIngles === 90
                                                                    ? "Conhecimento em 90%"
                                                                    : nivelIngles === 100
                                                                        ? "Conhecimento em 100%"
                                                                        : "Conhecimento em 0%"}
                            </h4>
                        </div>
                        <div className='barra-externa'>
                            <div className='barra-interna' style={{ width: `${nivelIngles}%` }}></div>
                        </div>
                    </div>

                    <div className='container-barra'>
                        <div className='title-idioma'>
                            <h2>Espanhol</h2><h3>Nível B1 - Conversação Intermediária</h3>
                            <h4 className='nivel-texto'>
                                {nivelEspanhol === 10
                                    ? "Conhecimento em 10%"
                                    : nivelEspanhol === 20
                                        ? "Conhecimento em 20%"
                                        : nivelEspanhol === 30
                                            ? "Conhecimento em 30%"
                                            : nivelEspanhol === 40
                                                ? "Conhecimento em 40%"
                                                : nivelEspanhol === 50
                                                    ? "Conhecimento em 50%"
                                                    : nivelEspanhol === 60
                                                        ? "Conhecimento em 60%"
                                                        : nivelEspanhol === 70
                                                            ? "Conhecimento em 70%"
                                                            : nivelEspanhol === 80
                                                                ? "Conhecimento em 80%"
                                                                : nivelEspanhol === 90
                                                                    ? "Conhecimento em 90%"
                                                                    : nivelEspanhol === 100
                                                                        ? "Conhecimento em 100%"
                                                                        : "Conhecimento em 0%"}
                            </h4>
                        </div>
                        <div className='barra-externa'>
                            <div className='barra-interna' style={{ width: `${nivelEspanhol}%` }}></div>
                        </div>
                    </div>
                </div>
    )
}