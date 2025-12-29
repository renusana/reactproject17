// day19 miniprojects 1-4 High Order Components

import React from "react";

import withAuth from "./hoc/withAuth.jsx";
import withLoading from "./hoc/withLoading.jsx";
import withClickTracker from "./hoc/withClickTracker.jsx";
import withTheme from "./hoc/withTheme.jsx";

import Dashboard from "./components/Dashboard";
import Users from "./components/Users";
import Button from "./components/Button";
import ThemedBox from "./components/ThemedBox";

// Create a wrapped components

const ProtectedDashboard = withAuth(Dashboard);

const fakeApi = () =>
  new Promise((resolve) =>
    setTimeout(() => resolve([{ id: 1, name: "Renuka" }]), 1500)
  );

const UsersWithLoader = withLoading(Users, fakeApi);

const TrackedButton = withClickTracker(Button);

const DarkBox = withTheme(ThemedBox);

const App = () => {
  return (
    <div>
      <h1>HOC Mini Projects</h1>

      <ProtectedDashboard isAuthenticated={true} />

      <UsersWithLoader />

      <TrackedButton />

      <DarkBox theme="dark" />
    </div>
  );
};

export default App;



