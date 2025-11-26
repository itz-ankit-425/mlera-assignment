"use client";
import React, { useState } from 'react';
import { ChevronLeft, Sun, Moon } from 'lucide-react';

// Header Component
const Header = ({ isDark, toggleTheme }) => {
  return (
    <header className={`${isDark ? 'bg-[#0f0520]' : 'bg-white'} border-b ${isDark ? 'border-[#2a1850]' : 'border-gray-200'} transition-colors`}>
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-8">
            <h1 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
              ML<span className="text-pink-500">era</span>
            </h1>
            <nav className="flex gap-6">
              {['Home', 'Learning Path', 'Challenges', 'My Courses', 'Achievements', 'Buddy', 'Lexicon'].map(item => (
                <a key={item} href="#" className={`${isDark ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900'} transition-colors text-sm`}>
                  {item}
                </a>
              ))}
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={toggleTheme}
              className={`p-2 rounded-full ${isDark ? 'bg-[#2a1850] text-yellow-400' : 'bg-gray-100 text-gray-600'} hover:opacity-80 transition-all`}
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <div className={`w-10 h-10 rounded-full ${isDark ? 'bg-gradient-to-br from-pink-500 to-purple-600' : 'bg-gradient-to-br from-blue-400 to-purple-500'}`}></div>
          </div>
        </div>
      </div>
    </header>
  );
};

// Breadcrumb Component
const Breadcrumb = ({ isDark }) => {
  return (
    <div className="container mx-auto px-6 py-4">
      <div className="flex items-center gap-2 text-sm">
        <a href="#" className="text-[#6366f1] hover:text-[#818cf8] transition-colors">Home</a>
        <span className="text-gray-500">&gt;</span>
        <a href="#" className="text-[#6366f1] hover:text-[#818cf8] transition-colors">Learning Path</a>
        <span className="text-gray-500">&gt;</span>
        <span className="text-gray-500">...</span>
        <span className="text-gray-500">&gt;</span>
        <span className="text-gray-300">Build Linear Regression</span>
      </div>
    </div>
  );
};

