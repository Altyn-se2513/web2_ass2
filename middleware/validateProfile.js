const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateProfile(req, res, next) {
  const { name, email, title, bio } = req.body ?? {};

  if (typeof name !== 'string' || !name.trim()) {
    return res.status(400).json({ error: 'name is required' });
  }
  if (typeof email !== 'string' || !EMAIL_REGEX.test(email.trim())) {
    return res.status(400).json({ error: 'email format is invalid' });
  }
  if (typeof title !== 'string' || !title.trim()) {
    return res.status(400).json({ error: 'title is required' });
  }
  if (typeof bio !== 'string' || !bio.trim()) {
    return res.status(400).json({ error: 'bio is required' });
  }

  req.body = {
    name: name.trim(),
    email: email.trim(),
    title: title.trim(),
    bio: bio.trim(),
  };

  next();
}

module.exports = validateProfile;