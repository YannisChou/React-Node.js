import React from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import './Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // 菜单项配置（全部小写）
  const menuItems = [
    { name: 'Property Management', path: 'property' },
    { name: 'Client Management', path: 'client' },
    { name: 'Appointment Management', path: 'appointment' },
    { name: 'Sales Management', path: 'sales' },
    { name: 'Maintenance Requests', path: 'maintenance' },
    { name: 'Finance Management', path: 'finance' },
    { name: 'Staff Management', path: 'staff' },
  ];

  /**
   * 获取当前激活的菜单项（强制小写处理）
   * @returns {string} 当前路径的最后一段（小写）
   */
  const getActivePath = () => {
    const pathSegment = location.pathname.split('/').pop() || '';
    return pathSegment.toLowerCase();
  };

  /**
   * 处理菜单项点击导航
   * @param {string} path 目标路径（自动转为小写）
   */
const handleMenuClick = (path) => {
  // 拼接完整路径（如 "/dashboard/property"）
  console.log('點擊菜單:', path);
  navigate(`/dashboard/${path.toLowerCase()}`); 
};

  /**
   * 处理退出登录
   */
  const handleLogout = () => {
    console.log('Logging out...');
    navigate('/login'); // 退出到登录页（小写路径）
  };

  return (
    <div className="dashboard-container">
      {/* 左侧菜单栏 */}
      <div className="sidebar">
        <div className="menu-header">
          <h2>Dashboard</h2>
        </div>
        
        {/* 动态生成菜单项 */}
        {menuItems.map((item) => {
          const isActive = getActivePath() === item.path.toLowerCase();
          return (
            <div
              key={item.path}
              className={`menu-item ${isActive ? 'active' : ''}`}
              onClick={() => handleMenuClick(item.path)}
            >
              {item.name}
            </div>
          );
        })}
        
        {/* 退出按钮 */}
        <button 
          className="logout-button"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>

      {/* 右侧内容区 */}
      <div className="main-content">
        <Outlet /> {/* 子路由内容出口 */}
      </div>
    </div>
  );
};

export default Dashboard;