import React from 'react';
import './Skeleton.css';

const Skeleton = ({ width, height, borderRadius = 8, className = '' }) => {
    return (
        <div
            className={`skeleton ${className}`}
            style={{
                width: typeof width === 'number' ? `${width}px` : width,
                height: typeof height === 'number' ? `${height}px` : height,
                borderRadius: `${borderRadius}px`
            }}
        ></div>
    );
};

export default Skeleton;