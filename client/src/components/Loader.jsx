export default function Loader({ className = '' }) {
  return (
    <div className={`flex items-center justify-center ${className}`}>
      <div
        className="h-12 w-12 animate-spin rounded-full border-4 border-gray-700 border-t-cinestream-red"
        role="status"
        aria-label="Loading"
      />
    </div>
  );
}
