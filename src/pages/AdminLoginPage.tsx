import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';  // Ajusta la ruta si es necesario
import Button from '../components/ui/Button';

const AdminLoginPage: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login, isAuthenticated } = useAuth();  // NUEVO: Agrega isAuthenticated para chequeo opcional
  const navigate = useNavigate();

  // NUEVO: Si ya está autenticado (JWT válido), redirige inmediatamente
  if (isAuthenticated) {
    navigate('/admin');
    return null;  // O un loader si quieres
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // NUEVO: Trim para evitar espacios
    const trimmedUsername = username.trim();
    const trimmedPassword = password.trim();

    try {
      const success = await login(trimmedUsername, trimmedPassword);
      if (success) {
        console.log("Login exitoso con JWT - Redirigiendo a /admin");  // Debug temporal (remueve en prod)
        navigate('/admin');
      } else {
        // NUEVO: Para manejar errores específicos del backend, podrías modificar authContext para retornar el mensaje
        // Por ahora, usa genérico. Si quieres específico, ve la nota abajo.
        setError('Credenziali non valide');  // Cambié a italiano para consistencia
      }
    } catch (error) {
      console.error("Error en login:", error);  // Debug
      setError('Si è verificato un errore durante l\'accesso');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-primary-900 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center">
          <Lock className="h-12 w-12 text-primary-500 dark:text-white" />
        </div>
        <h2 className="mt-3 text-center text-3xl font-heading font-bold text-primary-500 dark:text-white">
          Admin Login
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600 dark:text-gray-400">
          Accedi per accedere alla dashboard di amministrazione
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white dark:bg-primary-800 py-8 px-4 shadow sm:rounded-lg sm:px-10">
          <form className="space-y-6" onSubmit={handleSubmit}>
            {error && (
              <div className="bg-red-50 dark:bg-red-900/20 border border-red-400 dark:border-red-800 text-red-700 dark:text-red-400 px-4 py-3 rounded-md mb-4">
                <p>{error}</p>
              </div>
            )}

            <div>
              <label htmlFor="username" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Nome utente
              </label>
              <div className="mt-1">
                <input
                  id="username"
                  name="username"
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}  // NUEVO: Podrías agregar trim aquí si quieres live
                  className="appearance-none block w-full px-3 py-2 border border-gray-300 dark:border-primary-700 rounded-md shadow-sm placeholder-gray-400 dark:placeholder-gray-600 focus:outline-none focus:ring-primary-500 focus:border-primary-500 dark:bg-primary-900 dark:text-white sm:text-sm"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Password
              </label>
              <div className="mt-1">
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="appearance-none block w-full px-3 py-2 border border-gray-300 dark:border-primary-700 rounded-md shadow-sm placeholder-gray-400 dark:placeholder-gray-600 focus:outline-none focus:ring-primary-500 focus:border-primary-500 dark:bg-primary-900 dark:text-white sm:text-sm"
                />
              </div>
            </div>

            <div>
              {/* FIX: Cambié texto del botón a "Accedi" para que sea login, no registro */}
              <Button
                type="submit"
                variant="primary"
                size="lg"
                isLoading={isLoading}
                className="w-full"
              >
                Accedi
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AdminLoginPage;