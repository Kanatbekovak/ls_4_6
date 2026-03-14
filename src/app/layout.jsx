import React from "react"
import { Outlet,NavLink } from "react-router-dom"
import { ConfigProvider,Typography,Menu,Layout } from "antd"
import { Header} from 'antd/es/layout/layout.js'

export function LayoutApp() {

  return (
    <>
      <ConfigProvider>
        <Layout style={{minHeight:'100vh'}}>
          <Layout.Header style={{backgroundColor: '#fff',display:'flex',alignItems: 'center', justifyContent: 'space-between'}}>
            <Typography.Title href={''} level={3} style={{ margin: 0 }}>Apple Store</Typography.Title>
            <Menu
              style={{ flex: 1, minWidth: 0,justifyContent: 'flex-end', borderBottom: 'none'}}
              mode="horizontal"
              selectable={false}
              items= {[
                {
                  key: 'products',
                  label: (
                    <NavLink to={'/products'}>Продукт</NavLink>
                  )
                },
                {
                  key: 'profile',
                  label: (
                    <NavLink to={'/profile'}>Профиль</NavLink>
                  )
                },
                {
                  key: 'cart',
                  label: (
                    <NavLink to={'/products'}>Корзина</NavLink>
                  )
                }
              ]}
            />
          </Layout.Header>
          <Layout.Content style={{ padding: '24px' }}>
              <Outlet/>
          </Layout.Content>
        </Layout>
      </ConfigProvider>
      
    </>
  )
}
