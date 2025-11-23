import React, { useEffect, useState } from 'react';
import api from '../services/api';
import EmployeeForm from '../components/EmployeeForm';

export default function Employees(){
  const [employees, setEmployees] = useState([]);
  const [teams, setTeams] = useState([]);
  const [editing, setEditing] = useState(null);

  async function load(){
    const [eRes, tRes] = await Promise.all([api.get('/employees'), api.get('/teams')]);
    setEmployees(eRes.data);
    setTeams(tRes.data);
  }

  useEffect(()=>{ load(); }, []);

  async function del(id){
    if (!confirm('Delete?')) return;
    await api.delete(`/employees/${id}`);
    load();
  }

  async function assign(empId, teamId){
    await api.post(`/teams/${teamId}/assign`, { employeeId: empId });
    load();
  }

  async function unassign(empId, teamId){
    await api.post(`/teams/${teamId}/unassign`, { employeeId: empId });
    load();
  }

  return (
    <div className="grid grid-cols-2 gap-6">
      <div>
        <h2 className="text-lg mb-2">Employees</h2>
        <EmployeeForm editing={editing} onSaved={()=>{ setEditing(null); load(); }} />
        <ul className="mt-4">
          {employees.map(emp=>(
            <li key={emp._id} className="bg-white p-3 rounded shadow mb-2">
              <div className="flex justify-between">
                <div>
                  <div className="font-semibold">{emp.first_name} {emp.last_name}</div>
                  <div className="text-sm text-gray-600">{emp.email}</div>
                </div>
                <div>
                  <button className="mr-2" onClick={()=>setEditing(emp)}>Edit</button>
                  <button onClick={()=>del(emp._id)}>Delete</button>
                </div>
              </div>
              <div className="mt-2">
                {teams.map(team=>{
                  const member = (emp.teams||[]).some(t=>t === team._id);
                  return (
                    <label key={team._id} className="mr-3">
                      <input type="checkbox" checked={member} onChange={()=>member?unassign(emp._id,team._id):assign(emp._id,team._id)} /> {team.name}
                    </label>
                  );
                })}
              </div>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h2 className="text-lg mb-2">Teams</h2>
        <div className="bg-white p-4 rounded shadow">
          <ul>
            {teams.map(t=>(
              <li key={t._id} className="p-2 border-b">{t.name} ({t._id})</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
EOF
