// Authentication Protected Page

import React from "react";

const withAuth = (WrappedComponent) => {
    return function AuthComponent(props) {
        const isAuthenticated = props.isAuthenticated; // coming from parent or context

        if (!isAuthenticated) {
            return <h2 style={{ color: "red" }}>Access Denied ❌</h2>;
        }

        return <WrappedComponent {...props} />;
    };
};

export default withAuth;
