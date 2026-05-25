import { useState } from 'react';
import { Layout, Menu, Button, theme } from 'antd';
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  DashboardOutlined,
  ShoppingOutlined,
  LogoutOutlined, // Chiqish ikonkasini import qilamiz
} from '@ant-design/icons';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';

const { Header, Sider, Content } = Layout;

export default function Admin() {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  // Chiqish funksiyasi
  const handleLogout = () => {
    localStorage.removeItem('token'); // Tokenni tozalash
    navigate('/'); // Login sahifasiga otish
  };

  return (
    <Layout className="min-h-screen">
      {/* Sider ichiga h-screen flex flex-col beramiz, 
        shunda kontentlar tepaga, chiqish tugmasi esa eng pastga taqaladi 
      */}
      <Sider
        trigger={null}
        collapsible
        collapsed={collapsed}
        className="sticky top-0 h-screen" // Sider oyna balandligida turadi
      >
        {/* ASOSIY O'ZGARISH: Sider ichida to'liq balandlikdagi flex-konteyner ochamiz */}
        <div className="h-full flex flex-col justify-between">
          {/* Yuqori qism (Logo + Menyu) */}
          <div className="flex-1">
            <div className="h-16 flex items-center justify-center text-white font-bold border-b border-gray-700 mx-4 mb-4 whitespace-nowrap overflow-hidden">
              {collapsed ? 'A' : 'ADMIN PANEL'}
            </div>

            <Menu
              theme="dark"
              mode="inline"
              selectedKeys={[location.pathname]}
              onClick={({ key }) => {
                if (key !== 'home') navigate(key);
              }}
              items={[
                { key: '/admin', icon: <DashboardOutlined />, label: 'Dashboard' },
                {
                  key: '/admin/products',
                  icon: <ShoppingOutlined />,
                  label: 'Mahsulotlar',
                },
              ]}
            />
          </div>

          {/* Pastki qism - Endi bu block 100% eng pastga taqaladi */}
          <div className="p-4 border-t border-gray-800 mb-2">
            {collapsed ? (
              <Button
                type="text"
                danger
                icon={<LogoutOutlined className="text-lg" />}
                onClick={handleLogout}
                className="w-full h-10 flex items-center justify-center hover:bg-red-950/30 transition-colors"
              />
            ) : (
              <Button
                type="primary"
                danger
                ghost
                icon={<LogoutOutlined />}
                onClick={handleLogout}
                className="w-full h-10 flex items-center justify-center gap-2 font-medium rounded-lg"
              >
                Tizimdan chiqish
              </Button>
            )}
          </div>
        </div>
      </Sider>

      <Layout>
        <Header
          className="p-0 flex items-center justify-between pr-6 sticky top-0 z-10"
          style={{ background: colorBgContainer }}
        >
          <Button
            type="text"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed(!collapsed)}
            className="text-lg w-16 h-16"
          />
          <div>Admin Panel</div>
        </Header>

        <Content
          className="m-6 p-6"
          style={{ background: colorBgContainer, borderRadius: borderRadiusLG }}
        >
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
}
