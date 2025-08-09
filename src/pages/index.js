import { useState, useEffect } from 'react';
import { contacts as defaultContacts } from '@/data/contacts';
import SearchBar from '@/components/SearchBar';
import ContactList from '@/components/ContactList';
import ContactDetail from '@/components/ContactDetails';
import { Button, Modal, Form, Input, message } from 'antd';
import { MoonOutlined, SunOutlined } from '@ant-design/icons'; // ⬅️ Ant icons

export default function Home() {
  const [searchTerm, setSearchTerm] = useState('');
  const [contacts, setContacts] = useState([]);
  const [selectedContact, setSelectedContact] = useState(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingContact, setEditingContact] = useState(null);
  const [darkMode, setDarkMode] = useState(false);

  // Dark mode load from localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      document.documentElement.classList.add('dark');
      setDarkMode(true);
    }
  }, []);

  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    if (newMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  // Load contacts from localStorage when page loads
  useEffect(() => {
    const storedContacts = localStorage.getItem('contacts');
    if (storedContacts) {
      setContacts(JSON.parse(storedContacts));
    } else {
      setContacts(defaultContacts);
    }
  }, []);

  // Save contacts to localStorage whenever contacts change
  useEffect(() => {
    localStorage.setItem('contacts', JSON.stringify(contacts));
  }, [contacts]);

  const filteredContacts = contacts.filter((contact) =>
    contact.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAdd = () => {
    setEditingContact(null);
    setIsModalVisible(true);
  };

  const handleEdit = (contact) => {
    setEditingContact(contact);
    setIsModalVisible(true);
  };

  const handleDelete = (contactId) => {
    setContacts(contacts.filter((c) => c.id !== contactId));
    if (selectedContact?.id === contactId) {
      setSelectedContact(null);
    }
    message.success('Contact deleted successfully');
  };

  const handleSave = (values) => {
    if (editingContact) {
      // Edit mode
      setContacts(
        contacts.map((c) =>
          c.id === editingContact.id ? { ...editingContact, ...values } : c
        )
      );
      if (selectedContact?.id === editingContact.id) {
        setSelectedContact({ ...editingContact, ...values });
      }
      message.success('Contact updated successfully');
    } else {
      // Add mode
      const newContact = {
        id: Date.now(),
        avatar: `https://i.pravatar.cc/150?u=${values.email}`,
        ...values,
      };
      setContacts([...contacts, newContact]);
      message.success('Contact added successfully');
    }
    setIsModalVisible(false);
  };

  return (
   <div className="min-h-screen p-6 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300">
      <h1 className="text-2xl font-bold mb-4 flex justify-between items-center">
  Contact Book
  <div className="flex gap-2">
    <Button onClick={toggleDarkMode}>
      {darkMode ? <SunOutlined /> : <MoonOutlined />}
    </Button>
    <Button type="primary" onClick={handleAdd}>
      + Add Contact
    </Button>
  </div>
</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1">
          <SearchBar onSearch={setSearchTerm} />
          <ContactList contacts={filteredContacts} onSelect={setSelectedContact} />
        </div>
        <div className="md:col-span-2">
          <ContactDetail
            contact={selectedContact}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </div>
      </div>

      {/* Add/Edit Contact Modal */}
      <Modal
        title={editingContact ? 'Edit Contact' : 'Add Contact'}
        open={isModalVisible}
        onCancel={() => setIsModalVisible(false)}
        footer={null}
      >
        <Form
          initialValues={editingContact || {}}
          onFinish={handleSave}
          layout="vertical"
        >
          <Form.Item name="name" label="Name" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="email" label="Email" rules={[{ required: true, type: 'email' }]}>
            <Input />
          </Form.Item>
          <Form.Item name="phone" label="Phone" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="address" label="Address" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Button type="primary" htmlType="submit" block>
            Save
          </Button>
        </Form>
      </Modal>
    </div>
  );
}
