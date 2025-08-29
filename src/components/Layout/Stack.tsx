import React, { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface StackProps {
  children: ReactNode;
  direction?: 'vertical' | 'horizontal';
  spacing?: string;
  className?: string;
  align?: 'start' | 'center' | 'end' | 'stretch';
  justify?: 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly';
  wrap?: boolean;
  animated?: boolean;
}

const Stack: React.FC<StackProps> = ({
  children,
  direction = 'vertical',
  spacing = '4',
  className = '',
  align = 'stretch',
  justify = 'start',
  wrap = false,
  animated = false
}) => {
  const isVertical = direction === 'vertical';
  
  const alignClasses = {
    start: isVertical ? 'items-start' : 'justify-start',
    center: isVertical ? 'items-center' : 'justify-center',
    end: isVertical ? 'items-end' : 'justify-end',
    stretch: isVertical ? 'items-stretch' : 'justify-stretch'
  };

  const justifyClasses = {
    start: isVertical ? 'justify-start' : 'items-start',
    center: isVertical ? 'justify-center' : 'items-center',
    end: isVertical ? 'justify-end' : 'items-end',
    between: isVertical ? 'justify-between' : 'items-between',
    around: isVertical ? 'justify-around' : 'items-around',
    evenly: isVertical ? 'justify-evenly' : 'items-evenly'
  };

  const baseClasses = [
    'flex',
    isVertical ? 'flex-col' : 'flex-row',
    isVertical ? `space-y-${spacing}` : `space-x-${spacing}`,
    alignClasses[align],
    justifyClasses[justify],
    wrap ? 'flex-wrap' : '',
    className
  ].filter(Boolean).join(' ');

  const MotionDiv = animated ? motion.div : 'div';

  return (
    <MotionDiv className={baseClasses}>
      {children}
    </MotionDiv>
  );
};

export default Stack;