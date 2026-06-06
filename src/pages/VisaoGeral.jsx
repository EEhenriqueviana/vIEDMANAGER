import { useState } from "react";
import unifilar from "../assets/unifilar.svg";
import unifilar_13 from "../assets/unifilar_13.8.svg";

function VisaoGeral() {
  // Estado para controlar qual aba está ativa ('138' ou '13.8')
  const [abaAtiva, setAbaAtiva] = useState("138");

  return (
    <div className="mx-4 md:mx-32 mt-8 p-6 bg-white rounded-2xl drop-shadow-md flex flex-col">
      
      <header className="flex justify-between items-center text-black py-4 px-6 bg-gray-200 rounded-xl drop-shadow-sm mb-6">
        <ul className="flex items-center gap-6 font-semibold text-base">
          
          {/* Opção 138kV */}
          <li 
            onClick={() => setAbaAtiva("138")}
            className={`p-3 rounded-md transition-all cursor-pointer ${
              abaAtiva === "138" 
                ? "bg-gray-400 text-white" 
                : "hover:bg-gray-400 hover:text-white"
            }`}
          >
            138kV
          </li>
          
          {/* Opção 13,8kV */}
          <li 
            onClick={() => setAbaAtiva("13.8")}
            className={`p-3 rounded-md transition-all cursor-pointer ${
              abaAtiva === "13.8" 
                ? "bg-gray-400 text-white" 
                : "hover:bg-gray-400 hover:text-white"
            }`}
          >
            13,8kV
          </li>

        </ul>
      </header>

      {/* Container da Imagem: 
        - flex justify-center items-center: Centraliza a imagem na horizontal e vertical.
        - w-full: Ocupa toda a largura do card pai.
      */}
      <div className="flex justify-center items-center p-4 bg-gray-50 rounded-xl border border-gray-100 w-full overflow-hidden mt-6">
        <img 
          // Escolhe o arquivo baseado no estado ativo
          src={abaAtiva === "138" ? unifilar : unifilar_13} 
          alt={`Diagrama Unifilar ${abaAtiva === "138" ? "138kV" : "13.8kV"}`} 
          
          /* Classes de Redimensionamento:
            - max-w-full: Garante que a imagem não ultrapasse a largura do container.
            - max-h-[70vh]: Garante que a imagem ocupe no máximo 70% da altura da janela do navegador (viewport height), impedindo que ela quebre o layout verticalmente.
            - object-contain: Mantém a proporção original do SVG sem distorcer.
          */
          className="max-w-full h-auto max-h-[70vh] object-contain hover:scale-[1.01] transition-all"
        />
      </div>

    </div>
  );
}

export default VisaoGeral;