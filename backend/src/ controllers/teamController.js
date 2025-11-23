const Team = require('../models/Team');
const Employee = require('../models/Employee');
const Log = require('../models/Log');

exports.listTeams = async (req, res) => {
  const orgId = req.user.orgId;
  const teams = await Team.find({ organisation: orgId });
  res.json(teams);
};

exports.createTeam = async (req, res) => {
  const orgId = req.user.orgId;
  const { name, description } = req.body;
  const team = new Team({ organisation: orgId, name, description });
  await team.save();
  await Log.create({ organisation: orgId, user: req.user.id, action: 'team_created', meta: { teamId: team._id }});
  res.status(201).json(team);
};

exports.updateTeam = async (req, res) => {
  const { id } = req.params;
  const team = await Team.findById(id);
  if (!team) return res.status(404).json({ message: 'Not found' });
  Object.assign(team, req.body);
  await team.save();
  await Log.create({ organisation: team.organisation, user: req.user.id, action: 'team_updated', meta: { teamId: team._id }});
  res.json(team);
};

exports.deleteTeam = async (req, res) => {
  const { id } = req.params;
  const team = await Team.findById(id);
  if (!team) return res.status(404).json({ message: 'Not found' });
  await team.remove();
  await Log.create({ organisation: team.organisation, user: req.user.id, action: 'team_deleted', meta: { teamId: id }});
  res.json({ message: 'deleted' });
};
EOF

cat > src/routes/teams.js <<'EOF'
const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const tc = require('../controllers/teamController');
const Employee = require('../models/Employee');
const Team = require('../models/Team');
const Log = require('../models/Log');

router.use(auth);
router.get('/', tc.listTeams);
router.post('/', tc.createTeam);
router.put('/:id', tc.updateTeam);
router.delete('/:id', tc.deleteTeam);

// assign/unassign endpoints
router.post('/:teamId/assign', async (req, res) => {
  const { teamId } = req.params;
  const { employeeId } = req.body;
  const team = await Team.findOne({ _id: teamId, organisation: req.user.orgId });
  const emp = await Employee.findOne({ _id: employeeId, organisation: req.user.orgId });
  if (!team || !emp) return res.status(404).json({ message: 'Team or employee not found' });

  // We will store membership on Employee (array)
  emp.teams = emp.teams || [];
  if (!emp.teams.find(t => t.toString() === teamId)) emp.teams.push(teamId);
  await emp.save();

  await Log.create({ organisation: req.user.orgId, user: req.user.id, action: 'employee_assigned_to_team', meta: { employeeId, teamId }});
  res.json({ assigned: true });
});

router.post('/:teamId/unassign', async (req, res) => {
  const { teamId } = req.params;
  const { employeeId } = req.body;
  const emp = await Employee.findOne({ _id: employeeId, organisation: req.user.orgId });
  if (!emp) return res.status(404).json({ message: 'Employee not found' });
  emp.teams = (emp.teams || []).filter(t => t.toString() !== teamId);
  await emp.save();
  await Log.create({ organisation: req.user.orgId, user: req.user.id, action: 'employee_unassigned_from_team', meta: { employeeId, teamId }});
  res.json({ unassigned: true });
});

module.exports = router;
EOF
