import React, { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { AnimatedYearsProps } from './types';

export const AnimatedYears: React.FC<AnimatedYearsProps> = ({
    startYear,
    endYear,
}) => {
    const startYearRef = useRef<HTMLSpanElement>(null);
    const endYearRef = useRef<HTMLSpanElement>(null);
    const [displayStartYear, setDisplayStartYear] = useState(startYear);
    const [displayEndYear, setDisplayEndYear] = useState(endYear);

    useEffect(() => {
        // Animate start year
        const startObj = { value: displayStartYear };
        gsap.to(startObj, {
            value: startYear,
            duration: 1,
            ease: 'power2.out',
            onUpdate: () => {
                setDisplayStartYear(Math.round(startObj.value));
            },
        });

        // Animate end year
        const endObj = { value: displayEndYear };
        gsap.to(endObj, {
            value: endYear,
            duration: 1,
            ease: 'power2.out',
            onUpdate: () => {
                setDisplayEndYear(Math.round(endObj.value));
            },
        });
    }, [startYear, endYear]);

    return (
        <div className="animated-years">
            <span ref={startYearRef} className="animated-years__start">
                {displayStartYear}
            </span>
            <span ref={endYearRef} className="animated-years__end">
                {displayEndYear}
            </span>
        </div>
    );
};
