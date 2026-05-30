const models = [
  { id: 'llama', name: 'LLaMA 3', description: 'Balanced performance' },
  { id: 'mixtral', name: 'Mixtral', description: 'Fast and efficient' },
  { id: 'gemma', name: 'Gemma', description: 'Lightweight model' }
];

export default function ModelSelector({ selectedModel, setSelectedModel }) {
  return (
    <div className="w-full max-w-md">
      <h2 className="text-xl font-semibold mb-3">Select AI Model</h2>
      <div className="grid grid-cols-3 gap-2">
        {models.map(model => (
          <button
            key={model.id}
            className={`p-3 rounded-lg transition-colors ${
              selectedModel === model.id
                ? 'bg-blue-600 text-white'
                : 'bg-gray-700 hover:bg-gray-600'
            }`}
            onClick={() => setSelectedModel(model.id)}
          >
            <div className="font-medium">{model.name}</div>
            <div className="text-xs opacity-80">{model.description}</div>
          </button>
        ))}
      </div>
    </div>
  );
}