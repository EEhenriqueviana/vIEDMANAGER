import { useState } from "react";

function VIEDs() {
  // Lista fake inicial de IEDs usando estado
  const [ieds, setIeds] = useState([
    { id: 1, nome: "IED 1" },
    { id: 2, nome: "IED 2" },
    { id: 3, nome: "IED 3" },
    { id: 4, nome: "IED 4" },
  ]);

  // Estado para armazenar o IED selecionado no momento
  const [iedSelecionado, setIedSelecionado] = useState(null);

  // Estados para os botões slide (Toggle) - Simulando valores para o IED ativo
  const [modoTeste, setModoTeste] = useState(false);
  const [ajusteRemoto, setAjusteRemoto] = useState(true);

  // Funções para os botões
  const handleReiniciar = (e, id) => {
    e.stopPropagation(); // Evita selecionar o IED ao clicar no botão de reiniciar
    console.log(`Reiniciando virtual IED ${id}...`);
  };

  const handleExcluir = (e, id) => {
    e.stopPropagation(); // Evita selecionar o IED ao clicar no botão de excluir
    if (confirm("Deseja realmente excluir este IED?")) {
      setIeds(ieds.filter((ied) => ied.id !== id));
      if (iedSelecionado?.id === id) {
        setIedSelecionado(null); // Limpa o painel se o IED ativo for excluído
      }
    }
  };

  const handleAdicionar = () => {
    const novoId = ieds.length > 0 ? Math.max(...ieds.map((i) => i.id)) + 1 : 1;
    setIeds([...ieds, { id: novoId, nome: `IED ${novoId}` }]);
  };

  return (
    <div className="mx-4 md:mx-32 mt-8 bg-white rounded-2xl drop-shadow-md flex flex-col md:flex-row min-h-150 overflow-hidden">
      
      {/* 1. MENU LATERAL ESQUERDO */}
      <aside className="w-full md:w-80 bg-gray-50 border-r border-gray-200 p-6 flex flex-col justify-between shrink-0">
        <div>
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
            Relés de Proteção Virtuais
          </h3>

          <ul className="space-y-2">
            {ieds.map((ied) => (
              <li
                key={ied.id}
                onClick={() => setIedSelecionado(ied)}
                className={`flex items-center justify-between p-3 border rounded-xl hover:shadow-sm transition-all group cursor-pointer ${
                  iedSelecionado?.id === ied.id
                    ? "bg-blue-50 border-blue-300 shadow-sm"
                    : "bg-white border-gray-200"
                }`}
              >
                {/* Nome do IED */}
                <span className={`font-medium ${iedSelecionado?.id === ied.id ? "text-blue-700" : "text-gray-700"}`}>
                  {ied.nome}
                </span>

                {/* Ícones de Ação */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={(e) => handleReiniciar(e, ied.id)}
                    className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
                    title="Reiniciar IED Virtual"
                  >
                    <i className="bx bx-refresh text-xl"></i>
                  </button>

                  <button
                    onClick={(e) => handleExcluir(e, ied.id)}
                    className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
                    title="Excluir IED"
                  >
                    <i className="bx bx-trash text-xl"></i>
                  </button>
                </div>
              </li>
            ))}

            {ieds.length === 0 && (
              <p className="text-sm text-gray-400 text-center py-4">Nenhum IED cadastrado.</p>
            )}
          </ul>
        </div>

        <button
          onClick={handleAdicionar}
          className="mt-6 flex items-center justify-center gap-2 w-full bg-gray-800 hover:bg-gray-900 text-white font-semibold py-3 px-4 rounded-xl transition-all shadow-sm active:scale-[0.98]"
        >
          <i className="bx bx-plus text-xl"></i>
          ADICIONAR IED
        </button>
      </aside>

      {/* 2. ÁREA DE CONTEÚDO DA DIREITA */}
      <main className="flex-1 p-6 bg-gray-200/20 flex">
        {iedSelecionado ? (
          <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fade-in">
            
            {/* LADO ESQUERDO DO DETALHE: INFORMAÇÕES E CONFIGURAÇÕES */}
            <div className="flex flex-col justify-between bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
              <div>
                {/* Informações Gerais */}
                <div className="border-b border-gray-100 pb-4 mb-4">
                  <h2 className="text-2xl font-bold text-gray-800 mb-2">{iedSelecionado.nome}</h2>
                  <div className="grid grid-cols-2 gap-y-2 text-sm">
                    <span className="text-gray-400">Fabricante:</span>
                    <span className="font-semibold text-gray-700">Schneider Electric</span>
                    
                    <span className="text-gray-400">Modelo:</span>
                    <span className="font-semibold text-gray-700">P5F30</span>
                    
                    <span className="text-gray-400">Firmware:</span>
                    <span className="font-mono text-gray-700">V501.01</span>
                    
                    <span className="text-gray-400">Idioma:</span>
                    <span className="font-semibold text-gray-700">Inglês V5.1</span>
                  </div>
                </div>

                {/* Slide Buttons / Toggles */}
                <div className="space-y-3 mb-6">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-600">Modo Teste:</span>
                    <button
                      onClick={() => setModoTeste(!modoTeste)}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                        modoTeste ? "bg-green-500" : "bg-gray-300"
                      }`}
                    >
                      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        modoTeste ? "translate-x-6" : "translate-x-1"
                      }`} />
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-600">Ajuste Remoto:</span>
                    <button
                      onClick={() => setAjusteRemoto(!ajusteRemoto)}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                        ajusteRemoto ? "bg-green-500" : "bg-gray-300"
                      }`}
                    >
                      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        ajusteRemoto ? "translate-x-6" : "translate-x-1"
                      }`} />
                    </button>
                  </div>
                </div>

                {/* Configurações de Rede */}
                <div className="bg-gray-50 border border-gray-100 rounded-xl p-4">
                  <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">
                    Configurações de Rede
                  </h3>
                  
                  <div className="space-y-3 text-xs">
                    <div>
                      <p className="font-semibold text-blue-600 mb-1">Process Bus:</p>
                      <div className="grid grid-cols-2 text-gray-600 pl-2">
                        <span>IP Address:</span> <span className="font-mono">10.10.1.115</span>
                        <span>Subnet Mask:</span> <span className="font-mono">255.255.255.0</span>
                      </div>
                    </div>

                    <div className="border-t border-gray-200/60 pt-2">
                      <p className="font-semibold text-blue-600 mb-1">Station Bus:</p>
                      <div className="grid grid-cols-2 text-gray-600 pl-2">
                        <span>IP Address:</span> <span className="font-mono">192.168.10.1</span>
                        <span>Subnet Mask:</span> <span className="font-mono">255.255.255.0</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Botão Alterar Centralizado */}
              <div className="flex justify-center mt-6">
                <button 
                  onClick={() => console.log("Alterar configurações do", iedSelecionado.nome)}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm py-2.5 px-8 rounded-lg shadow-sm transition-colors"
                >
                  ALTERAR
                </button>
              </div>
            </div>

            {/* LADO DIREITO DO DETALHE: IHM DO DISPOSITIVO FÍSICO */}
            <div className="bg-zinc-800 border-4 border-zinc-700 rounded-2xl p-6 shadow-md flex flex-col justify-between text-white select-none">
              
              {/* Topo da IHM (LEDs de Sinalização Genéricos) */}
              <div className="flex justify-between items-center border-b border-zinc-700 pb-3">
                <div className="text-xs font-bold font-mono tracking-widest text-zinc-400">
                  SCHNEIDER P5
                </div>
                <div className="flex gap-2">
                  <div className="flex items-center gap-1 text-[10px]">
                    <span className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_6px_#22c55e]"></span> Ready
                  </div>
                  <div className="flex items-center gap-1 text-[10px]">
                    <span className="w-2 h-2 rounded-full bg-zinc-600"></span> Trip
                  </div>
                </div>
              </div>

              {/* Tela LCD da IHM */}
              <div className="flex-1 my-6 bg-emerald-950 border-2 border-zinc-900 rounded p-4 font-mono text-emerald-400 shadow-inner flex flex-col justify-between min-h-45">
                <div>
                  <div className="text-center text-xs border-b border-emerald-800/50 pb-1 mb-2 font-bold uppercase">
                    {iedSelecionado.nome} - Main Menu
                  </div>
                  <div className="text-sm space-y-1">
                    <p className="bg-emerald-900/50 px-1 text-white">▶ 1. Measurements</p>
                    <p className="px-1 text-emerald-500/80">  2. Protection Settings</p>
                    <p className="px-1 text-emerald-500/80">  3. Disturbance Rec.</p>
                    <p className="px-1 text-emerald-500/80">  4. Clear Faults</p>
                  </div>
                </div>
                <div className="text-[10px] text-right text-emerald-600">
                  Local Mode | {modoTeste ? "TEST" : "OPER"}
                </div>
              </div>

              {/* Teclado Físico de Navegação da IHM */}
              <div className="flex justify-between items-center pt-2">
                {/* Botões de Ação Rápida */}
                <div className="flex gap-2">
                  <button className="w-10 h-8 bg-red-700 hover:bg-red-800 border border-zinc-600 rounded text-xs font-bold active:scale-95 shadow">TRIP</button>
                  <button className="w-10 h-8 bg-green-700 hover:bg-green-800 border border-zinc-600 rounded text-xs font-bold active:scale-95 shadow">RESET</button>
                </div>

                {/* Direcionais */}
                <div className="grid grid-cols-3 gap-1 bg-zinc-900 p-2 rounded-xl">
                  <div></div>
                  <button className="w-8 h-8 bg-zinc-700 hover:bg-zinc-600 rounded active:scale-95 flex items-center justify-center shadow"><i className="bx bx-chevron-up text-lg"></i></button>
                  <div></div>
                  <button className="w-8 h-8 bg-zinc-700 hover:bg-zinc-600 rounded active:scale-95 flex items-center justify-center shadow"><i className="bx bx-chevron-left text-lg"></i></button>
                  <button className="w-8 h-8 bg-zinc-600 hover:bg-zinc-500 rounded active:scale-95 flex items-center justify-center text-xs font-bold shadow">OK</button>
                  <button className="w-8 h-8 bg-zinc-700 hover:bg-zinc-600 rounded active:scale-95 flex items-center justify-center shadow"><i className="bx bx-chevron-right text-lg"></i></button>
                  <div></div>
                  <button className="w-8 h-8 bg-zinc-700 hover:bg-zinc-600 rounded active:scale-95 flex items-center justify-center shadow"><i className="bx bx-chevron-down text-lg"></i></button>
                  <div></div>
                </div>
              </div>

            </div>

          </div>
        ) : (
          /* Estado Sem Seleção */
          <div className="flex-1 flex items-center justify-center text-gray-400">
            <div className="text-center">
              <i className="bx bx-info-circle text-4xl mb-2 block text-gray-300"></i>
              <p>Selecione um IED da lista para visualizar os detalhes.</p>
            </div>
          </div>
        )}
      </main>

    </div>
  );
}

export default VIEDs;