export interface HistoricalEvent {
    year: number;
    description: string;
}

export interface TimePeriod {
    id: number;
    title: string;
    startYear: number;
    endYear: number;
    events: HistoricalEvent[];
}

export interface HistoricalDatesProps {
    data: TimePeriod[];
    className?: string;
}

export interface CircleNavigationProps {
    periods: TimePeriod[];
    activeIndex: number;
    onPeriodChange: (index: number) => void;
}

export interface AnimatedYearsProps {
    startYear: number;
    endYear: number;
}

export interface EventsSliderProps {
    events: HistoricalEvent[];
    periodId: number;
}
