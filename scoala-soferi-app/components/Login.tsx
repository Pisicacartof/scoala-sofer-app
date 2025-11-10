import React from 'react';

interface LoginProps {
  onLogin: (role: 'instructor' | 'student') => void;
}

export const Login: React.FC<LoginProps> = ({ onLogin }) => {

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md p-8 space-y-8 bg-white rounded-lg shadow-lg">
        <div className="text-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-16 h-16 mx-auto text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            <h2 className="mt-6 text-3xl font-extrabold text-gray-900">
            Portal Școala de Șoferi
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Vă rugăm selectați rolul pentru a vă autentifica
          </p>
        </div>
        <div className="mt-8 space-y-4">
            <button
              onClick={() => onLogin('instructor')}
              className="relative flex justify-center w-full px-4 py-3 text-sm font-medium text-white bg-indigo-600 border border-transparent rounded-md group hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Autentificare ca Instructor
            </button>
            <button
               onClick={() => onLogin('student')}
              className="relative flex justify-center w-full px-4 py-3 text-sm font-medium text-indigo-700 bg-indigo-100 border border-transparent rounded-md group hover:bg-indigo-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Autentificare ca Elev
            </button>
        </div>
      </div>
    </div>
  );
};