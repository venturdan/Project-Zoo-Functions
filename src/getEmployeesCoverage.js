const data = require('../data/zoo_data');

function getCoverage(employee) {
  if (!employee) {
    throw new Error('Informações inválidas');
  }
  const coveredSpecies = data.species.filter((species) =>
    employee.responsibleFor.includes(species.id));
  const speciesNames = coveredSpecies.map((species) => species.name);
  const locations = coveredSpecies.map((species) => species.location);
  return {
    id: employee.id,
    fullName: `${employee.firstName} ${employee.lastName}`,
    species: speciesNames,
    locations,
  };
}

function getEmployeesCoverage(parameter) {
  if (!parameter) {
    return data.employees.map((employee) => getCoverage(employee));
  }
  if (parameter.name) {
    const foundEmployee = data.employees.find((employee) =>
      employee.firstName === parameter.name || employee.lastName === parameter.name);
    return getCoverage(foundEmployee);
  }
  if (parameter.id) {
    const foundEmployee = data.employees.find((employee) => employee.id === parameter.id);
    return getCoverage(foundEmployee);
  }
}

module.exports = getEmployeesCoverage;
