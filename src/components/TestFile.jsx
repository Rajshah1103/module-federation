import React, { useState} from "react";


const TestFile = () => {

    const [count, setCount] = useState(0);

    return (
        <div>
            Test File
            <button onClick={() => setCount(count + 1)}>Count: {count}</button>
        </div>
    )
};

export default TestFile;