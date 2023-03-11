const data = require('../data/zoo_data');

const getAnimalsOlderThan = (animal, age) => {
  const foundAnimal = data.species.find((specie) => specie.name === animal);
  return foundAnimal.residents.every((resident) => resident.age >= age);
};

module.exports = getAnimalsOlderThan;
