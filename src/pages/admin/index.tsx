import { useState } from "react";
import { Layout, Menu, Button, theme } from "antd";
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  DashboardOutlined,
  ShoppingOutlined,
  HomeOutlined,
} from "@ant-design/icons";
import { Link, Outlet, useNavigate, useLocation } from "react-router-dom";

const { Header, Sider, Content } = Layout;

export default function Admin() {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate(); // Sahifalarni o'zgartirish uchun hook (Vue'dagi useRouter)
  const location = useLocation(); // Joriy URL-ni aniqlash uchun (Vue'dagi useRoute)

  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  return (
    <Layout className="min-h-screen">
      <Sider
        trigger={null}
        collapsible
        collapsed={collapsed}
        className="sticky top-0 h-screen"
      >
        <div className="h-16 flex items-center justify-center text-white font-bold border-b border-gray-700 mx-4 mb-4">
          {collapsed ? "A" : "ADMIN PANEL"}
        </div>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[location.pathname]} // Aktiv menyuni URL-ga qarab belgilash
          onClick={({ key }) => {
            if (key !== "home") navigate(key);
          }}
          items={[
            { key: "/admin", icon: <DashboardOutlined />, label: "Dashboard" },
            {
              key: "/admin/products",
              icon: <ShoppingOutlined />,
              label: "Mahsulotlar",
            },
            {
              key: "home",
              icon: <HomeOutlined />,
              label: <Link to="/">Bosh sahifa</Link>,
            },
          ]}
        />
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
          {/* VUE'DAGI <router-view /> NING REACD-DAGI MUQOBILI */}
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
}
