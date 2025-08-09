import { List, Avatar } from 'antd';

export default function ContactList({ contacts, onSelect }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 transition-colors">
      <List
        itemLayout="horizontal"
        dataSource={contacts}
        renderItem={(item) => (
          <List.Item
            className="hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md cursor-pointer"
            onClick={() => onSelect(item)}
          >
            <List.Item.Meta
              avatar={<Avatar src={item.avatar} />}
              title={<span className="text-gray-900 dark:text-gray-100">{item.name}</span>}
              description={<span className="text-gray-600 dark:text-gray-400">{item.email}</span>}
            />
          </List.Item>
        )}
      />
    </div>
  );
}
