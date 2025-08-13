"use client"
import React, { FC } from 'react';
import {
  CreditCardOutlined,
  LogoutOutlined,
  OrderedListOutlined,
  ProfileFilled,
  SettingOutlined,
  ShopOutlined,
  UserOutlined,
} from '@ant-design/icons';

import { Avatar, Breadcrumb, Button, Dropdown, Layout, Menu, theme } from 'antd';
import Link from 'next/link';
import ChildrenInterface from '@/interface/children.interface';
import Logo from '../shared/Logo';
import { usePathname } from 'next/navigation';

const { Header, Content, Footer, Sider } = Layout;

const siderStyle: React.CSSProperties = {
  overflow: 'auto',
  height: '100vh',
  position: 'sticky',
  insetInlineStart: 0,
  top: 0,
  bottom: 0,
  scrollbarWidth: 'thin',
  scrollbarGutter: 'stable',
};

const AdminLayout: FC<ChildrenInterface> = ({children}) => {
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  const pathname = usePathname()

  const menus = [
    {
      icon: <ShopOutlined/>,
      label: <Link href='/admin/products' >Products</Link>,
      key: "products"
    },
    {
      icon: <OrderedListOutlined/>,
      label: <Link href='/admin/orders' >Orders</Link>,
      key: "orders"
    },
    {
      icon: <CreditCardOutlined/>,
      label: <Link href='/admin/payments' >Payments</Link>,
      key: "payments"
    },
    {
      icon: <UserOutlined/>,
      label: <Link href='/admin/users' >Users</Link>,
      key: "users"
    }
  ]

  const accountMenu = {
    items: [
      {
        icon: <ProfileFilled/>,
        label: <a href="">Manjit Singh</a>,
        key: "name"
      },
      {
        icon: <LogoutOutlined/>,
        label: <a href="">Logout</a>,
        key: "logout"
      },
      {
        icon: <SettingOutlined/>,
        label: <a href="">Settings</a>,
        key: "settings"
      },
    ]
  }

  const getBreadCrumbs = (pathname: string)=> {
    const arr = pathname.split('/')
    const bread = arr.map((item)=>({
      title: item
    }))
    return bread
  }
  return (
    <Layout hasSider>
      <Sider style={siderStyle} width={250}>
        <div className="demo-logo-vertical" />
        <Menu theme="dark" mode="inline" items={menus} />
      </Sider>
      <Layout>
        <Header style={{ padding: 0, background: colorBgContainer }}className='flex items-center' >
          <div className='px-8 flex justify-between items-center w-full'>
            <Logo />
            <div className=''>
              <Dropdown
                menu={accountMenu}
              >
                <Avatar 
                  size='large'
                  src='/images/avt.png'
                />
              </Dropdown>
            </div>
          </div>
        </Header>
        <Content style={{ margin: '24px 16px 0', overflow: 'initial' }} className='px-8 flex flex-col gap-8'>
              <Breadcrumb
                items={getBreadCrumbs(pathname)}
              />
          <div
            style={{
              padding: 24,
              background: colorBgContainer,
              borderRadius: borderRadiusLG,
            }}
          >
            {children}
          </div>
        </Content>
      </Layout>
    </Layout>
  );
};

export default AdminLayout; 