// Progress Bar Component
const ProgressBar = ({ current, total, isDark }) => {
  const percentage = (current / total) * 100;
  
  return (
    <div className="mb-10">
      <p className="text-sm mb-2 text-white">
        Module progress: <span className="font-semibold">{current} / {total}</span>
      </p>
      <div className="w-48 h-1.5 bg-[#2a1850] rounded-full overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-[#ff6b6b] via-[#ff8e53] to-[#ff6b6b] rounded-full transition-all duration-300"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
};

// Section Card Component
const SectionCard = ({ number, title, children, isDark }) => {
  return (
    <div className="mb-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#ff6b6b] via-[#ff8e53] to-[#ffa502] flex items-center justify-center flex-shrink-0 shadow-lg">
          <span className="text-white font-bold text-lg">{number}</span>
        </div>
        <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#ff6b6b] to-[#ffa502]">
          {title}
        </h2>
      </div>
      <div className="h-px bg-gradient-to-r from-[#ff6b6b]/40 via-[#ff8e53]/40 to-transparent mb-6"></div>
      {children}
    </div>
  );
};

// Dataset selector component
const DatasetSelector = ({ selectedDataset, onDatasetChange }) => {
  const [showTable, setShowTable] = useState(false);

  const datasets = [
    { 
      id: 'sales', 
      name: 'Sales Revenue',
      description: 'This dataset shows the relationship between marketing budget (in thousands of dollars) and sales revenue (in thousands of dollars). It demonstrates how increased marketing investment typically leads to higher sales revenue, making it ideal for understanding positive linear correlation in business contexts.',
      xLabel: 'Marketing Budget',
      yLabel: 'Sales Revenue',
      yMin: 220,
      yMax: 260,
      points: [
        {x: 150, y: 310}, {x: 220, y: 300}, {x: 290, y: 285},
        {x: 360, y: 275}, {x: 430, y: 260}, {x: 500, y: 250},
        {x: 570, y: 235}, {x: 640, y: 220}, {x: 710, y: 200},
        {x: 780, y: 180}, {x: 850, y: 160}, {x: 900, y: 145}
      ],
      tableData: [
        {x: 10, y: 150000}, {x: 20, y: 180000}, {x: 30, y: 200000},
        {x: 40, y: 230000}, {x: 50, y: 250000}, {x: 60, y: 280000},
        {x: 70, y: 300000}, {x: 80, y: 330000}, {x: 90, y: 350000}
      ],
      xHeader: 'Marketing Budget ($1000s)',
      yHeader: 'Sales Revenue ($)'
    },
    { 
      id: 'housing', 
      name: 'Housing Prices',
      description: 'Predict house prices based on size and location factors. This dataset demonstrates the strong positive correlation between house size (in square feet) and price (in thousands of dollars).',
      xLabel: 'House Size (sqft)',
      yLabel: 'Price ($1000s)',
      yMin: 100,
      yMax: 500,
      points: [
        {x: 100, y: 320}, {x: 180, y: 300}, {x: 260, y: 270},
        {x: 340, y: 250}, {x: 420, y: 220}, {x: 500, y: 190},
        {x: 580, y: 160}, {x: 660, y: 130}, {x: 740, y: 100},
        {x: 820, y: 80}, {x: 900, y: 60}
      ],
      tableData: [
        {x: 800, y: 150000}, {x: 1000, y: 200000}, {x: 1200, y: 250000},
        {x: 1500, y: 320000}, {x: 1800, y: 380000}, {x: 2000, y: 450000},
        {x: 2200, y: 500000}, {x: 2500, y: 580000}
      ],
      xHeader: 'House Size (sqft)',
      yHeader: 'Price ($)'
    },
    { 
      id: 'salary', 
      name: 'Salary vs Experience',
      description: 'This dataset illustrates the relationship between years of professional experience and annual salary (in dollars). It shows how career progression and accumulated experience typically result in higher compensation, making it excellent for understanding career growth patterns.',
      xLabel: 'Years of Experience',
      yLabel: 'Salary ($1000s)',
      yMin: 30,
      yMax: 120,
      points: [
        {x: 100, y: 330}, {x: 200, y: 310}, {x: 300, y: 280},
        {x: 400, y: 260}, {x: 500, y: 230}, {x: 600, y: 200},
        {x: 700, y: 170}, {x: 800, y: 140}, {x: 900, y: 110}
      ],
      tableData: [
        {x: 1, y: 40000}, {x: 2, y: 45000}, {x: 3, y: 48000},
        {x: 4, y: 50000}, {x: 5, y: 55000}, {x: 6, y: 60000},
        {x: 7, y: 65000}, {x: 8, y: 72000}, {x: 9, y: 78000},
        {x: 10, y: 85000}
      ],
      xHeader: 'Years of Experience',
      yHeader: 'Salary ($)'
    }
  ];

  const currentDataset = datasets.find(d => d.id === selectedDataset);

  return (
    <div>
      <select 
        value={selectedDataset}
        onChange={(e) => onDatasetChange(e.target.value)}
        className="w-full p-4 rounded-lg bg-white text-gray-900 font-medium mb-4 cursor-pointer border-2 border-gray-300 focus:border-[#ff6b6b] focus:outline-none"
      >
        {datasets.map(dataset => (
          <option key={dataset.id} value={dataset.id}>
            {dataset.name}
          </option>
        ))}
      </select>

      <p className="text-gray-500 text-sm mb-4">Dataset Description</p>

      <div className="bg-[#2a1850] rounded-xl p-6 border-l-4 border-[#9d4edd] mb-6">
        <h3 className="text-white font-semibold text-lg mb-3">{currentDataset.name} Dataset</h3>
        <p className="text-gray-300 leading-relaxed">{currentDataset.description}</p>
      </div>

      <p className="text-gray-300 mb-6 leading-relaxed">
        Choose a dataset to see its scatter plot. This will help you understand the relationship between variables before building the model.
      </p>

      <button 
        onClick={() => setShowTable(!showTable)}
        className="w-full py-4 bg-gradient-to-r from-[#9d4edd] to-[#c77dff] text-white font-semibold rounded-lg hover:opacity-90 transition-all shadow-lg mb-6"
      >
        {showTable ? 'Hide Dataset Table' : 'View Dataset Table'}
      </button>

      {/* Data Table */}
      {showTable && (
        <div className="mb-6">
          <h3 className="text-white text-2xl font-bold mb-4">{currentDataset.name} Dataset</h3>
          <div className="overflow-hidden rounded-lg border-2 border-[#4a2f80]">
            <table className="w-full">
              <thead>
                <tr className="bg-gradient-to-r from-[#9d4edd] to-[#c77dff]">
                  <th className="py-4 px-6 text-white font-bold text-left">{currentDataset.xHeader}</th>
                  <th className="py-4 px-6 text-white font-bold text-left">{currentDataset.yHeader}</th>
                </tr>
              </thead>
              <tbody>
                {currentDataset.tableData.map((row, index) => (
                  <tr key={index} className={index % 2 === 0 ? 'bg-[#2a1850]' : 'bg-[#1f0f35]'}>
                    <td className="py-4 px-6 text-white text-center">{row.x}</td>
                    <td className="py-4 px-6 text-white text-center">{row.y.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Scatter Plot Preview */}
      {!showTable && (
        <div className="bg-gradient-to-br from-[#2a1850] to-[#1a0f35] rounded-2xl p-6 border-2 border-[#4a2f80] shadow-2xl">
          <div className="text-center mb-4">
            <h3 className="text-gray-400 text-sm font-semibold">{currentDataset.name} Preview</h3>
          </div>
          
          <div className="relative h-96 bg-[#1a0f35]/50 rounded-lg p-6">
            <svg className="w-full h-full" viewBox="0 0 1000 400">
              {/* Grid lines */}
              <defs>
                <pattern id="grid3" width="100" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 100 0 L 0 0 0 40" fill="none" stroke="#6b46c1" strokeWidth="0.5"/>
                </pattern>
              </defs>
              <rect width="1000" height="400" fill="url(#grid3)" />
              
              {/* Axes */}
              <line x1="50" y1="350" x2="950" y2="350" stroke="#9d4edd" strokeWidth="2"/>
              <line x1="50" y1="350" x2="50" y2="30" stroke="#9d4edd" strokeWidth="2"/>
              
              {/* Y-axis labels */}
              {[0, 1, 2, 3, 4].map((i) => {
                const value = currentDataset.yMin + (i * (currentDataset.yMax - currentDataset.yMin) / 4);
                const yPos = 350 - (i * 80);
                return (
                  <text key={i} x="20" y={yPos + 5} fill="#9ca3af" fontSize="12">
                    {Math.round(value)}
                  </text>
                );
              })}
              
              {/* Axis labels */}
              <text x="15" y="200" fill="#9ca3af" fontSize="14" transform="rotate(-90 15 200)">
                {currentDataset.yLabel}
              </text>
              <text x="480" y="390" fill="#9ca3af" fontSize="14">
                {currentDataset.xLabel}
              </text>
              
              {/* Legend */}
              <rect x="600" y="50" width="150" height="40" fill="#1a0f35" stroke="#4a2f80" strokeWidth="1" rx="5"/>
              <circle cx="620" cy="65" r="5" fill="#3b82f6"/>
              <text x="635" y="70" fill="#9ca3af" fontSize="12">Data Points</text>
              
              {/* Data points */}
              {currentDataset.points.map((point, i) => (
                <circle 
                  key={i} 
                  cx={point.x} 
                  cy={point.y} 
                  r="6" 
                  fill="#3b82f6" 
                  stroke="#60a5fa" 
                  strokeWidth="2"
                />
              ))}
            </svg>
          </div>
        </div>
      )}
    </div>
  );
};

// Main App Component
export default function BuildLinearRegression() {
  const [isDark, setIsDark] = useState(true);
  const [selectedDataset, setSelectedDataset] = useState('sales');
  const [learningRate, setLearningRate] = useState(0.05);
  const [iterations, setIterations] = useState(100);
  const [modelBuilt, setModelBuilt] = useState(false);
  const [currentIteration, setCurrentIteration] = useState(10);

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  const handleBuildModel = () => {
    setModelBuilt(true);
    setCurrentIteration(10);
  };

  const handleReset = () => {
    setModelBuilt(false);
    setCurrentIteration(10);
    setLearningRate(0.05);
    setIterations(100);
  };

  const handlePrevious = () => {
    if (currentIteration > 10) {
      setCurrentIteration(currentIteration - 10);
    }
  };

  const handleNext = () => {
    if (currentIteration < iterations) {
      setCurrentIteration(Math.min(currentIteration + 10, iterations));
    }
  };

  const handlePlay = () => {
    if (currentIteration < iterations) {
      const interval = setInterval(() => {
        setCurrentIteration(prev => {
          if (prev >= iterations) {
            clearInterval(interval);
            return prev;
          }
          return prev + 10;
        });
      }, 500);
    }
  };

  return (
    <div className={`min-h-screen ${isDark ? 'bg-[#1a0d2e]' : 'bg-gradient-to-br from-gray-50 via-purple-50 to-gray-50'} transition-colors duration-300`}>
      <Header isDark={isDark} toggleTheme={toggleTheme} />
      <Breadcrumb isDark={isDark} />
      
      <main className="container mx-auto px-6 py-8 max-w-6xl">
        <div className="flex items-center justify-between mb-10">
          <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#ff6b6b] via-[#c77dff] to-[#9d4edd]">
            Build A Linear Regression Model
          </h1>
          <button className="flex items-center gap-2 px-6 py-3 bg-[#2a1850] hover:bg-[#3a2860] text-purple-200 rounded-lg border border-[#4a2f80] transition-all">
            <ChevronLeft className="w-5 h-5" />
            Previous
          </button>
        </div>

        <ProgressBar current={3} total={5} isDark={isDark} />

        {/* Section 1: Let's Build The Model */}
        <SectionCard number="1" title="Lets Build The Model" isDark={isDark}>
          <div className="text-gray-300 leading-relaxed">
            <p>
              In this interactive module, you'll build a linear regression model using different datasets. Select a dataset, adjust the learning rate and number of iterations, then click "Build" to train your model. Watch how the model converges as you navigate through the training process.
            </p>
          </div>
        </SectionCard>

        {/* Section 2: Visualizing the Relationship */}
        <SectionCard number="2" title="Visualizing the Relationship" isDark={isDark}>
          <div className="text-gray-300 mb-6 leading-relaxed">
            <p className="font-semibold">Select a Dataset:</p>
          </div>

          <DatasetSelector 
            selectedDataset={selectedDataset}
            onDatasetChange={setSelectedDataset}
          />
        </SectionCard>

        {/* Section 3: Choose the Hyperparameters */}
        <SectionCard number="3" title="Choose the Hyperparameters" isDark={isDark}>
          <div className="bg-[#2a1850] rounded-xl p-6 border-l-4 border-[#9d4edd] mb-6">
            <div className="flex items-start justify-between">
              <p className="text-white leading-relaxed flex-1">
                Experiment with different hyperparameter combinations to see how they affect model training:
              </p>
              <span className="text-3xl ml-4">🎯</span>
            </div>

            <div className="mt-6 overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gradient-to-r from-[#9d4edd] to-[#c77dff]">
                    <th className="py-3 px-4 text-white font-bold text-left">Learning Rate (α)</th>
                    <th className="py-3 px-4 text-white font-bold text-left">Iterations</th>
                    <th className="py-3 px-4 text-white font-bold text-left">Effect</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-[#4a2f80]">
                    <td className="py-3 px-4 text-gray-300">0.001 - 0.005</td>
                    <td className="py-3 px-4 text-gray-300">300 - 500</td>
                    <td className="py-3 px-4 text-gray-300">Slow, stable convergence (good for complex datasets)</td>
                  </tr>
                  <tr className="border-b border-[#4a2f80]">
                    <td className="py-3 px-4 text-gray-300">0.01 - 0.05</td>
                    <td className="py-3 px-4 text-gray-300">100 - 300</td>
                    <td className="py-3 px-4 text-gray-300">Balanced convergence (recommended starting point)</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 text-gray-300">0.05 - 0.1</td>
                    <td className="py-3 px-4 text-gray-300">50 - 100</td>
                    <td className="py-3 px-4 text-gray-300">Fast convergence, potential instability (for simple datasets)</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="mt-4 text-gray-300">
              <span className="font-bold text-white">Tip:</span> If the cost function plot oscillates or increases, try reducing the learning rate.
            </div>
          </div>

          {/* Controls */}
          <div className="grid grid-cols-12 gap-6 items-end">
            <div className="col-span-3">
              <label className="text-white font-semibold mb-2 block text-sm">
                Dataset for Model:
              </label>
              <select 
                value={selectedDataset}
                onChange={(e) => setSelectedDataset(e.target.value)}
                className="w-full p-3 rounded-lg bg-white text-gray-900 font-medium cursor-pointer border-2 border-gray-300 focus:border-[#ff6b6b] focus:outline-none"
              >
                <option value="sales">Sales Revenue</option>
                <option value="housing">Housing Prices</option>
                <option value="salary">Salary vs Experience</option>
              </select>
            </div>

            <div className="col-span-3">
              <label className="text-white font-semibold mb-2 block text-sm">
                Learning Rate (α): <span className="text-[#3b82f6]">{learningRate.toFixed(3)}</span>
              </label>
              <input 
                type="range" 
                min="0.001" 
                max="0.1" 
                step="0.001"
                value={learningRate}
                onChange={(e) => setLearningRate(parseFloat(e.target.value))}
                className="w-full h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer accent-[#3b82f6]"
              />
            </div>

            <div className="col-span-3">
              <label className="text-white font-semibold mb-2 block text-sm">
                Iterations: <span className="text-[#3b82f6]">{iterations}</span>
              </label>
              <input 
                type="range" 
                min="10" 
                max="500" 
                step="10"
                value={iterations}
                onChange={(e) => setIterations(parseInt(e.target.value))}
                className="w-full h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer accent-[#3b82f6]"
              />
            </div>

            <div className="col-span-3 flex gap-3">
              <button 
                onClick={handleBuildModel}
                className="flex-1 py-3 bg-gradient-to-r from-[#ff6b6b] to-[#ff8e53] text-white font-semibold rounded-lg hover:opacity-90 transition-all shadow-lg"
              >
                Build Model
              </button>
              <button 
                onClick={handleReset}
                className="flex-1 py-3 bg-gradient-to-r from-[#ff6b6b] to-[#ff8e53] text-white font-semibold rounded-lg hover:opacity-90 transition-all shadow-lg"
              >
                Reset
              </button>
            </div>
          </div>
        </SectionCard>

        {/* Section 4: Model's Growth */}
        <SectionCard number="4" title="Model's Growth" isDark={isDark}>
          {!modelBuilt ? (
            <div className="text-center mb-8">
              <p className="text-gray-300 text-lg">
                Select a dataset and parameters, then click "Build Model"
              </p>
            </div>
          ) : (
            <div className="mb-8">
              <div className="text-center mb-6">
                <p className="text-gray-300 text-lg">
                  Model built successfully. Use the controls to navigate through {iterations / 10} steps of training.
                </p>
              </div>

              <div className="flex items-center justify-center gap-6">
                <button 
                  onClick={handlePrevious}
                  disabled={currentIteration <= 10}
                  className="px-6 py-3 bg-gradient-to-r from-[#ff6b6b] to-[#ff8e53] text-white font-semibold rounded-lg hover:opacity-90 transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  ◄ Previous
                </button>

                <input 
                  type="range" 
                  min="10" 
                  max={iterations} 
                  step="10"
                  value={currentIteration}
                  onChange={(e) => setCurrentIteration(parseInt(e.target.value))}
                  className="w-96 h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer accent-[#3b82f6]"
                />

                <button 
                  onClick={handleNext}
                  disabled={currentIteration >= iterations}
                  className="px-6 py-3 bg-gradient-to-r from-[#ff6b6b] to-[#ff8e53] text-white font-semibold rounded-lg hover:opacity-90 transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next ►
                </button>

                <div className="text-white font-semibold">
                  Iteration: {currentIteration}/{iterations}
                </div>

                <button 
                  onClick={handlePlay}
                  className="px-6 py-3 bg-gradient-to-r from-[#ff6b6b] to-[#ff8e53] text-white font-semibold rounded-lg hover:opacity-90 transition-all shadow-lg"
                >
                  ► Play
                </button>
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 gap-6">
            {/* Linear Regression Model Chart */}
            <div className="bg-gradient-to-br from-[#2a1850] to-[#1a0f35] rounded-2xl p-6 border-2 border-[#4a2f80] shadow-2xl">
              <div className="text-center mb-4">
                <h3 className="text-gray-400 text-sm font-semibold">
                  {modelBuilt ? `Linear Regression Model (Iteration ${currentIteration})` : 'Linear Regression Model - Build a model to see results'}
                </h3>
              </div>
              
              <div className="relative h-96 bg-[#1a0f35]/50 rounded-lg p-6">
                <svg className="w-full h-full" viewBox="0 0 500 400">
                  <defs>
                    <pattern id="grid4" width="50" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 50 0 L 0 0 0 40" fill="none" stroke="#6b46c1" strokeWidth="0.5"/>
                    </pattern>
                  </defs>
                  <rect width="500" height="400" fill="url(#grid4)" />
                  
                  <line x1="50" y1="350" x2="480" y2="350" stroke="#9d4edd" strokeWidth="2"/>
                  <line x1="50" y1="350" x2="50" y2="30" stroke="#9d4edd" strokeWidth="2"/>
                  
                  {[120, 140, 160, 180, 200, 220, 240, 260].map((val, i) => (
                    <text key={i} x="15" y={350 - ((val - 120) * 2.5) + 5} fill="#9ca3af" fontSize="10">
                      {val}
                    </text>
                  ))}
                  
                  {[25, 30, 35, 40, 45, 50, 55, 60].map((val, i) => (
                    <text key={i} x={50 + (i * 60) - 10} y="370" fill="#9ca3af" fontSize="10">
                      {val}
                    </text>
                  ))}
                  
                  <text x="10" y="200" fill="#9ca3af" fontSize="11" transform="rotate(-90 10 200)">
                    Sales Revenue (thousands $)
                  </text>
                  <text x="220" y="390" fill="#9ca3af" fontSize="11">
                    Marketing Budget (thousands $)
                  </text>

                  {modelBuilt && (
                    <>
                      {/* Legend */}
                      <rect x="140" y="40" width="90" height="35" fill="#1a0f35" stroke="#4a2f80" strokeWidth="1" rx="3"/>
                      <circle cx="155" cy="52" r="4" fill="#3b82f6"/>
                      <text x="165" y="56" fill="#9ca3af" fontSize="10">Data Points</text>
                      <line x1="145" y1="68" x2="165" y2="68" stroke="#ff6b6b" strokeWidth="2"/>
                      <text x="170" y="71" fill="#9ca3af" fontSize="10">Best Fit Line</text>

                      {/* Data points */}
                      {[
                        {x: 60, y: 320}, {x: 110, y: 300}, {x: 160, y: 275},
                        {x: 210, y: 260}, {x: 260, y: 235}, {x: 310, y: 215},
                        {x: 360, y: 190}, {x: 410, y: 165}, {x: 460, y: 140}
                      ].map((point, i) => (
                        <circle 
                          key={i} 
                          cx={point.x} 
                          cy={point.y} 
                          r="5" 
                          fill="#3b82f6" 
                          stroke="#60a5fa" 
                          strokeWidth="2"
                        />
                      ))}
                      
                      {/* Regression line - animates based on iteration */}
                      <line 
                        x1="50" 
                        y1={340 - (currentIteration / iterations) * 20} 
                        x2="480" 
                        y2={140 - (currentIteration / iterations) * 10} 
                        stroke="#ff6b6b" 
                        strokeWidth="3" 
                        strokeLinecap="round"
                      />
                    </>
                  )}
                </svg>
              </div>
            </div>

            {/* Parameter vs Cost Chart */}
            <div className="bg-gradient-to-br from-[#2a1850] to-[#1a0f35] rounded-2xl p-6 border-2 border-[#4a2f80] shadow-2xl">
              <div className="text-center mb-4">
                <h3 className="text-gray-400 text-sm font-semibold">
                  {modelBuilt ? `Parameter (θ) vs Cost (Iteration ${currentIteration})` : 'Parameter vs Cost - Build a model to see results'}
                </h3>
              </div>
              
              <div className="relative h-96 bg-[#1a0f35]/50 rounded-lg p-6">
                <svg className="w-full h-full" viewBox="0 0 500 400">
                  <defs>
                    <pattern id="grid5" width="50" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 50 0 L 0 0 0 40" fill="none" stroke="#6b46c1" strokeWidth="0.5"/>
                    </pattern>
                  </defs>
                  <rect width="500" height="400" fill="url(#grid5)" />
                  
                  <line x1="50" y1="350" x2="480" y2="350" stroke="#9d4edd" strokeWidth="2"/>
                  <line x1="50" y1="350" x2="50" y2="30" stroke="#9d4edd" strokeWidth="2"/>
                  
                  {[0.15, 0.20, 0.25, 0.30, 0.35, 0.40, 0.45, 0.50, 0.55].map((val, i) => (
                    <text key={i} x="18" y={350 - (i * 40) + 5} fill="#9ca3af" fontSize="10">
                      {val.toFixed(2)}
                    </text>
                  ))}
                  
                  {/* X-axis labels */}
                  {[0.050, 0.087, 0.142, 0.185, 0.228, 0.264, 0.301, 0.335, 0.369, 0.400].map((val, i) => (
                    <text key={i} x={50 + (i * 43) - 15} y="370" fill="#9ca3af" fontSize="9">
                      {val.toFixed(3)}
                    </text>
                  ))}
                  
                  <text x="10" y="200" fill="#9ca3af" fontSize="11" transform="rotate(-90 10 200)">
                    Cost
                  </text>
                  <text x="220" y="390" fill="#9ca3af" fontSize="11">
                    Parameter (θ)
                  </text>

                  {modelBuilt && (
                    <>
                      {/* Legend */}
                      <rect x="380" y="40" width="80" height="30" fill="#1a0f35" stroke="#4a2f80" strokeWidth="1" rx="3"/>
                      <line x1="390" y1="55" x2="410" y2="55" stroke="#22d3ee" strokeWidth="2"/>
                      <text x="415" y="58" fill="#9ca3af" fontSize="10">Cost</text>

                      {/* Cost descent curve - exponential decay from top-left to bottom-right */}
                      <path
                        d={(() => {
                          const numPoints = Math.min(Math.floor(currentIteration / 10) + 1, 11);
                          let pathData = '';
                          for (let i = 0; i < numPoints; i++) {
                            const progress = i / 10;
                            const x = 50 + (progress * 430);
                            // Exponential decay curve
                            const cost = 0.55 - (0.35 * (1 - Math.exp(-progress * 2)));
                            const y = 350 - ((cost - 0.15) / 0.40 * 320);
                            pathData += `${i === 0 ? 'M' : 'L'} ${x},${y} `;
                          }
                          return pathData;
                        })()}
                        fill="none"
                        stroke="#22d3ee"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      
                      {/* Current point */}
                      {(() => {
                        const progress = Math.min(Math.floor(currentIteration / 10), 10) / 10;
                        const x = 50 + (progress * 430);
                        const cost = 0.55 - (0.35 * (1 - Math.exp(-progress * 2)));
                        const y = 350 - ((cost - 0.15) / 0.40 * 320);
                        return (
                          <circle 
                            cx={x} 
                            cy={y} 
                            r="6" 
                            fill="#22d3ee" 
                            stroke="#7dd3fc" 
                            strokeWidth="2"
                          />
                        );
                      })()}
                    </>
                  )}
                </svg>
              </div>
            </div>
          </div>
        </SectionCard>
      </main>
    </div>
  );
}