import '../area.css';
import './projetoarea.css';

import fotoSite from '../../assets/fotoSite.png';
import fotoFilme from '../../assets/fotoFilme.png';
import fotoUsuario1 from '../../assets/fotoUsuario1.PNG';

import { MdArrowOutward } from "react-icons/md";


export default function ProjetoArea(){

    
    return(
        <div className="area-container">

            <div id="projetos" className="card-container">
                <div className="card-data">
                    <span>2024</span>
                    <div className="card-img" onClick={() => window.location.href = 'https://importsgtt.com/'}>
                        <img src={fotoSite} />
                        <MdArrowOutward />
                    </div>
                </div>
                <div className="card-conteudo">
                    <div className="title-card">
                        <h3  style={{ textShadow: '2px 2px 2px  rgba(0, 0, 0, 0.5)' }}>E-coomerce Para Loja de Roupa - ImportsGtt</h3>
                        <MdArrowOutward />
                    </div>
                    <p>Criei um site de e-commerce desenvolvido com WordPress, <strong>Html, Css e JavaScript,</strong> utilizando plugins para aprimorar recursos
                        e funcionalidades. O projeto conta com design <strong>responsivo para desktop e mobile</strong>, portabilidade otimizada, cadastro e gerenciamento de produtos,
                        além de campanhas promocionais com descontos e cupons não acumulativos. Implementei <strong>filtros avançados por cor, modelo, marca e tamanho</strong>, sistema
                        de autenticação de usuários,
                        integração com métodos de pagamento e estratégias para melhorar a experiência do cliente,
                        garantindo um funcionamento completo e eficiente da plataforma.</p>
                    <div className="card-skills">
                        <span>JavaScript</span>
                        <span>Wordpress</span>
                        <span>HTML and CSS</span>
                        <span>Plugins</span>
                        <span>Hospedagem</span>
                    </div>
                </div>
            </div>

            <div className="card-container">
                <div className="card-data">
                    <span>2025</span>
                    <div className="card-img" onClick={() => window.location.href = 'https://filmaria-nine.vercel.app/'}>
                        <img src={fotoFilme} />
                        <MdArrowOutward />
                    </div>
                </div>
                <div className="card-conteudo">
                    <div className="title-card">
                        <h3 style={{ textShadow: '2px 2px 2px  rgba(0, 0, 0, 0.5)' }}>WebSite de Catalogo de Filmes - Prime Flix</h3>
                        <MdArrowOutward />
                    </div>
                    <p>Este site é um <strong>catalogo de filmes</strong> desenvolvido com <strong>React.js, JavaScript, Html, Css</strong>. Neste website foi utilizado 
                    também funcionalidades de manipulação de <strong>API</strong>, onde ele acessa uma api publica de filmes, trazendo informações atualizadas sobre os filmes
                    de lançamento e em cartaz nos cinemas.</p>
                    <div className="card-skills">
                        <span>javaScript</span>
                        <span>React.js</span>
                        <span>HTML and CSS</span>
                        <span>Git and Github</span>
                        <span>Vercel</span>
                    </div>
                </div>
            </div>

            <div className="card-container">
                <div className="card-data">
                    <span>2025</span>
                    <div className="card-img" onClick={() => window.location.href = 'https://projeto-usuario-area-dbma.vercel.app/'}>
                        <img src={fotoUsuario1} />
                        <MdArrowOutward />
                    </div>
                </div>
                <div className="card-conteudo">
                    <div className="title-card">
                        <h3 style={{ textShadow: '2px 2px 2px  rgba(0, 0, 0, 0.5)' }}>WebSite de Catalogo de Filmes - Prime Flix</h3>
                        <MdArrowOutward />
                    </div>
                    <p>Este website foi criado com <strong>React.js, javaScript, Html, Css</strong>. Nele conseguimos observar algumas funcionalidades como: <strong>autenticação de usuário, 
                        restrição de página por usuário, cadastro de informações no firework, tabelas com atualização instantanea de processos</strong>. Website criado com intuito
                        de aprimoração de habilidades.</p>
                    <div className="card-skills">
                        <span>javaScript</span>
                        <span>React.js</span>
                        <span>HTML and CSS</span>
                        <span>Git and Github</span>
                        <span>Vercel</span>
                    
                    </div>
                </div>
            </div>

        
        </div>
    );
}