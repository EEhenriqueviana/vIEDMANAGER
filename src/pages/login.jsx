import { useState } from 'react';
import logo from "../assets/logo.svg"; // Ajuste o caminho se sua pasta 'pages' estiver no mesmo nível de 'assets'

function Login() {
  const [usuario, setUsuario] = useState('');
  const [senha, setSenha] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Aqui entraria a lógica de autenticação fictícia
    console.log('Login solicitado:', { usuario, senha });
  };

  return (
    <div className="mx-4 md:mx-32 mt-8 p-8 bg-white rounded-2xl drop-shadow-md flex flex-col md:flex-row gap-8 items-center min-h-112.5">
      
      {/* Coluna da Esquerda: Identidade Visual */}
      <div className="flex flex-col items-center justify-center w-full md:w-1/2 border-b md:border-b-0 md:border-r border-gray-200 pb-6 md:pb-0 md:pr-8">
        <img src={logo} alt="Logo vIED MANAGER" className="w-24 h-24 mb-4 drop-shadow-sm" />
        <h2 className="text-3xl font-extrabold text-gray-800 tracking-wide text-center">
          vIED MANAGER
        </h2>
        <p className="text-gray-500 text-sm mt-2 text-center max-w-xs">
          Proteção e controle Virtual
        </p>
      </div>

      {/* Coluna da Direita: Formulário de Login */}
      <div className="w-full md:w-1/2 px-2">
        <h3 className="text-xl font-bold text-gray-700 mb-6">Acesse sua conta</h3>
        
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {/* Campo Usuário */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-semibold text-gray-600" htmlFor="usuario">
              Usuário ou E-mail
            </label>
            <input
              id="usuario"
              type="text"
              placeholder="Ex: admin"
              value={usuario}
              onChange={(e) => setUsuario(e.target.value)}
              className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:border-gray-500 transition-colors"
              required
            />
          </div>

          {/* Campo Senha */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-semibold text-gray-600" htmlFor="senha">
              Senha
            </label>
            <input
              id="senha"
              type="password"
              placeholder="••••••••"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:border-gray-500 transition-colors"
              required
            />
          </div>

          {/* Links auxiliares fictícios */}
          <div className="flex justify-between items-center text-xs text-gray-500 mt-1">
            <label className="flex items-center gap-1 cursor-pointer select-none">
              <input type="checkbox" className="rounded text-gray-500 focus:ring-0" />
              Lembrar-me
            </label>
            <a href="#" className="hover:underline hover:text-gray-700">Esqueceu a senha?</a>
          </div>

          {/* Botão de Enviar */}
          <button
            type="submit"
            className="w-full mt-4 bg-gray-600 hover:bg-gray-700 text-white font-bold py-3 px-4 rounded-lg transition-all shadow-sm hover:shadow cursor-pointer"
          >
            Entrar no Sistema
          </button>
        </form>
      </div>

    </div>
  );
}

export default Login;