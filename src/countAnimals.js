const data = require('../data/zoo_data');

const countAnimals = (animal) => {
  if (!animal) {
    return data.species.reduce((acc, { name, residents }) => {
      acc[name] = residents.length;
      return acc;
    }, {});
  }

  const { species: specie, sex: genre } = animal;
  const specieResidents = data.species.find(({ name }) => name === specie).residents;

  if (!genre) {
    return specieResidents.length;
  }

  return specieResidents.filter(({ sex }) => sex === genre).length;
};

module.exports = countAnimals;
