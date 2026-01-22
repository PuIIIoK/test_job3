import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { CircleNavigationProps } from './types';

export const CircleNavigation: React.FC<CircleNavigationProps> = ({
    periods,
    activeIndex,
    onPeriodChange,
}) => {
    const circleRef = useRef<SVGGElement>(null);
    const totalPeriods = periods.length;
    const radius = 265;
    const centerX = 265;
    const centerY = 265;

    // Calculate rotation angle for each period
    const getAngleForIndex = (index: number): number => {
        const angleStep = 360 / totalPeriods;
        return -index * angleStep;
    };

    // Calculate position for each dot on the circle
    const getDotPosition = (index: number) => {
        const angleStep = 360 / totalPeriods;
        // Start from top (-90 degrees) and go clockwise
        const angle = ((angleStep * index) - 60) * (Math.PI / 180);
        return {
            x: centerX + radius * Math.cos(angle),
            y: centerY + radius * Math.sin(angle),
        };
    };

    // Animate circle rotation when active index changes
    useEffect(() => {
        if (circleRef.current) {
            const targetRotation = getAngleForIndex(activeIndex);
            gsap.to(circleRef.current, {
                rotation: targetRotation,
                duration: 1,
                ease: 'power2.out',
                transformOrigin: `${centerX}px ${centerY}px`,
            });
        }
    }, [activeIndex, totalPeriods]);

    return (
        <div className="circle-navigation">
            <svg
                width="530"
                height="530"
                viewBox="0 0 530 530"
                className="circle-navigation__svg"
            >
                {/* Main circle */}
                <circle
                    cx={centerX}
                    cy={centerY}
                    r={radius}
                    fill="none"
                    stroke="rgba(66, 86, 122, 0.2)"
                    strokeWidth="1"
                />

                {/* Rotating group with dots */}
                <g ref={circleRef} className="circle-navigation__dots-group">
                    {periods.map((period, index) => {
                        const position = getDotPosition(index);
                        const isActive = index === activeIndex;

                        return (
                            <g
                                key={period.id}
                                className={`circle-navigation__dot-wrapper ${isActive ? 'is-active' : ''}`}
                                onClick={() => onPeriodChange(index)}
                                style={{ cursor: 'pointer' }}
                            >
                                {/* Dot background circle (visible on hover/active) */}
                                <circle
                                    cx={position.x}
                                    cy={position.y}
                                    r={isActive ? 28 : 3}
                                    fill={isActive ? '#F4F5F9' : '#42567A'}
                                    stroke={isActive ? 'rgba(66, 86, 122, 0.5)' : 'none'}
                                    strokeWidth="1"
                                    className="circle-navigation__dot"
                                />

                                {/* Number (visible when active) */}
                                {isActive && (
                                    <text
                                        x={position.x}
                                        y={position.y}
                                        textAnchor="middle"
                                        dominantBaseline="central"
                                        fill="#42567A"
                                        fontSize="20"
                                        fontFamily="'PT Sans', sans-serif"
                                        className="circle-navigation__number"
                                    >
                                        {index + 1}
                                    </text>
                                )}
                            </g>
                        );
                    })}
                </g>
            </svg>

            {/* Period title (shown next to active dot) */}
            <div className="circle-navigation__title">
                {periods[activeIndex]?.title}
            </div>
        </div>
    );
};
