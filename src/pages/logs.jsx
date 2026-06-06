import { useState } from "react";

function Logs() {
  // Dados simulados de eventos do sistema vIED
  const [eventos, setEventos] = useState([
    {
      id: 1,
      descricao: "Comando de Trip acionado via GOOSE",
      hora: "06/06/2026 10:14:22",
      dispositivo: "IED 1 (P5F30)",
      usuario: "Sistema (Automático)",
      severidade: "Crítico",
    },
    {
      id: 2,
      descricao: "Alteração de parâmetros de ajuste remoto",
      hora: "06/06/2026 09:45:10",
      dispositivo: "IED 2 (P5F30)",
      usuario: "eng_claudio",
      severidade: "Alerta",
    },
    {
      id: 3,
      descricao: "Modo Teste ativado localmente",
      hora: "06/06/2026 08:30:00",
      dispositivo: "IED 4 (P5F30)",
      usuario: "op_marcelo",
      severidade: "Informação",
    },
    {
      id: 4,
      descricao: "Conexão estabelecida via cliente MMS",
      hora: "06/06/2026 07:15:55",
      dispositivo: "Station Bus Gateway",
      usuario: "scada_master",
      severidade: "Informação",
    },
    {
      id: 5,
      descricao: "Falha de comunicação no Process Bus",
      hora: "05/06/2026 23:58:12",
      dispositivo: "IED 3 (P5F30)",
      usuario: "Sistema (Automático)",
      severidade: "Crítico",
    },
  ]);

  // Estado para o filtro de severidade
  const [filtro, setFiltro] = useState("Todos");

  // Filtragem dinâmica dos logs
  const eventosFiltrados = filtro === "Todos" 
    ? eventos 
    : eventos.filter(e => e.severidade === filtro);

  // Função auxiliar para badge de severidade
  const getSeveridadeEstilo = (sev) => {
    switch (sev) {
      case "Crítico":
        return "bg-red-100 text-red-700 border-red-200";
      case "Alerta":
        return "bg-amber-100 text-amber-700 border-amber-200";
      case "Informação":
        return "bg-blue-100 text-blue-700 border-blue-200";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="mx-4 md:mx-32 mt-8 p-6 bg-white rounded-2xl drop-shadow-md flex flex-col min-h-125">
      
      {/* CABEÇALHO DA PÁGINA & FILTROS */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-gray-100 pb-5 mb-6">
        <div>
          <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <i className="bx bx-list-ul text-2xl text-gray-500"></i>
            Log de Eventos do Sistema
          </h2>
          <p className="text-sm text-gray-400">Histórico de operações e sinalizações dos vIEDs.</p>
        </div>

        {/* Botões de Filtro Rápido */}
        <div className="flex bg-gray-100 p-1 rounded-xl text-xs font-semibold self-stretch sm:self-auto justify-between">
          {["Todos", "Informação", "Alerta", "Crítico"].map((tipo) => (
            <button
              key={tipo}
              onClick={() => setFiltro(tipo)}
              className={`px-3 py-2 rounded-lg transition-all cursor-pointer ${
                filtro === tipo
                  ? "bg-white text-gray-800 shadow-xs"
                  : "text-gray-500 hover:text-gray-800"
              }`}
            >
              {tipo}
            </button>
          ))}
        </div>
      </div>

      {/* TABELA DE LOGS (Com rolagem horizontal caso a tela seja muito pequena) */}
      <div className="overflow-x-auto rounded-xl border border-gray-200">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 text-gray-400 font-bold text-xs uppercase tracking-wider border-b border-gray-200">
              <th className="p-4 w-24">Severidade</th>
              <th className="p-4 w-44">Hora</th>
              <th className="p-4">Descrição do Evento</th>
              <th className="p-4 w-44">Dispositivo</th>
              <th className="p-4 w-36">Usuário</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-sm">
            {eventosFiltrados.map((evento) => (
              <tr key={evento.id} className="hover:bg-gray-50/50 transition-colors">
                
                {/* Coluna Severidade */}
                <td className="p-4 whitespace-nowrap">
                  <span className={`px-2.5 py-1 text-xs font-bold rounded-md border ${getSeveridadeEstilo(evento.severidade)}`}>
                    {evento.severidade}
                  </span>
                </td>

                {/* Coluna Hora */}
                <td className="p-4 text-gray-500 font-mono text-xs whitespace-nowrap">
                  {evento.hora}
                </td>

                {/* Coluna Descrição */}
                <td className="p-4 font-medium text-gray-800">
                  {evento.descricao}
                </td>

                {/* Coluna Dispositivo */}
                <td className="p-4 text-gray-600 font-semibold whitespace-nowrap">
                  {evento.dispositivo}
                </td>

                {/* Coluna Usuário */}
                <td className="p-4 text-gray-500 font-mono text-xs bg-gray-50/30 whitespace-nowrap">
                  @{evento.usuario}
                </td>

              </tr>
            ))}

            {eventosFiltrados.length === 0 && (
              <tr>
                <td colSpan="5" className="text-center p-8 text-gray-400">
                  <i className="bx bx-file-blank text-3xl block mb-2 text-gray-300"></i>
                  Nenhum registro encontrado para o filtro selecionado.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* RODAPÉ INFORMATIVO */}
      <div className="mt-4 text-xs text-gray-400 flex justify-between items-center px-1">
        <span>Mostrando {eventosFiltrados.length} registros</span>
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-green-500 inline-block animate-pulse"></span>
          Canal de logs ativo
        </span>
      </div>

    </div>
  );
}

export default Logs;