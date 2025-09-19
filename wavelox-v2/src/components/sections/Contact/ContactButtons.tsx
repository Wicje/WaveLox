import React from 'react';

const ContactButtons: React.FC = () => {
  return (
    <div className="flex justify-center space-x-4 mt-8">
      <button className="p-3 rounded-full bg-red-500 text-white hover-zoom">
        <img src="/icons/contact/whatsapp.svg" alt="WhatsApp" width={24} height={24} />
      </button>
      <button className="p-3 rounded-full bg-red-500 text-white hover-zoom">
        <img src="/icons/contact/phone.svg" alt="Phone" width={24} height={24} />
      </button>
      <button className="p-3 rounded-full bg-red-500 text-white hover-zoom">
        <img src="/icons/contact/email.svg" alt="Email" width={24} height={24} />
      </button>
    </div>
  );
};

export default ContactButtons;
