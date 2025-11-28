type ProgressBarProps = {
  value: number;
  showLabel?: boolean;
};

function ProgressBar({ value, showLabel = false }: ProgressBarProps) {
  return (
    <div className="w-full">
      {showLabel && (
        <div className="mb-2 flex items-center justify-between text-xs">
          <span className="text-gray-400">Progress</span>
          <span className="font-medium text-gray-300">{value}%</span>
        </div>
      )}
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-gray-800/50 backdrop-blur-sm">
        <div
          className="h-full rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 bg-[length:200%_100%] transition-all duration-500 ease-out shadow-lg shadow-purple-500/50 animate-pulse"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}

export default ProgressBar;

