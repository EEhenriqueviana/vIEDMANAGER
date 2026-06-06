import { useState } from "react";

function Config() {
  // Estados para gerenciar as configurações gerais de controle da plataforma
  const [idioma, setIdioma] = useState("pt-BR");
  const [tipoServidor, setTipoServidor] = useState("principal");

  // Função fictícia para simular o salvamento das configurações
  const handleSalvar = (e) => {
    e.preventDefault();
    alert("Configurações do sistema aplicadas com sucesso!");
  };

  return (
    <div className="mx-4 md:mx-32 mt-8 p-6 bg-white rounded-2xl drop-shadow-md flex flex-col min-h-125">
      
      {/* CABEÇALHO */}
      <div className="border-b border-gray-100 pb-5 mb-6">
        <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
          <i className="bx bx-cog text-2xl text-gray-500"></i>
          Configurações Gerais do Sistema
        </h2>
        <p className="text-sm text-gray-400">Ajustes de infraestrutura, rede corporativa e políticas de sincronização do vIED Manager.</p>
      </div>

      <form onSubmit={handleSalvar} className="space-y-8">
        
        {/* SEÇÃO 1: IDIOMA E PAPEL DO SERVIDOR */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Campo Idioma */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-bold text-gray-700 flex items-center gap-1.5">
              <i className="bx bx-globe text-base text-gray-400"></i>
              Idioma do Sistema
            </label>
            <select
              value={idioma}
              onChange={(e) => setIdioma(e.target.value)}
              className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium text-gray-700 focus:outline-none focus:border-gray-400 transition-colors"
            >
              <option value="pt-BR">Português (Brasil)</option>
              <option value="en-US">English (United States)</option>
              <option value="es-ES">Español</option>
            </select>
          </div>

          {/* Campo Tipo de Servidor */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-bold text-gray-700 flex items-center gap-1.5">
              <i className="bx bx-server text-base text-gray-400"></i>
              Hierarquia do Servidor
            </label>
            <div className="grid grid-cols-2 gap-3 h-full">
              <button
                type="button"
                onClick={() => setTipoServidor("principal")}
                className={`flex items-center justify-center gap-2 p-3 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                  tipoServidor === "principal"
                    ? "bg-gray-800 text-white border-gray-800 shadow-xs"
                    : "bg-gray-50 text-gray-500 border-gray-200 hover:bg-gray-100"
                }`}
              >
                <span className={`w-2 h-2 rounded-full ${tipoServidor === "principal" ? "bg-green-400" : "bg-gray-400"}`}></span>
                PRINCIPAL
              </button>
              
              <button
                type="button"
                onClick={() => setTipoServidor("secundario")}
                className={`flex items-center justify-center gap-2 p-3 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                  tipoServidor === "secundario"
                    ? "bg-gray-800 text-white border-gray-800 shadow-xs"
                    : "bg-gray-50 text-gray-500 border-gray-200 hover:bg-gray-100"
                }`}
              >
                <span className={`w-2 h-2 rounded-full ${tipoServidor === "secundario" ? "bg-amber-400" : "bg-gray-400"}`}></span>
                SECUNDÁRIO
              </button>
            </div>
          </div>

        </div>

        {/* SEÇÃO 2: CONFIGURAÇÕES DE REDE DA PLATAFORMA */}
        <div className="bg-gray-50/50 border border-gray-200 rounded-2xl p-5">
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4 flex items-center gap-1.5">
            <i className="bx bx-desktop text-base"></i>
            Parâmetros de Rede IP (Host do Sistema)
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-gray-600">Endereço IP</label>
              <input type="text" placeholder="Ex: 192.168.1.10" className="p-2.5 bg-white border border-gray-200 rounded-lg text-sm font-mono text-gray-700 focus:outline-none focus:border-gray-400" required />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-gray-600">Máscara de Sub-rede</label>
              <input type="text" placeholder="Ex: 255.255.255.0" className="p-2.5 bg-white border border-gray-200 rounded-lg text-sm font-mono text-gray-700 focus:outline-none focus:border-gray-400" required />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-gray-600">Gateway Padrão</label>
              <input type="text" placeholder="Ex: 192.168.1.1" className="p-2.5 bg-white border border-gray-200 rounded-lg text-sm font-mono text-gray-700 focus:outline-none focus:border-gray-400" required />
            </div>
          </div>
        </div>

        {/* SEÇÃO 3: SERVIDOR DE BACKUP */}
        <div className="bg-gray-50/50 border border-gray-200 rounded-2xl p-5">
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4 flex items-center gap-1.5">
            <i className="bx bx-cloud-upload text-base"></i>
            Sincronização & Redundância (Servidor de Backup)
          </h3>
          
          {/* Grid de rede do Backup */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-gray-600">IP do Servidor de Backup</label>
              <input type="text" placeholder="Ex: 10.10.2.5" className="p-2.5 bg-white border border-gray-200 rounded-lg text-sm font-mono text-gray-700 focus:outline-none focus:border-gray-400" />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-gray-600">Máscara de Sub-rede</label>
              <input type="text" placeholder="Ex: 255.255.255.0" className="p-2.5 bg-white border border-gray-200 rounded-lg text-sm font-mono text-gray-700 focus:outline-none focus:border-gray-400" />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-gray-600">Gateway de Redundância</label>
              <input type="text" placeholder="Ex: 10.10.2.1" className="p-2.5 bg-white border border-gray-200 rounded-lg text-sm font-mono text-gray-700 focus:outline-none focus:border-gray-400" />
            </div>
          </div>

          {/* Grid de autenticação do Backup */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t border-gray-200/60 pt-4 mt-2">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-gray-600">Usuário de Autenticação</label>
              <div className="relative flex items-center">
                <i className="bx bx-user absolute left-3 text-gray-400 text-base"></i>
                <input type="text" placeholder="Username" className="w-full pl-9 pr-3 py-2.5 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 focus:outline-none focus:border-gray-400" />
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-gray-600">Senha de Autenticação</label>
              <div className="relative flex items-center">
                <i className="bx bx-lock-alt absolute left-3 text-gray-400 text-base"></i>
                <input type="password" placeholder="••••••••" className="w-full pl-9 pr-3 py-2.5 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 focus:outline-none focus:border-gray-400" />
              </div>
            </div>
          </div>
        </div>

        {/* BOTÃO DE SALVAR */}
        <div className="flex justify-end pt-2">
          <button
            type="submit"
            className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-xl transition-all shadow-md hover:shadow-blue-200 active:scale-98 cursor-pointer"
          >
            SALVAR CONFIGURAÇÕES
          </button>
        </div>

      </form>

    </div>
  );
}

export default Config;