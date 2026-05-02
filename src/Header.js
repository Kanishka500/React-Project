import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="top-header">
      <div className="header-Center">
        <div className="logo">
            <h1>ABC <span>2.0.1</span></h1>
            <p>ABC Holding PVT Ltd.</p>
        </div>
      </div>
     
        <FaBell className="icon" />
        <div className="user-profile">
          <div className="user-info">
            <span className="user-name">admin</span>
            <span className="user-role">Company Admin</span>
          </div>
          <FaUserCircle size={30} />
        </div>
    
    </header>
  );
};

export default Header;