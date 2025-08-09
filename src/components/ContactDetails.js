import { Card, Avatar } from 'antd';
import { motion } from 'framer-motion'; // ⬅️ Install: npm install framer-motion

export default function ContactDetail({ contact }) {
  if (!contact) {
    return (
      <div className="text-center mt-10 text-gray-500 dark:text-gray-400">
        Select a contact to view details.
      </div>
    );
  }

  return (
    <motion.div
      key={contact.id}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <Card
        title={<span className="text-gray-900 dark:text-gray-100">Contact Details</span>}
        className="bg-white dark:bg-gray-800 transition-colors"
      >
        <div className="flex items-center gap-4 mb-4">
          <Avatar size={64} src={contact.avatar} />
          <div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">{contact.name}</h2>
            <p className="text-gray-700 dark:text-gray-300">{contact.email}</p>
            <p className="text-gray-700 dark:text-gray-300">{contact.phone}</p>
          </div>
        </div>
        <p className="text-gray-700 dark:text-gray-300">
          <strong>Address:</strong> {contact.address}
        </p>
      </Card>
    </motion.div>
  );
}
