const data = require('../data/zoo_data');

function isManager(id, employees) {
  const manager = employees.find((employee) => employee.id === id && employee.isManager);
  return !!manager;
}

function getRelatedEmployees(id, employees) {
  const manager = employees.find((employee) => employee.id === id && employee.isManager);
  if (manager) {
    const managedEmployees = employees.filter((employee) => employee.managerId === id).map((employee) => `${employee.firstName} ${employee.lastName}`);
    return managedEmployees;
  }
  throw new Error('O id inserido não é de uma pessoa colaboradora gerente!');
}

module.exports = { isManager, getRelatedEmployees };
