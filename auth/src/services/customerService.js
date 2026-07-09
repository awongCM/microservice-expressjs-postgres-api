const { Customer } = require("../db/models");
const { CustomerNotFoundException } = require("../exceptions");

async function getCustomerById(id) {
  const customer = await Customer.findByPk(id);
  if (!customer) {
    throw new CustomerNotFoundException("Customer not found");
  }

  return {
    id: customer.id,
    name: customer.name,
    email: customer.email,
    address: customer.address,
  };
}

module.exports = { getCustomerById };
