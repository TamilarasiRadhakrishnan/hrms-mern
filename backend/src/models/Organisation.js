const mongoose = require('mongoose');

const OrgSchema = new mongoose.Schema({
  name: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Organisation', OrgSchema);
EOF

cat > src/models/User.js <<'EOF'
const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  organisation: { type: mongoose.Schema.Types.ObjectId, ref: 'Organisation' },
  name: { type: String },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, default: 'admin' }
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);
EOF

cat > src/models/Employee.js <<'EOF'
const mongoose = require('mongoose');

const EmployeeSchema = new mongoose.Schema({
  organisation: { type: mongoose.Schema.Types.ObjectId, ref: 'Organisation', required: true },
  first_name: String,
  last_name: String,
  email: String,
  phone: String,
  created_at: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Employee', EmployeeSchema);
EOF

cat > src/models/Team.js <<'EOF'
const mongoose = require('mongoose');

const TeamSchema = new mongoose.Schema({
  organisation: { type: mongoose.Schema.Types.ObjectId, ref: 'Organisation', required: true },
  name: { type: String, required: true },
  description: String,
  created_at: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Team', TeamSchema);
EOF

cat > src/models/Log.js <<'EOF'
const mongoose = require('mongoose');

const LogSchema = new mongoose.Schema({
  organisation: { type: mongoose.Schema.Types.ObjectId, ref: 'Organisation' },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  action: { type: String },
  meta: { type: Object },
  timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Log', LogSchema);
EOF
