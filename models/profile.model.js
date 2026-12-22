let profiles = [
  {
    id: 1,
    name: 'Altyn Abdinurova',
    email: 'altyn@astanait.edu.kz',
    title: 'Software Engineering Student',
    bio: 'Second-year student at Astana IT University.'
  }
];
let nextId = 2;

function findAll() {
  return profiles;
}

function findById(id) {
  return profiles.find((p) => p.id === id) || null;
}

function create(data) {
  const newProfile = { id: nextId++, ...data };
  profiles.push(newProfile);
  return newProfile;
}

function update(id, data) {
  const index = profiles.findIndex((p) => p.id === id);
  if (index === -1) return null;
  profiles[index] = { id, ...data };
  return profiles[index];
}

function remove(id) {
  const index = profiles.findIndex((p) => p.id === id);
  if (index === -1) return false;
  profiles.splice(index, 1);
  return true;
}

module.exports = { findAll, findById, create, update, remove };