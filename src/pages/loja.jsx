import { useState } from 'react';

// Dados de exemplo para os fabricantes e seus respectivos relés
const DADOS_LOJA = {
  "Schneider Electric": [
    { id: 1, modelo: "P5F30", foto: "https://download.schneider-electric.com/files?p_Doc_Ref=P5-30TE_Image&p_File_Type=rendition_369_jpg&default_image=DefaultProductImage.png" },
    { id: 2, modelo: "P7", foto: "https://download.schneider-electric.com/files?p_Doc_Ref=PowerLogic_P7-front_left&p_File_Type=rendition_369_jpg&default_image=DefaultProductImage.png" }
  ],
  "SEL": [
    { id: 3, modelo: "SEL-751", foto: "https://selinc.com/uploadedImages/Web_Resources/Product_Features/Product_Feature_Images/751_LCD_Front.png?n=63730607933000" },
    { id: 4, modelo: "SEL-451", foto: "https://selinc.com/uploadedImages/Web_Resources/Product_Features/Product_Feature_Images/451_Front.png?n=63729055034000" }
  ],
  "ABB": [
    { id: 5, modelo: "REF615", foto: "https://cdn.productimages.abb.com/9IBA055969_720x540.jpg" },
    { id: 6, modelo: "REX615", foto: "https://cdn.productimages.abb.com/9PAA00000253392_720x540.jpg" }
  ],
  "Siemens": [
    { id: 7, modelo: "Siprotec 7VU85", foto: "https://images.sw.cdn.siemens.com/siemens-disw-assets/public/3dcn4foZVqy12UAZflGJPV/en-US/SIPROTEC-5-Modular-SS.png?auto=format%2Ccompress&w=1280&h=720&fit=crop&crop=faces%2Cedges&q=60" },
    { id: 8, modelo: "Reyrolle 7SR51", foto: "https://www.sieletric.com.br/uploads/1740509250_rele-de-protecao-siemens-7sr51.webp" }
  ],
  "GE": [
    { id: 9, modelo: "Multilin 850", foto: "https://5.imimg.com/data5/SELLER/Default/2023/4/304082999/VL/UU/LZ/156336235/ge-grid-solutions-889-relay-1000x1000.jpg" },
    { id: 10, modelo: "Multilin L30", foto: "https://5.imimg.com/data5/UG/SP/SU/SELLER-390168/multilin-l30-line-current-differential-system-500x500.jpg" }
  ],
  "INGETEAM": [
    { id: 11, modelo: "INGEPAC EF LD", foto: "https://www.ingeteam.com/sites/default/files/styles/max_2600x2600/public/2026-05/INGEPAC_EF_big.png" },
    { id: 12, modelo: "INGEPAC EF TD", foto: "https://www.ingeteam.com/sites/default/files/styles/max_1300x1300/public/2026-05/INGEPAC_EF_CB%2C_EF_MD%2C_EF_TD_big.png" }
  ]
};

function Loja() {
  // Define o primeiro fabricante como padrão inicial
  const [fabricanteAtivo, setFabricanteAtivo] = useState("Schneider Electric");

  const handleAdicionar = (modelo) => {
    alert(`Relé ${modelo} adicionado ao carrinho!`);
    // Aqui você pode integrar com a sua lógica de carrinho/contexto
  };

  return (
    <div className="mx-4 md:mx-32 mt-8 p-6 bg-white rounded-2xl drop-shadow-md flex flex-col md:flex-row gap-8">
      
      {/* LADO ESQUERDO: Lista de Fabricantes */}
      <div className="w-full md:w-1/4 border-b md:border-b-0 md:border-r border-gray-200 pb-4 md:pb-0 md:pr-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Fabricantes</h2>
        <ul className="flex flex-row md:flex-col gap-2 overflow-x-auto md:overflow-x-visible pb-2 md:pb-0 whitespace-nowrap">
          {Object.keys(DADOS_LOJA).map((fabricante) => (
            <li key={fabricante}>
              <button
                onClick={() => setFabricanteAtivo(fabricante)}
                className={`w-full text-left px-4 py-2.5 rounded-xl font-medium transition-all text-sm ${
                  fabricanteAtivo === fabricante
                    ? "bg-gray-500 text-white shadow-sm"
                    : "bg-gray-50 text-gray-600 hover:bg-gray-100"
                }`}
              >
                {fabricante}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* LADO DIREITO: Opções de Relés */}
      <div className="flex-1">
        <h2 className="text-xl font-bold text-gray-800 mb-4">
          Relés de Proteção — <span className="text-gray-600">{fabricanteAtivo}</span>
        </h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {DADOS_LOJA[fabricanteAtivo]?.map((rele) => (
            <div 
              key={rele.id} 
              className="border border-gray-100 rounded-xl p-4 flex flex-col items-center justify-between shadow-sm bg-gray-50/50 hover:shadow-md transition-shadow"
            >
              {/* Foto do Relé */}
              <div className="w-full h-40 bg-white rounded-lg flex items-center justify-center p-2 mb-4 overflow-hidden border border-gray-150">
                <img 
                  src={rele.foto} 
                  alt={`Relé ${rele.modelo}`} 
                  className="max-h-full max-w-full object-contain"
                />
              </div>

              {/* Informações e Botão */}
              <div className="w-full text-center flex flex-col grow justify-between">
                <div className="mb-4">
                  <span className="text-xs text-gray-400 font-semibold tracking-wider uppercase">Modelo</span>
                  <p className="text-base font-bold text-gray-700 mt-0.5 wrap-break-word">{rele.modelo}</p>
                </div>
                
                <button
                  onClick={() => handleAdicionar(rele.modelo)}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-2 px-4 rounded-lg transition-colors text-sm flex items-center justify-center gap-2"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  Adicionar
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

export default Loja;