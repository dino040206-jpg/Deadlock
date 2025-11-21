import React, { useState } from 'react';
import { AlertCircle, CheckCircle, RefreshCw, Calculator, FileText, Play, Plus, Trash2 } from 'lucide-react';

export default function BankersAlgorithm() {
  const [processes, setProcesses] = useState(5);
  const [resources, setResources] = useState(3);
  const [allocation, setAllocation] = useState([]);
  const [max, setMax] = useState([]);
  const [available, setAvailable] = useState([]);
  const [need, setNeed] = useState([]);
  const [safeSequence, setSafeSequence] = useState([]);
  const [isDeadlock, setIsDeadlock] = useState(false);
  const [step, setStep] = useState(0);
  const [showNeed, setShowNeed] = useState(false);
  const [showAvailable, setShowAvailable] = useState(false);
  const [showSequence, setShowSequence] = useState(false);
  const [inputMode, setInputMode] = useState(true);

  const initializeMatrices = () => {
    const emptyAllocation = Array(processes).fill(0).map(() => Array(resources).fill(0));
    const emptyMax = Array(processes).fill(0).map(() => Array(resources).fill(0));
    const emptyAvailable = Array(resources).fill(0);
    
    setAllocation(emptyAllocation);
    setMax(emptyMax);
    setAvailable(emptyAvailable);
    setInputMode(true);
    setStep(1);
    resetResults();
  };

  const generateSample = () => {
    setProcesses(5);
    setResources(3);
    
    const sampleAllocation = [
      [0, 1, 0],
      [2, 0, 0],
      [3, 0, 2],
      [2, 1, 1],
      [0, 0, 2]
    ];
    
    const sampleMax = [
      [7, 5, 3],
      [3, 2, 2],
      [9, 0, 2],
      [2, 2, 2],
      [4, 3, 3]
    ];
    
    const sampleAvailable = [3, 3, 2];
    
    setAllocation(sampleAllocation);
    setMax(sampleMax);
    setAvailable(sampleAvailable);
    setInputMode(false);
    setStep(1);
    resetResults();
  };

  const resetResults = () => {
    setNeed([]);
    setSafeSequence([]);
    setIsDeadlock(false);
    setShowNeed(false);
    setShowAvailable(false);
    setShowSequence(false);
  };

  const updateAllocation = (i, j, value) => {
    const newAllocation = [...allocation];
    newAllocation[i][j] = parseInt(value) || 0;
    setAllocation(newAllocation);
    resetResults();
  };

  const updateMax = (i, j, value) => {
    const newMax = [...max];
    newMax[i][j] = parseInt(value) || 0;
    setMax(newMax);
    resetResults();
  };

  const updateAvailable = (i, value) => {
    const newAvailable = [...available];
    newAvailable[i] = parseInt(value) || 0;
    setAvailable(newAvailable);
    resetResults();
  };

  const calculateNeed = () => {
    const needMatrix = allocation.map((alloc, i) =>
      alloc.map((val, j) => Math.max(0, max[i][j] - val))
    );
    setNeed(needMatrix);
    setShowNeed(true);
    setStep(2);
  };

  const displayAvailable = () => {
    setShowAvailable(true);
    setStep(3);
  };

  const findSafeSequence = () => {
    const work = [...available];
    const finish = Array(processes).fill(false);
    const sequence = [];
    const needMatrix = allocation.map((alloc, i) =>
      alloc.map((val, j) => Math.max(0, max[i][j] - val))
    );

    let found = true;
    while (found && sequence.length < processes) {
      found = false;
      for (let i = 0; i < processes; i++) {
        if (!finish[i]) {
          const canAllocate = needMatrix[i].every((val, j) => val <= work[j]);
          if (canAllocate) {
            for (let j = 0; j < resources; j++) {
              work[j] += allocation[i][j];
            }
            finish[i] = true;
            sequence.push(i);
            found = true;
            break;
          }
        }
      }
    }

    if (sequence.length === processes) {
      setSafeSequence(sequence);
      setIsDeadlock(false);
      setShowSequence(true);
      setStep(4);
    } else {
      setIsDeadlock(true);
      setSafeSequence([]);
      setShowSequence(true);
      setStep(4);
    }
  };

  const reset = () => {
    setAllocation([]);
    setMax([]);
    setAvailable([]);
    setProcesses(5);
    setResources(3);
    setInputMode(true);
    setStep(0);
    resetResults();
  };

  const lockInputs = () => {
    setInputMode(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-white/20">
          <div className="text-center mb-8">
            <h1 className="text-5xl font-bold text-white mb-2 flex items-center justify-center gap-3">
              <Calculator className="w-12 h-12" />
              Banker's Algorithm Simulator
            </h1>
            <p className="text-purple-200 text-lg">Deadlock Avoidance & Safe State Detection</p>
          </div>

          {step === 0 && (
            <div className="bg-white/5 backdrop-blur rounded-2xl p-6 border border-white/10 mb-6">
              <h2 className="text-2xl font-bold text-white mb-4">⚙️ Setup</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="text-white block mb-2">Number of Processes:</label>
                  <input
                    type="number"
                    min="1"
                    max="10"
                    value={processes}
                    onChange={(e) => setProcesses(parseInt(e.target.value) || 1)}
                    className="w-full px-4 py-2 rounded-lg bg-white/20 text-white border border-white/30 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>
                <div>
                  <label className="text-white block mb-2">Number of Resources:</label>
                  <input
                    type="number"
                    min="1"
                    max="10"
                    value={resources}
                    onChange={(e) => setResources(parseInt(e.target.value) || 1)}
                    className="w-full px-4 py-2 rounded-lg bg-white/20 text-white border border-white/30 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>
              </div>
              <div className="flex gap-4 justify-center">
                <button
                  onClick={initializeMatrices}
                  className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white px-6 py-3 rounded-xl font-semibold shadow-lg transform transition hover:scale-105 flex items-center gap-2"
                >
                  <Plus className="w-5 h-5" />
                  Create Custom Input
                </button>
                <button
                  onClick={generateSample}
                  className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white px-6 py-3 rounded-xl font-semibold shadow-lg transform transition hover:scale-105 flex items-center gap-2"
                >
                  <FileText className="w-5 h-5" />
                  Load Sample Example
                </button>
              </div>
            </div>
          )}

          {step >= 1 && (
            <>
              <div className="flex flex-wrap gap-4 justify-center mb-8">
                {inputMode && (
                  <button
                    onClick={lockInputs}
                    className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white px-6 py-3 rounded-xl font-semibold shadow-lg transform transition hover:scale-105 flex items-center gap-2"
                  >
                    <CheckCircle className="w-5 h-5" />
                    Lock Values & Proceed
                  </button>
                )}
                
                {!inputMode && (
                  <>
                    <button
                      onClick={calculateNeed}
                      className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white px-6 py-3 rounded-xl font-semibold shadow-lg transform transition hover:scale-105 flex items-center gap-2"
                    >
                      <Calculator className="w-5 h-5" />
                      Calculate Need
                    </button>
                    
                    <button
                      onClick={displayAvailable}
                      disabled={step < 2}
                      className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white px-6 py-3 rounded-xl font-semibold shadow-lg transform transition hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                    >
                      <AlertCircle className="w-5 h-5" />
                      Show Available
                    </button>
                    
                    <button
                      onClick={findSafeSequence}
                      disabled={step < 3}
                      className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-6 py-3 rounded-xl font-semibold shadow-lg transform transition hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                    >
                      <Play className="w-5 h-5" />
                      Find Safe Sequence
                    </button>
                  </>
                )}
                
                <button
                  onClick={reset}
                  className="bg-gradient-to-r from-red-500 to-rose-500 hover:from-red-600 hover:to-rose-600 text-white px-6 py-3 rounded-xl font-semibold shadow-lg transform transition hover:scale-105 flex items-center gap-2"
                >
                  <RefreshCw className="w-5 h-5" />
                  Reset
                </button>
              </div>

              {/* Available Resources Section */}
              <div className="bg-white/5 backdrop-blur rounded-2xl p-6 border border-white/10 mb-6">
                <h2 className="text-2xl font-bold text-white mb-4">💎 Available Resources</h2>
                <p className="text-white/60 text-sm mb-3 text-center">Enter the currently available resources</p>
                <div className="flex gap-4 justify-center flex-wrap">
                  {available.map((val, i) => (
                    <div key={i} className="bg-yellow-500/20 rounded-xl p-4 border border-yellow-500/30">
                      <div className="text-sm text-yellow-200 mb-2 text-center">Resource {i}</div>
                      <input
                        type="number"
                        min="0"
                        value={val}
                        onChange={(e) => updateAvailable(i, e.target.value)}
                        disabled={!inputMode}
                        className="w-20 px-2 py-2 text-center text-xl font-bold bg-yellow-500/30 text-white rounded border border-yellow-500/40 focus:outline-none focus:ring-2 focus:ring-yellow-500 disabled:opacity-60"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                <div className="bg-white/5 backdrop-blur rounded-2xl p-6 border border-white/10">
                  <h2 className="text-2xl font-bold text-white mb-4">📊 Allocation Matrix</h2>
                  <p className="text-white/60 text-sm mb-3">Current resources allocated to each process</p>
                  <div className="overflow-x-auto">
                    <table className="w-full text-white">
                      <thead>
                        <tr className="border-b border-white/20">
                          <th className="p-2">P</th>
                          {Array(resources).fill(0).map((_, j) => (
                            <th key={j} className="p-2">R{j}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {allocation.map((row, i) => (
                          <tr key={i} className="border-b border-white/10">
                            <td className="p-2 text-center font-bold">P{i}</td>
                            {row.map((val, j) => (
                              <td key={j} className="p-1">
                                <input
                                  type="number"
                                  min="0"
                                  value={val}
                                  onChange={(e) => updateAllocation(i, j, e.target.value)}
                                  disabled={!inputMode}
                                  className="w-full px-2 py-1 text-center bg-blue-500/20 rounded border border-blue-500/30 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-60"
                                />
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="bg-white/5 backdrop-blur rounded-2xl p-6 border border-white/10">
                  <h2 className="text-2xl font-bold text-white mb-4">🎯 Max Matrix</h2>
                  <p className="text-white/60 text-sm mb-3">Maximum resources each process may need</p>
                  <div className="overflow-x-auto">
                    <table className="w-full text-white">
                      <thead>
                        <tr className="border-b border-white/20">
                          <th className="p-2">P</th>
                          {Array(resources).fill(0).map((_, j) => (
                            <th key={j} className="p-2">R{j}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {max.map((row, i) => (
                          <tr key={i} className="border-b border-white/10">
                            <td className="p-2 text-center font-bold">P{i}</td>
                            {row.map((val, j) => (
                              <td key={j} className="p-1">
                                <input
                                  type="number"
                                  min="0"
                                  value={val}
                                  onChange={(e) => updateMax(i, j, e.target.value)}
                                  disabled={!inputMode}
                                  className="w-full px-2 py-1 text-center bg-purple-500/20 rounded border border-purple-500/30 focus:outline-none focus:ring-2 focus:ring-purple-500 disabled:opacity-60"
                                />
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </>
          )}

          {showNeed && need.length > 0 && (
            <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 backdrop-blur rounded-2xl p-6 border border-green-500/30 mb-6 animate-fade-in">
              <h2 className="text-2xl font-bold text-white mb-2">✨ Need Matrix</h2>
              <p className="text-green-200 text-sm mb-4">Need = Max - Allocation (resources still needed by each process)</p>
              <div className="overflow-x-auto">
                <table className="w-full text-white">
                  <thead>
                    <tr className="border-b border-white/20">
                      <th className="p-2">Process</th>
                      {Array(resources).fill(0).map((_, j) => (
                        <th key={j} className="p-2">R{j}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {need.map((row, i) => (
                      <tr key={i} className="border-b border-white/10">
                        <td className="p-2 text-center font-bold">P{i}</td>
                        {row.map((val, j) => (
                          <td key={j} className="p-2 text-center bg-green-500/30 rounded m-1 font-semibold">{val}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {showAvailable && available.length > 0 && (
            <div className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 backdrop-blur rounded-2xl p-6 border border-yellow-500/30 mb-6 animate-fade-in">
              <h2 className="text-2xl font-bold text-white mb-2">💎 Available Resources (Confirmed)</h2>
              <p className="text-yellow-200 text-sm mb-4">Resources currently available for allocation</p>
              <div className="flex gap-4 justify-center">
                {available.map((val, i) => (
                  <div key={i} className="bg-yellow-500/30 rounded-xl p-4 text-center">
                    <div className="text-sm text-yellow-200 mb-1">Resource {i}</div>
                    <div className="text-3xl font-bold text-white">{val}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {showSequence && (
            <div className={`backdrop-blur rounded-2xl p-6 border mb-6 animate-fade-in ${
              isDeadlock 
                ? 'bg-gradient-to-r from-red-500/20 to-rose-500/20 border-red-500/30' 
                : 'bg-gradient-to-r from-purple-500/20 to-pink-500/20 border-purple-500/30'
            }`}>
              {isDeadlock ? (
                <div className="text-center">
                  <AlertCircle className="w-16 h-16 text-red-400 mx-auto mb-4" />
                  <h2 className="text-3xl font-bold text-white mb-2">⚠️ DEADLOCK DETECTED!</h2>
                  <p className="text-red-200 text-lg">The system is in an unsafe state. No safe sequence exists.</p>
                  <p className="text-red-300 text-sm mt-2">Some processes cannot complete with the available resources.</p>
                </div>
              ) : (
                <div className="text-center">
                  <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-4" />
                  <h2 className="text-3xl font-bold text-white mb-4">✅ Safe Sequence Found!</h2>
                  <div className="flex gap-3 justify-center items-center flex-wrap">
                    {safeSequence.map((process, index) => (
                      <React.Fragment key={index}>
                        <div className="bg-gradient-to-br from-purple-500 to-pink-500 text-white font-bold text-xl px-6 py-3 rounded-xl shadow-lg">
                          P{process}
                        </div>
                        {index < safeSequence.length - 1 && (
                          <span className="text-white text-2xl">→</span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                  <p className="text-purple-200 mt-4 text-lg">The system is in a safe state!</p>
                  <p className="text-purple-300 text-sm mt-2">All processes can complete in this order without deadlock.</p>
                </div>
              )}
            </div>
          )}

          {step === 0 && (
            <div className="text-center text-white/60 py-12">
              <Calculator className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <p className="text-xl mb-2">Configure the number of processes and resources</p>
              <p className="text-sm">Then create custom input or load a sample example</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}