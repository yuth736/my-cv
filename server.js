const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));

// Add new template names here (each needs a CSS file in public/templates)
const templates = ['classic', 'modern', 'minimal'];

function parseLines(text, keys) {
  return (text || '')
    .split('\n')
    .map(line => line.trim())
    .filter(Boolean)
    .map(line => {
      const parts = line.split('|').map(p => p.trim());
      const obj = {};
      keys.forEach((k, i) => (obj[k] = parts[i] || ''));
      return obj;
    });
}

app.get('/', (req, res) => {
  res.render('index', { templates });
});

app.post('/preview', (req, res) => {
  const b = req.body;
  const template = templates.includes(b.template) ? b.template : 'classic';
  const cv = {
    name: b.name,
    title: b.title,
    email: b.email,
    phone: b.phone,
    location: b.location,
    about: b.about,
    skills: (b.skills || '').split(',').map(s => s.trim()).filter(Boolean),
    experience: parseLines(b.experience, ['role', 'company', 'years', 'details']),
    education: parseLines(b.education, ['degree', 'school', 'years']),
  };
  res.render('cv', { cv, template });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});