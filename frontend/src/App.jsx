import { useState } from 'react';
import axios from 'axios';
import { Upload, Activity, Scissors, Brain, Play, CheckCircle } from 'lucide-react';

const API_URL = "https://drag-drop-ml-pipeline.onrender.com";

function App() {
  // State
  const [fileData, setFileData] = useState(null);
  const [config, setConfig] = useState({
    filename: "",
    target_column: "",
    scaling: "None",
    split_ratio: 0.2,
    model_type: "LogisticRegression"
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  // Handlers
  const handleUpload = async (e) => {
    const file = e.target.files[0];
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await axios.post(`${API_URL}/upload`, formData);
      setFileData(res.data);
      setConfig({ ...config, filename: res.data.filename, target_column: res.data.columns[res.data.columns.length - 1] });
    } catch (err) {
      alert("Upload failed");
    }
  };

  const runPipeline = async () => {
    setLoading(true);
    try {
      const res = await axios.post(`${API_URL}/run-pipeline`, config);
      setResult(res.data);
    } catch (err) {
      alert("Pipeline execution failed. Make sure target column is categorical/numeric.");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-10 font-sans text-slate-800">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-2 text-indigo-600">No-Code ML Builder</h1>
        <p className="mb-8 text-slate-500">Construct your pipeline linearly below.</p>

        {/* --- PIPELINE VISUALIZATION --- */}
        <div className="space-y-4">

          {/* Step 1: Data Ingestion */}
          <PipelineCard icon={<Upload />} title="1. Dataset" active={true}>
            {!fileData ? (
              <input type="file" onChange={handleUpload} className="block w-full text-sm text-slate-500
                file:mr-4 file:py-2 file:px-4
                file:rounded-full file:border-0
                file:text-sm file:font-semibold
                file:bg-indigo-50 file:text-indigo-700
                hover:file:bg-indigo-100
              "/>
            ) : (
              <div className="flex items-center gap-4 text-sm bg-green-50 p-3 rounded text-green-700">
                <CheckCircle size={16} /> 
                Uploaded: <strong>{fileData.filename}</strong> ({fileData.rows} rows, {fileData.columns.length} cols)
              </div>
            )}
          </PipelineCard>

          {/* Only show rest if file uploaded */}
          {fileData && (
            <>
              {/* Connector Line */}
              <div className="w-0.5 h-6 bg-slate-300 mx-auto"></div>

              {/* Step 2: Preprocessing */}
              <PipelineCard icon={<Activity />} title="2. Preprocessing" active={true}>
                <label className="block text-sm font-medium mb-1">Target Column (Label)</label>
                <select 
                  className="w-full p-2 border rounded mb-3"
                  value={config.target_column}
                  onChange={(e) => setConfig({...config, target_column: e.target.value})}
                >
                  {fileData.columns.map(col => <option key={col} value={col}>{col}</option>)}
                </select>

                <label className="block text-sm font-medium mb-1">Scaling Strategy</label>
                <div className="flex gap-2">
                   {['None', 'StandardScaler', 'MinMaxScaler'].map(opt => (
                     <button 
                       key={opt}
                       onClick={() => setConfig({...config, scaling: opt})}
                       className={`px-3 py-1 text-sm rounded border ${config.scaling === opt ? 'bg-indigo-600 text-white' : 'bg-white'}`}
                     >
                       {opt}
                     </button>
                   ))}
                </div>
              </PipelineCard>

              <div className="w-0.5 h-6 bg-slate-300 mx-auto"></div>

              {/* Step 3: Splitting */}
              <PipelineCard icon={<Scissors />} title="3. Train-Test Split" active={true}>
                <div className="flex items-center justify-between mb-2">
                   <span className="text-sm">Train: {Math.round((1-config.split_ratio)*100)}%</span>
                   <span className="text-sm">Test: {Math.round(config.split_ratio*100)}%</span>
                </div>
                <input 
                  type="range" min="0.1" max="0.5" step="0.1" 
                  value={config.split_ratio}
                  onChange={(e) => setConfig({...config, split_ratio: parseFloat(e.target.value)})}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
              </PipelineCard>

              <div className="w-0.5 h-6 bg-slate-300 mx-auto"></div>

              {/* Step 4: Model */}
              <PipelineCard icon={<Brain />} title="4. Model Selection" active={true}>
                 <div className="flex gap-4">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input 
                        type="radio" name="model" value="LogisticRegression"
                        checked={config.model_type === "LogisticRegression"}
                        onChange={() => setConfig({...config, model_type: "LogisticRegression"})}
                      />
                      Logistic Regression
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input 
                        type="radio" name="model" value="DecisionTree"
                        checked={config.model_type === "DecisionTree"}
                        onChange={() => setConfig({...config, model_type: "DecisionTree"})}
                      />
                      Decision Tree
                    </label>
                 </div>
              </PipelineCard>

              <div className="w-0.5 h-6 bg-slate-300 mx-auto"></div>

              {/* Action Button */}
              <div className="text-center">
                <button 
                  onClick={runPipeline}
                  disabled={loading}
                  className="bg-indigo-600 text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:bg-indigo-700 transition flex items-center gap-2 mx-auto"
                >
                  {loading ? "Training..." : <><Play size={18} /> Run Pipeline</>}
                </button>
              </div>
            </>
          )}

          {/* Step 5: Results */}
          {result && (
            <div className="mt-8 bg-white p-6 rounded-xl shadow-xl border-t-4 border-green-500 animate-fade-in">
               <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                 <CheckCircle className="text-green-500"/> Pipeline Results
               </h2>
               <div className="grid grid-cols-2 gap-8">
                 <div className="text-center p-4 bg-slate-50 rounded">
                    <p className="text-sm text-slate-500 uppercase font-bold">Model Accuracy</p>
                    <p className="text-4xl font-bold text-indigo-600">{result.accuracy}%</p>
                 </div>
                 <div className="p-4 bg-slate-50 rounded">
                    <p className="text-sm text-slate-500 uppercase font-bold mb-2">Confusion Matrix</p>
                    <div className="font-mono text-xs whitespace-pre bg-gray-800 text-green-400 p-2 rounded">
                      {JSON.stringify(result.confusion_matrix)}
                    </div>
                 </div>
               </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

// Simple Reusable Card Component
function PipelineCard({ icon, title, children, active }) {
  return (
    <div className={`bg-white p-5 rounded-lg border shadow-sm transition-all ${active ? 'opacity-100' : 'opacity-50'}`}>
      <div className="flex items-center gap-3 mb-4 pb-2 border-b">
        <div className="text-indigo-500">{icon}</div>
        <h3 className="font-semibold text-lg">{title}</h3>
      </div>
      <div>{children}</div>
    </div>
  );
}

export default App;
