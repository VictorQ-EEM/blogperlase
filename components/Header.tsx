
import React from 'react';
import { BookIcon } from './IconComponents';

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-5 max-w-5xl flex items-center justify-center">
        <BookIcon className="h-8 w-8 text-sky-600 mr-3" />
        <h1 className="text-3xl font-bold text-slate-800 tracking-tight">
          Blog de Perlas Bíblicas
        </h1>
      </div>
    </header>
  );
};

export default Header;
