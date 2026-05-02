import React from 'react';
import Sidebar from './Sidebar';
import Header from './Header';

const Dashboard = ({ children }) => {
  return (
    <div className="dashboard-wrapper">
      <Sidebar />
      <div className="main-content">
        <Header />
        <div className="page-body">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;