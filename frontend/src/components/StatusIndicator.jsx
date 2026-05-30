export default function StatusIndicator({ isListening, isSpeaking, isProcessing }) {
  let statusText = 'Ready';
  let statusColor = 'text-gray-400';

  if (isListening) {
    statusText = 'Listening...';
    statusColor = 'text-blue-400';
  } else if (isSpeaking) {
    statusText = 'Speaking...';
    statusColor = 'text-yellow-400';
  } else if (isProcessing) {
    statusText = 'Processing...';
    statusColor = 'text-purple-400';
  }

  return (
    <div className="text-center">
      <span className={`text-lg font-semibold ${statusColor}`}>
        {statusText}
      </span>
    </div>
  );
}