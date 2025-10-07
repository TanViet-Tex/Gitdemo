import { useState } from 'react';

function app() {
    const [counter, setCounter] = useState(1)

    return (
        <div className="app">
            <h1>{counter}</h1>
        </div>
    );
}
