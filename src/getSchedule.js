const { species, hours } = require('../data/zoo_data');

const days = Object.keys(hours);

const getInfoAnimalsAvailable = (day) =>
  species.filter((animal) => animal.availability.includes(day));

const getNames = (array) => array.map(({ name }) => name);

const closedDay = {
  officeHour: 'CLOSED',
  exhibition: 'The zoo will be closed!',
};

const getObjectWithAllSchedules = () => {
  const objectWithAllSchedules = days.reduce((acc, day) => {
    acc[day] = {
      officeHour: `Open from ${hours[day].open}am until ${hours[day].close}pm`,
      exhibition: getNames(getInfoAnimalsAvailable(day)),
    };
    return acc;
  }, {});
  objectWithAllSchedules.Monday = closedDay;
  return objectWithAllSchedules;
};

const getInfosDay = (target) => ({
  [target]: getObjectWithAllSchedules()[target],
});

const getAvaliableDays = (target) =>
  species.find((animal) => animal.name === target).availability;

const getSchedule = (target) => {
  if (target === undefined) {
    return getObjectWithAllSchedules();
  }
  const targetSpecie = species.find((specie) => specie.name === target);
  if (!targetSpecie && !days.includes(target)) {
    return getObjectWithAllSchedules();
  }
  if (days.includes(target)) {
    return getInfosDay(target);
  }
  return getAvaliableDays(target);
};

module.exports = getSchedule;
