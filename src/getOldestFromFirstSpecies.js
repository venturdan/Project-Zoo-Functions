const data = require('../data/zoo_data');

const getOldestFromFirstSpecies = (id) => {
  const foundEmployeeById = data.employees.find((employee) => employee.id === id);
  const firstAnimalId = foundEmployeeById.responsibleFor[0];
  const foundAnimalById = data.species.find((specie) => specie.id === firstAnimalId);
  const oldestAnimal = foundAnimalById.residents.reduce((prev, current) =>
    ((prev.age > current.age) ? prev : current));
  return [oldestAnimal.name, oldestAnimal.sex, oldestAnimal.age];
};

module.exports = getOldestFromFirstSpecies;
