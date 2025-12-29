// Themed components (Light/Dark)

import React from "react";

const withTheme = (WrappedComponent) => {
    return function ThemedComponent(props) {
        const theme = props.theme || "light";

        const styles =
            theme === "dark"
                ? { background: "#222", color: "#fff", padding: "20px" }
                : { background: "#fff", color: "#000", padding: "20px" };

        return (
            <div style={styles}>
                <WrappedComponent {...props} />
            </div>
        );
    };
};

export default withTheme;
