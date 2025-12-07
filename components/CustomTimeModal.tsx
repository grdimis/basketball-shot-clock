import React, { useState } from 'react';

interface CustomTimeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSet: (seconds: number) => void;
}

export const CustomTimeModal: React.FC<CustomTimeModalProps> = ({ isOpen, onClose, onSet }) => {
  const [value, setValue] = useState('12');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const sec = parseInt(value, 10);
    if (!isNaN(sec) && sec > 0) {
      onSet(sec);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-90 backdrop-blur-sm p-4">
      <div className="bg-gray-900 border border-gray-700 rounded-2xl w-full max-w-sm p-6 shadow-2xl">
        <h2 className="text-white text-xl font-bold mb-4 font-['Chakra_Petch'] uppercase">Set Custom Time</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="number"
            autoFocus
            pattern="\d*"
            className="w-full bg-black text-center text-4xl text-red-500 font-bold p-4 rounded-xl border-2 border-gray-700 focus:border-red-500 outline-none mb-6 font-mono"
            value={value}
            onChange={(e) => setValue(e.target.value)}
          />
          <div className="grid grid-cols-2 gap-4">
            <button
              type="button"
              onClick={onClose}
              className="py-4 rounded-xl bg-gray-800 text-gray-300 font-bold text-lg active:scale-95 transition-transform"
            >
              CANCEL
            </button>
            <button
              type="submit"
              className="py-4 rounded-xl bg-red-600 text-white font-bold text-lg active:scale-95 transition-transform"
            >
              SET TIME
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};