import { useState } from 'react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [enviando, setEnviando] = useState(false);

  const botonBloqueado = !email || !password || enviando;

  return (
    <div className="min-h-[80vh] bg-[linear-gradient(135deg,#0f101d_0%,#102d53_100%)] flex items-center justify-center px-4">
      <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-md text-gray-800">
        
        <h1 className="text-3xl font-bold text-center mb-1">Iniciar Sesión</h1>

        <form onSubmit={(e) => { e.preventDefault(); setEnviando(true); }} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={enviando}
              className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-[#E94560] outline-none disabled:bg-gray-100"
              placeholder="tu@correo.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Contraseña</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={enviando}
              className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-[#E94560] outline-none disabled:bg-gray-100"
              placeholder="******"
            />
          </div>

          <button
            type="submit"
            disabled={botonBloqueado}
            className={`w-full py-2 font-bold text-white rounded transition-colors ${
              botonBloqueado ? 'bg-gray-400' : 'bg-[#E94560] hover:bg-[#c73a52]'
            }`}
          >
            {enviando ? 'Cargando...' : 'Ingresar'}
          </button>
        </form>
      </div>
    </div>
  );
}