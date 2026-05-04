var express = require('express');
var router  = express.Router();

let Metas = [
  { id_: 1, name: 'Meta 1', description: 'Description for Meta 1', duedate: '2024-07-01' },
  { id_: 2, name: 'Meta 2', description: 'Description for Meta 2', duedate: '2024-07-02' },
  { id_: 3, name: 'Meta 3', description: 'Description for Meta 3', duedate: '2024-07-03' }
];

router.get('/getMetas', (req, res) => {
  res.json(Metas);
});

router.post('/addMeta', (req, res) => {
  const { name, description, duedate } = req.body;
  const newMeta = {
    id_: Math.floor(Math.random() * 1000) + 1,
    name,
    description,
    duedate
  };
  Metas.push(newMeta);
  res.json(newMeta);
});
router.delete('/removeGoal/:id', (req, res) => {
  const goalId = parseInt(req.params.id);
  goals = goals.filter(goal => goal.id_ !== goalId);
  res.json({ message: `Goal with id ${goalId} deleted` });
});

module.exports = router;