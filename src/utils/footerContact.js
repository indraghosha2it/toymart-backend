const Footer = require('../models/Footer');

const getFooterContact = async () => {
  const footer = await Footer.findOne({ isActive: true }).sort({ updatedAt: -1 }).lean();
  const contactColumn = footer?.columns?.find((column) => column.type === 'contact');
  const items = contactColumn?.items || [];
  const getValue = (type) => items.find((item) => item.type === type)?.value;

  return {
    address: getValue('address') || footer?.company?.address || 'Dhaka, Bangladesh',
    phone: getValue('phone') || footer?.company?.phone || '',
    email: getValue('email') || footer?.company?.email || '',
  };
};

module.exports = { getFooterContact };
