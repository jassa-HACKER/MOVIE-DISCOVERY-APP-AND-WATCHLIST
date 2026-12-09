import "../css/SkeletonCard.css";

function SkeletonCard() {
  return (
    <div className="skeleton-card">
      <div className="skeleton-poster skeleton-pulse" />
      <div className="skeleton-info">
        <div className="skeleton-title skeleton-pulse" />
        <div className="skeleton-year skeleton-pulse" />
        <div className="skeleton-rating skeleton-pulse" />
      </div>
    </div>
  );
}

export default SkeletonCard;