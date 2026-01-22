import React, { useState, useId } from 'react';
import { CircleNavigation } from './CircleNavigation';
import { AnimatedYears } from './AnimatedYears';
import { EventsSlider } from './EventsSlider';
import { HistoricalDatesProps } from './types';
import './HistoricalDates.scss';

export const HistoricalDates: React.FC<HistoricalDatesProps> = ({
    data,
    className = '',
}) => {
    const [activeIndex, setActiveIndex] = useState(0);
    const blockId = useId();
    const activePeriod = data[activeIndex];
    const totalPeriods = data.length;

    const handlePeriodChange = (index: number) => {
        if (index >= 0 && index < totalPeriods) {
            setActiveIndex(index);
        }
    };

    const handlePrev = () => {
        handlePeriodChange(activeIndex - 1);
    };

    const handleNext = () => {
        handlePeriodChange(activeIndex + 1);
    };

    return (
        <section
            className={`historical-dates ${className}`}
            id={`historical-dates-${blockId}`}
            aria-label="Исторические даты"
        >
            {/* Vertical line decorations */}
            <div className="historical-dates__line historical-dates__line--vertical"></div>
            <div className="historical-dates__line historical-dates__line--horizontal"></div>

            {/* Header */}
            <header className="historical-dates__header">
                <div className="historical-dates__title-accent"></div>
                <h2 className="historical-dates__title">
                    Исторические<br />даты
                </h2>
            </header>

            {/* Circle navigation (desktop only) */}
            <div className="historical-dates__circle-wrapper">
                <CircleNavigation
                    periods={data}
                    activeIndex={activeIndex}
                    onPeriodChange={handlePeriodChange}
                />
            </div>

            {/* Animated years */}
            <div className="historical-dates__years">
                <AnimatedYears
                    startYear={activePeriod.startYear}
                    endYear={activePeriod.endYear}
                />
            </div>

            {/* Period navigation (mobile + desktop bottom) */}
            <nav className="historical-dates__nav">
                <div className="historical-dates__nav-counter">
                    {String(activeIndex + 1).padStart(2, '0')}/{String(totalPeriods).padStart(2, '0')}
                </div>
                <div className="historical-dates__nav-buttons">
                    <button
                        className="historical-dates__nav-button historical-dates__nav-button--prev"
                        onClick={handlePrev}
                        disabled={activeIndex === 0}
                        aria-label="Предыдущий период"
                    >
                        <svg width="10" height="14" viewBox="0 0 10 14" fill="none">
                            <path d="M8.5 1L2 7L8.5 13" stroke="currentColor" strokeWidth="2" />
                        </svg>
                    </button>
                    <button
                        className="historical-dates__nav-button historical-dates__nav-button--next"
                        onClick={handleNext}
                        disabled={activeIndex === totalPeriods - 1}
                        aria-label="Следующий период"
                    >
                        <svg width="10" height="14" viewBox="0 0 10 14" fill="none">
                            <path d="M1.5 1L8 7L1.5 13" stroke="currentColor" strokeWidth="2" />
                        </svg>
                    </button>
                </div>
            </nav>

            {/* Events slider */}
            <div className="historical-dates__slider">
                <EventsSlider
                    events={activePeriod.events}
                    periodId={activePeriod.id}
                />
            </div>

            {/* Mobile pagination dots */}
            <div className="historical-dates__dots">
                {data.map((_, index) => (
                    <button
                        key={index}
                        className={`historical-dates__dot ${index === activeIndex ? 'is-active' : ''}`}
                        onClick={() => handlePeriodChange(index)}
                        aria-label={`Период ${index + 1}`}
                    />
                ))}
            </div>
        </section>
    );
};

export default HistoricalDates;
