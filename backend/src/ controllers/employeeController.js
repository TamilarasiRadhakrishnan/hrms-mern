const Employee = require('../models/Employee');
const Team = require('../models/Team');
const Log = require('../models/Log');

exports.listEmployees = async (req, res) => {
  const orgId = req.user.orgId;
  const employees = await Employee.find({ organisation: orgId });
  res.json(employees);
};

exports.getEmployee = async (req, res) => {
  const { id } = req.params;
  const emp = await Employee.findById(id);
  if (!emp) return res.status(404).json({ message: 'Not found' });
  res.json(emp);
};

exports.createEmployee = async (req, res) => {
  const orgId = req.user.orgId;
  const { first_name, last_name, email, phone } = req.body;
  const emp = new Employee({ organisation: orgId, first_name, last_name, email, phone });
  await emp.save();
  await Log.create({ organisation: orgId, user: req.user.id, action: 'employee_created', meta: { employeeId: emp._id }});
  res.status(201).json(emp);
};

exports.updateEmployee = async (req, res) => {
  const { id } = req.params;
  const emp = await Employee.findById(id);
  if (!emp) return res.status(404).json({ message: 'Not found' });
  Object.assign(emp, req.body);
  await emp.save();
  await Log.create({ organisation: emp.organisation, user: req.user.id, action: 'employee_updated', meta: { employeeId: emp._id }});
  res.json(emp);
};

exports.deleteEmployee = async (req, res) => {
  const { id } = req.params;
  const emp = await Employee.findById(id);
  if (!emp) return res.status(404).json({ message: 'Not found' });
  await emp.remove();
  await Log.create({ organisation: emp.organisation, user: req.user.id, action: 'employee_deleted', meta: { employeeId: id }});
  res.json({ message: 'deleted' });
};
EOF

cat > src/routes/employees.js <<'EOF'
const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const ec = require('../controllers/employeeController');

router.use(auth);
router.get('/', ec.listEmployees);
router.get('/:id', ec.getEmployee);
router.post('/', ec.createEmployee);
router.put('/:id', ec.updateEmployee);
router.delete('/:id', ec.deleteEmployee);

module.exports = router;
EOF