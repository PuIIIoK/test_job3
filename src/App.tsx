import React from 'react';
import { HistoricalDates } from './components/HistoricalDates';
import { historicalData } from './data/historicalData';

const App: React.FC = () => {
    return (
        <main>
            <HistoricalDates data={historicalData} />
        </main>
    );
};

export default App;
