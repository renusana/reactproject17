// Click Tracker Page components

import React, { useState } from "react";

const withClickTracker = (WrappedComponent) => {
    return function ClickTracker(props) {
        const [count, setCount] = useState(0);

        return (
            <>
                <WrappedComponent
                    {...props}
                    count={count}
                    onClick={() => setCount(count + 1)}
                />
                <p>Clicked: {count} times 👍</p>
            </>
        );
    };
};

export default withClickTracker;
