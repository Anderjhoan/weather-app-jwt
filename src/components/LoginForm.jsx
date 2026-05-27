import React, { useState } from 'react';
import { loginRequest } from '../services/authService';

const LoginForm = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const [isEmailActive, setIsEmailActive] = useState(false);
  const [isPassActive, setIsPassActive] = useState(false);
  const [isBtnHover, setIsBtnHover] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const data = await loginRequest(email, password);
      localStorage.setItem('token', data.token);
      onLoginSuccess(data.token);
    } catch (err) {
      // Mensaje dinámico si se introduce un usuario o contraseña incorrectos
      setError('Credenciales incorrectas. Use admin@prueba.com y clave 123456');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      padding: '40px',
      borderRadius: '16px',
      backgroundColor: '#1e293b', 
      border: '1px solid #334155',
      maxWidth: '400px',
      width: '100%',
      boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
      boxSizing: 'border-box',
      animation: 'crecerRebote 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
    }}>
      
      <style>{`
        @keyframes crecerRebote {
          from { opacity: 0; transform: scale(0.85); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes sacudidaError {
          0%, 100% { transform: translateX(0); }
          20%, 60% { transform: translateX(-8px); }
          40%, 80% { transform: translateX(8px); }
        }
      `}</style>

      <div style={{ textAlign: 'center', marginBottom: '25px' }}>
        <h2 style={{ margin: '0 0 8px 0', color: '#38bdf8', fontSize: '26px', fontWeight: '700', letterSpacing: '0.5px' }}>
          AUTENTICACIÓN
        </h2>
        <p style={{ margin: 0, color: '#94a3b8', fontSize: '14px' }}>
          Introduce tus datos de credenciales
        </p>
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        
        {error && (
          <div style={{ 
            color: '#ef4444', 
            backgroundColor: '#2d1f2d', 
            padding: '12px', 
            borderRadius: '8px', 
            fontSize: '13px', 
            textAlign: 'center', 
            border: '1px solid #ef4444', 
            fontWeight: '600',
            animation: 'sacudidaError 0.4s ease-in-out'
          }}>
            ❌ {error}
          </div>
        )}

        {/* INPUT CORREO */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <input
            type="email"
            placeholder="Usuario o Correo"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onFocus={() => setIsEmailActive(true)}
            onBlur={() => setIsEmailActive(false)}
            required
            style={{
              padding: '14px 16px',
              borderRadius: '8px',
              border: '2px solid',
              borderColor: isEmailActive ? '#38bdf8' : '#475569',
              backgroundColor: '#0f172a',
              color: '#ffffff',
              fontSize: '15px',
              outline: 'none',
              transform: isEmailActive ? 'scale(1.02)' : 'scale(1)',
              transition: 'all 0.25s ease',
            }}
          />
        </div>

        {/* INPUT CONTRASEÑA */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onFocus={() => setIsPassActive(true)}
            onBlur={() => setIsPassActive(false)}
            required
            style={{
              padding: '14px 16px',
              borderRadius: '8px',
              border: '2px solid',
              borderColor: isPassActive ? '#38bdf8' : '#475569',
              backgroundColor: '#0f172a',
              color: '#ffffff',
              fontSize: '15px',
              outline: 'none',
              transform: isPassActive ? 'scale(1.02)' : 'scale(1)',
              transition: 'all 0.25s ease',
            }}
          />
        </div>

        {/* BOTÓN */}
        <button
          type="submit"
          disabled={loading}
          onMouseEnter={() => setIsBtnHover(true)}
          onMouseLeave={() => setIsBtnHover(false)}
          style={{
            marginTop: '5px',
            padding: '14px',
            borderRadius: '8px',
            backgroundColor: isBtnHover ? '#0284c7' : '#38bdf8',
            color: '#0f172a',
            border: 'none',
            fontSize: '16px',
            fontWeight: '700',
            cursor: 'pointer',
            transform: isBtnHover ? 'translateY(1px)' : 'translateY(0)',
            transition: 'all 0.15s ease',
          }}
        >
          {loading ? 'VERIFICANDO...' : 'INGRESAR'}
        </button>
      </form>

      {/* RECUADRO INFORMATIVO DE CREDENCIALES ACTUALIZADO */}
      <div style={{ 
        marginTop: '25px', 
        padding: '12px', 
        borderRadius: '8px', 
        backgroundColor: '#0f172a', 
        border: '1px dashed #334155' 
      }}>
        <div style={{ color: '#94a3b8', fontSize: '11px', textTransform: 'uppercase', marginBottom: '4px', fontWeight: '600' }}>
          🔑 Credenciales del Sistema:
        </div>
        <div style={{ color: '#e2e8f0', fontSize: '13px', fontFamily: 'monospace' }}>
          <div>user: <span style={{ color: '#38bdf8' }}>admin@prueba.com</span></div>
          <div>pass: <span style={{ color: '#38bdf8' }}>123456</span></div>
        </div>
      </div>

    </div>
  );
};

export default LoginForm;