import { useState } from 'react';
import { AppstoreOutlined, UserOutlined,  } from '@ant-design/icons';
import type { MenuProps } from 'antd';
import { Menu } from 'antd';
import { Link } from 'react-router';

type MenuItem = Required<MenuProps>['items'][number];

const items: MenuItem[] = [
  {
    key: 'users',
    label: (
      <Link to="/">
        Users
      </Link>
    ),
    icon: <UserOutlined />
  },
  {
    key: 'todos',
    label: (
      <Link to="/todos">
        Todos
      </Link>
    ),
    icon: <AppstoreOutlined/>
  },
];

export default function MainNav() {
    const [current, setCurrent] = useState('mail');

    const onClick: MenuProps['onClick'] = (e) => {
        console.log('click ', e);
        setCurrent(e.key);
    };

    return <Menu onClick={onClick} selectedKeys={[current]} mode="horizontal" items={items} />;
};
