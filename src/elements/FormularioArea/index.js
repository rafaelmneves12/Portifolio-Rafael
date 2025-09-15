import '../area.css';
import './formularioarea.css';

import { useRef } from 'react';

export default function FormularioArea() {
    const headingsRef = useRef([]); // array de refs   


    return (
        <div className="area-container">

            <div id="contato" className="form-container">
                <h1 ref={(el => (headingsRef.current[1] = el))} style={{ textShadow: '2px 2px 2px  rgba(0, 0, 0, 0.5)', color: '#fff'}}>Entre em Contato</h1>
                <div className="text-container">
                    <div className="text-area">
                        <h3>Deixe Um E-mail Para:</h3>
                        <p>rafaelnevesrj12@gmail.com</p>
                    </div>

                    <div className="text-area">
                        <h3>Entre em Contato Pelo Telefone:</h3>
                        <p>(21) 97707-2215</p>
                    </div>
                </div>
            </div>

        </div>
    );
};