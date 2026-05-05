import { Link, Outlet, useLocation } from 'react-router-dom'
import { Layout, Menu, Typography } from 'antd'
import { AppstoreOutlined, InfoCircleOutlined } from '@ant-design/icons'

const { Header, Content } = Layout

export function AppLayout() {
  const location = useLocation()
  const selectedKey = location.pathname.startsWith('/about') ? '/about' : '/'

  return (
    <Layout style={{ minHeight: '100svh' }}>
      <Header>
        <div
          style={{
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            justifyContent: 'space-between',
          }}
        >
          <Typography.Title level={4} style={{ margin: 0, color: '#fff', lineHeight: 1 }}>
            Kanban
          </Typography.Title>

          <Menu
            theme="dark"
            mode="horizontal"
            selectedKeys={[selectedKey]}
            items={[
              {
                key: '/',
                icon: <AppstoreOutlined />,
                label: <Link to="/">Board</Link>,
              },
              {
                key: '/about',
                icon: <InfoCircleOutlined />,
                label: <Link to="/about">About</Link>,
              },
            ]}
            style={{ minWidth: 220 }}
          />
        </div>
      </Header>
      <Content style={{ padding: 24 }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <Outlet />
        </div>
      </Content>
    </Layout>
  )
}

