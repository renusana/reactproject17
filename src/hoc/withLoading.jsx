// Loading & Error Handler

import React, { useEffect, useState } from "react";

const withLoading = (WrappedComponent, apiCall) => {
    return function LoadingComponent(props) {
        const [data, setData] = useState(null);
        const [loading, setLoading] = useState(true);
        const [error, setError] = useState("");

        useEffect(() => {
            apiCall()
                .then((res) => {
                    setData(res);
                    setLoading(false);
                })
                .catch(() => {
                    setError("Failed to fetch data ⚠️");
                    setLoading(false);
                });
        }, []);

        if (loading) return <h2>Loading...</h2>;
        if (error) return <h3 style={{ color: "red" }}>{error}</h3>;

        return <WrappedComponent data={data} {...props} />;
    };
};

export default withLoading;
