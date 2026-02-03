import { useState } from 'react';
import { invoke } from '@tauri-apps/api/core';

interface Mask {
  label: string;
  x: number;
  y: number;
  width: number;
  height: number;
}

function App() {
  const [masks, setMasks] = useState<Mask[]>([]);

  const createMask = async () => {
    try {
      const newMask = {
        x: 100 + masks.length * 20,
        y: 100 + masks.length * 20,
        width: 300,
        height: 200,
      };

      const label = await invoke<string>('create_mask_window', newMask);
      
      setMasks([...masks, { ...newMask, label }]);
    } catch (error) {
      console.error('Failed to create mask:', error);
    }
  };

  const closeMask = async (label: string) => {
    try {
      await invoke('close_mask_window', { label });
      setMasks(masks.filter(m => m.label !== label));
    } catch (error) {
      console.error('Failed to close mask:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <div className="container mx-auto p-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">BlindSpot</h1>
          <p className="text-gray-400">Hide what you don't want seen</p>
        </div>
        
        <div className="space-y-6">
          <button
            onClick={createMask}
            className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold transition-colors shadow-lg"
          >
            + Create New Mask
          </button>
          
          <div className="bg-gray-800 rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Active Masks</h2>
            
            {masks.length === 0 ? (
              <p className="text-gray-400">No active masks</p>
            ) : (
              <div className="space-y-2">
                {masks.map((mask) => (
                  <div
                    key={mask.label}
                    className="flex items-center justify-between bg-gray-700 p-3 rounded"
                  >
                    <span className="text-sm font-mono">{mask.label}</span>
                    <button
                      onClick={() => closeMask(mask.label)}
                      className="text-red-400 hover:text-red-300 text-sm"
                    >
                      Close
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;