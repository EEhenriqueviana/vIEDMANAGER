import logo from "./assets/logo.svg";
import { useState, useEffect } from "react";
import VisaoGeral from "./pages/VisaoGeral";
import VIEDs from "./pages/vIEDs"; 
import Config from "./pages/config";
import Logs from "./pages/logs";
import Loja from "./pages/loja";
import Login from "./pages/login"; // Importação do componente de Login

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const check = () => {
      const desktopContainer = document.querySelector("header .xl\\:flex");
      if (!desktopContainer) return setIsDesktop(false);
      const visible = window.getComputedStyle(desktopContainer).display !== "none";
      setIsDesktop(visible);
    };
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);
  
  // Estado para controlar qual tela está ativa
  const [telaAtiva, setTelaAtiva] = useState("visao-geral");

  // Função auxiliar para renderizar o componente correto
  const renderizarTela = () => {
    switch (telaAtiva) {
      case "visao-geral":
        return <VisaoGeral />;
      case "vieds":
        return <VIEDs />;
      case "config":
        return <Config />;
      case "logs":
        return <Logs />;
      case "loja":
        return <Loja />;
      case "login":
        return <Login />;
      default:
        return <VisaoGeral />;
    }
  };

  // Função para mudar de tela e fechar o menu mobile
  const navegarPara = (tela) => {
    setTelaAtiva(tela);
    setIsMenuOpen(false); 
  };

  return (
    <div className="w-full min-h-screen bg-linear-to-r from-gray-400 to-white">
      <header className="flex justify-between items-center text-black py-6 px-8 md:px-24 bg-white drop-shadow-md z-50 relative">

        {/* Grupo da Esquerda: Logo + Título */}
        <div className="flex items-center gap-4">
          <a href="#" onClick={(e) => { e.preventDefault(); navegarPara("visao-geral"); }}>
            <img src={logo} alt="Logo" className="w-10 hover:scale-105 transition-all" />
          </a>
          <h1 className="text-2xl font-bold cursor-pointer" onClick={() => navegarPara("visao-geral")}>
            vIED MANAGER
          </h1>
        </div>

        {/* Grupo do Centro/Direita: Menu Desktop */}
        <div className="hidden xl:flex items-center gap-8">
          <ul className="flex items-center gap-6 font-semibold text-base">
            <li 
              onClick={() => navegarPara("visao-geral")}
              className={`p-3 rounded-md transition-all cursor-pointer ${telaAtiva === "visao-geral" ? "bg-gray-500 text-white" : "hover:bg-gray-400 hover:text-white"}`}
            >
              VISÃO GERAL
            </li>
            <li 
              onClick={() => navegarPara("vieds")}
              className={`p-3 rounded-md transition-all cursor-pointer ${telaAtiva === "vieds" ? "bg-gray-500 text-white" : "hover:bg-gray-400 hover:text-white"}`}
            >
              vIEDs
            </li>
            <li 
              onClick={() => navegarPara("config")}
              className={`p-3 rounded-md transition-all cursor-pointer ${telaAtiva === "config" ? "bg-gray-500 text-white" : "hover:bg-gray-400 hover:text-white"}`}
            >
              CONFIGURAÇÕES
            </li>
            <li 
              onClick={() => navegarPara("logs")}
              className={`p-3 rounded-md transition-all cursor-pointer ${telaAtiva === "logs" ? "bg-gray-500 text-white" : "hover:bg-gray-400 hover:text-white"}`}
            >
              LOGs
            </li>
            <li 
              onClick={() => navegarPara("loja")}
              className={`p-3 rounded-md transition-all cursor-pointer ${telaAtiva === "loja" ? "bg-gray-500 text-white" : "hover:bg-gray-400 hover:text-white"}`}
            >
              LOJA
            </li>
          </ul>

          {/* Botão de Login Desktop */}
          <button 
            onClick={() => navegarPara("login")}
            className={`px-5 py-2.5 font-semibold rounded-md border transition-all cursor-pointer ${telaAtiva === "login" ? "bg-gray-700 text-white border-gray-700" : "border-gray-500 text-gray-700 hover:bg-gray-500 hover:text-white"}`}
          >
            LOGIN
          </button>
        </div>

        {/* Ícone do Menu Mobile */}
        <i
          className={`bx bx-menu ${isMenuOpen || isDesktop ? "hidden" : "block"} xl:hidden text-5xl cursor-pointer`}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        ></i>

        {/* Menu Mobile Dropdown */}
        <div className={`absolute xl:hidden top-24 left-0 w-full bg-white flex flex-col items-center gap-4 font-semibold text-lg transition-all duration-300 pb-6 shadow-md ${isMenuOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"}`}>
          <li onClick={() => navegarPara("visao-geral")} className="list-none w-full text-center p-4 hover:bg-gray-400 hover:text-white transition-all cursor-pointer">VISÃO GERAL</li>
          <li onClick={() => navegarPara("vieds")} className="list-none w-full text-center p-4 hover:bg-gray-400 hover:text-white transition-all cursor-pointer">vIEDs</li>
          <li onClick={() => navegarPara("config")} className="list-none w-full text-center p-4 hover:bg-gray-400 hover:text-white transition-all cursor-pointer">CONFIGURAÇÕES</li>
          <li onClick={() => navegarPara("logs")} className="list-none w-full text-center p-4 hover:bg-gray-400 hover:text-white transition-all cursor-pointer">LOGs</li>
          <li onClick={() => navegarPara("loja")} className="list-none w-full text-center p-4 hover:bg-gray-400 hover:text-white transition-all cursor-pointer">LOJA</li>
          
          {/* Botão de Login Mobile */}
          <div className="w-full px-8 mt-2">
            <button 
              onClick={() => navegarPara("login")}
              className={`w-full py-3 font-semibold rounded-md border text-center transition-all cursor-pointer ${telaAtiva === "login" ? "bg-gray-600 text-white border-gray-600" : "border-gray-500 text-gray-700 hover:bg-gray-500 hover:text-white"}`}
            >
              LOGIN
            </button>
          </div>
        </div>

      </header>
      
      {/* Última DIV: Renderiza dinamicamente o componente selecionado */}
      <div className="p-6 md:p-12">
        {renderizarTela()}
      </div>
      <p className="text-center text-gray-500 text-sm py-4">© 2026 vIED MANAGER - Henrique Viana Bastos. Todos os direitos reservados.</p>
    </div>
  );
}
export default App;