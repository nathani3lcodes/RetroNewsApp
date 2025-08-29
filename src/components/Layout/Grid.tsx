import React, { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface GridProps {
  children: ReactNode;
  cols?: {
    default?: number;
    sm?: number;
    md?: number;
    lg?: number;
    xl?: number;
  };
  gap?: string;
  className?: string;
  animated?: boolean;
}

const Grid: React.FC<GridProps> = ({
  children,
  cols = { default: 1, md: 2, lg: 3 },
  gap = '6',
  className = '',
  animated = false
}) => {
  const gridClasses = [
    'grid',
    `gap-${gap}`,
    cols.default && `grid-cols-${cols.default}`,
    cols.sm && `sm:grid-cols-${cols.sm}`,
    cols.md && `md:grid-cols-${cols.md}`,
    cols.lg && `lg:grid-cols-${cols.lg}`,
    cols.xl && `xl:grid-cols-${cols.xl}`,
    className
  ].filter(Boolean).join(' ');

  const MotionDiv = animated ? motion.div : 'div';

  return (
    <MotionDiv className={gridClasses}>
      {children}
    </MotionDiv>
  );
};

export default Grid;