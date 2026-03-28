const express = require('express');
const Person = require('../models/Person');

const router = express.Router();

function mapValidationErrors(error) {
  if (!error || !error.errors) {
    return [];
  }

  return Object.values(error.errors).map((item) => item.message);
}

function normalizePersonInput(body) {
  return {
    name: body.name ? body.name.trim() : '',
    age: body.age,
    gender: body.gender || '',
    mobileNumber: body.mobileNumber ? body.mobileNumber.trim() : ''
  };
}

router.get('/', async (req, res) => {
  try {
    const persons = await Person.find().sort({ createdAt: -1 });
    res.render('persons/list', { persons });
  } catch (error) {
    res.status(500).render('partials/error', {
      title: 'Server Error',
      message: 'Could not retrieve people from the database.'
    });
  }
});

router.get('/new', (req, res) => {
  res.render('persons/new', {
    person: { name: '', age: '', gender: '', mobileNumber: '' },
    errors: []
  });
});

router.post('/', async (req, res) => {
  const personData = normalizePersonInput(req.body);

  try {
    await Person.create(personData);
    res.redirect('/person');
  } catch (error) {
    res.status(400).render('persons/new', {
      person: personData,
      errors: mapValidationErrors(error)
    });
  }
});

router.get('/:id/edit', async (req, res) => {
  try {
    const person = await Person.findById(req.params.id);

    if (!person) {
      return res.status(404).render('partials/error', {
        title: 'Person Not Found',
        message: 'No person record was found for this ID.'
      });
    }

    res.render('persons/edit', { person, errors: [] });
  } catch (error) {
    res.status(400).render('partials/error', {
      title: 'Invalid Request',
      message: 'The provided ID is invalid.'
    });
  }
});

router.put('/:id', async (req, res) => {
  const personData = normalizePersonInput(req.body);

  try {
    const person = await Person.findByIdAndUpdate(req.params.id, personData, {
      new: true,
      runValidators: true
    });

    if (!person) {
      return res.status(404).render('partials/error', {
        title: 'Person Not Found',
        message: 'No person record was found for this ID.'
      });
    }

    res.redirect('/person');
  } catch (error) {
    res.status(400).render('persons/edit', {
      person: { _id: req.params.id, ...personData },
      errors: mapValidationErrors(error)
    });
  }
});

router.get('/:id/delete', async (req, res) => {
  try {
    const person = await Person.findById(req.params.id);

    if (!person) {
      return res.status(404).render('partials/error', {
        title: 'Person Not Found',
        message: 'No person record was found for this ID.'
      });
    }

    res.render('persons/delete', { person });
  } catch (error) {
    res.status(400).render('partials/error', {
      title: 'Invalid Request',
      message: 'The provided ID is invalid.'
    });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    await Person.findByIdAndDelete(req.params.id);
    res.redirect('/person');
  } catch (error) {
    res.status(400).render('partials/error', {
      title: 'Invalid Request',
      message: 'The provided ID is invalid.'
    });
  }
});

module.exports = router;
