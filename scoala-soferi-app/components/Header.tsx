import React from 'react';

interface HeaderProps {
    userName: string;
    onLogout: () => void;
}

export const Header: React.FC<HeaderProps> = ({ userName, onLogout }) => {
    return (
        <header className="bg-white shadow-md">
            <div className="flex items-center justify-between max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16">
                <div className="flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-indigo-600" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v1.586l4.293 4.293a1 1 0 11-1.414 1.414L12 6.414V16a1 1 0 11-2 0V6.414l-2.879 2.879a1 1 0 11-1.414-1.414L10 3.586V2a1 1 0 011.3-.954zM10 18a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                    </svg>
                    <span className="ml-2 text-xl font-bold text-gray-800">Școala de Șoferi</span>
                </div>
                <div className="flex items-center">
                    <span className="text-gray-600 mr-4 hidden sm:block">Bun venit, {userName}</span>
                    <button
                        onClick={onLogout}
                        className="flex items-center px-4 py-2 text-sm font-medium text-white bg-red-600 border border-transparent rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zm10.293 9.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L14.586 9H7a1 1 0 100 2h7.586l-1.293 1.293z" clipRule="evenodd" />
                        </svg>
                        Deconectare
                    </button>
                </div>
            </div>
        </header>
    );
};