function LoadingSkeleton() {
  return (
    <div
      className="loading-grid"
      role="status"
      aria-live="polite"
      aria-busy="true"
      aria-label="Loading tool inventory"
    >
      {[1, 2, 3, 4].map((item) => (
        <div
          key={item}
          className="loading-card"
          aria-hidden="true"
        >
          <div className="skeleton-line skeleton-line-short" />
          <div className="skeleton-line" />
          <div className="skeleton-line skeleton-line-medium" />
        </div>
      ))}

      <span className="sr-only">
        Loading tool inventory. Please wait.
      </span>
    </div>
  );
}

export default LoadingSkeleton;