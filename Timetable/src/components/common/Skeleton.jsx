/**
 * Skeleton Loader Component
 * Placeholder for loading content
 */
import PropTypes from 'prop-types';

const Skeleton = ({ width = '100%', height = '1rem', className = '', variant = 'rectangular' }) => {
  const variantClasses = {
    rectangular: 'rounded',
    circular: 'rounded-full',
    text: 'rounded'
  };

  return (
    <div
      className={`bg-gray-200 dark:bg-gray-700 animate-pulse ${variantClasses[variant]} ${className}`}
      style={{ width, height }}
    />
  );
};

Skeleton.propTypes = {
  width: PropTypes.string,
  height: PropTypes.string,
  className: PropTypes.string,
  variant: PropTypes.oneOf(['rectangular', 'circular', 'text'])
};

export const SkeletonCard = () => (
  <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4 space-y-3">
    <div className="flex items-center justify-between">
      <Skeleton width="60px" height="20px" />
      <Skeleton width="80px" height="24px" variant="rectangular" />
    </div>
    <Skeleton width="70%" height="24px" />
    <div className="flex items-center justify-between">
      <Skeleton width="100px" height="16px" />
      <Skeleton width="60px" height="16px" />
    </div>
  </div>
);

export const SkeletonList = ({ count = 3 }) => (
  <div className="space-y-4">
    {Array.from({ length: count }).map((_, index) => (
      <SkeletonCard key={index} />
    ))}
  </div>
);

SkeletonList.propTypes = {
  count: PropTypes.number
};

export default Skeleton;
