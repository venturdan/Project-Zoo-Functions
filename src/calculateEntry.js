const data = require('../data/zoo_data');

const countEntrants = (entrants) => {
  if (!entrants || !entrants.length) {
    return { child: 0, adult: 0, senior: 0 };
  }

  const children = entrants.filter((entrant) => entrant.age < 18).length;
  const adults = entrants.filter((entrant) => entrant.age >= 18 && entrant.age < 50).length;
  const seniors = entrants.filter((entrant) => entrant.age >= 50).length;
  return { child: children, adult: adults, senior: seniors };
};

const calculateEntry = (entrants) => {
  if (!entrants || !entrants.length) {
    return 0;
  }

  const count = countEntrants(entrants);
  return count.child * data.prices.child
  + count.adult * data.prices.adult
  + count.senior * data.prices.senior;
};

module.exports = { calculateEntry, countEntrants };
