const Profile = require('../models/profile.model');

function list(req, res) {
  res.json(Profile.findAll());
}

function getOne(req, res) {
  const profile = Profile.findById(Number(req.params.id));
  if (!profile) {
    return res.status(404).json({ error: 'Profile not found' });
  }
  res.json(profile);
}

function create(req, res) {
  const created = Profile.create(req.body);
  res.status(201).json(created);
}

function replace(req, res) {
  const updated = Profile.update(Number(req.params.id), req.body);
  if (!updated) {
    return res.status(404).json({ error: 'Profile not found' });
  }
  res.json(updated);
}

function remove(req, res) {
  const deleted = Profile.remove(Number(req.params.id));
  if (!deleted) {
    return res.status(404).json({ error: 'Profile not found' });
  }
  res.status(204).send();
}

module.exports = { list, getOne, create, replace, remove };