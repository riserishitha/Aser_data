import { useState } from 'react';
import { 
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer 
} from 'recharts';
import { RefreshCcw, AlertCircle, Users } from 'lucide-react';
import './App.css';
import dashboardDataRaw from './data/dashboard_data.json';

function App() {
  const { states_list, state_data, top_states } = dashboardDataRaw;
  const [selectedState, setSelectedState] = useState('All India');
  
  // Dynamic metrics
  const activeData = state_data[selectedState];
  const { overview_data, growth_data, efficiency_data, reliability_data } = activeData;

  const handleStateChange = (e) => {
    setSelectedState(e.target.value);
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1>Good morning, ASER Educational Insights</h1>
          <p>Here's what happened with Tuition Trends in 2018-2023</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <label style={{ color: '#555', fontWeight: '500' }}>Filter by State Region:</label>
          <select 
            value={selectedState} 
            onChange={handleStateChange}
            style={{ padding: '8px 12px', border: '1px solid #ccc', borderRadius: '4px', background: '#fff', fontSize: '14px', minWidth: '150px' }}
          >
            {states_list.map(state => (
              <option key={state} value={state}>{state}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="top-row">
        {/* Overview Widget */}
        <div className="card-widget">
          <h2 className="card-title">Tuition Enrollment Overview ({selectedState})</h2>
          <p className="card-subtitle">Percentage of students paying for tuition by Grade</p>
          <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
              <BarChart data={overview_data} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E0E0E0" />
                <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{fill: '#888', fontSize: 13}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#888', fontSize: 13}} />
                <Tooltip cursor={{fill: 'transparent'}} />
                <Legend iconType="circle" verticalAlign="bottom" wrapperStyle={{paddingTop: 20}} />
                <Bar dataKey="Std I-II" fill="#df3b2c" barSize={8} radius={[4, 4, 0, 0]} />
                <Bar dataKey="Std III-V" fill="#00b0ba" barSize={8} radius={[4, 4, 0, 0]} />
                <Bar dataKey="Std VI-VIII" fill="#0f4c81" barSize={8} radius={[4, 4, 0, 0]} />
                <Bar dataKey="Std IX+" fill="#4bc0c0" barSize={8} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Quick Insights Widget */}
        <div className="card-widget">
          <h2 className="card-title" style={{marginBottom: '20px'}}>Quick Insights</h2>
          
          <div className="insight-item">
            <div className="insight-icon icon-blue"><RefreshCcw size={20} /></div>
            <div className="insight-text">Most improved grade levels (2018-2021)</div>
            <div className="insight-value">Std I-II (+12.8%)<br/>Std III-V (+11.7%)</div>
          </div>

          <div className="insight-item">
            <div className="insight-icon icon-dark"><AlertCircle size={20} /></div>
            <div className="insight-text">Highest tuition dependency year</div>
            <div className="insight-value">2021</div>
          </div>

          <div className="insight-item">
            <div className="insight-icon icon-red"><Users size={20} /></div>
            <div className="insight-text">Lower participation users (2018)</div>
            <div className="insight-value">Girls (27.2%)</div>
          </div>
        </div>
      </div>

      <div className="bottom-row">
        {/* Growth Widget */}
        <div>
          <div className="bottom-col-title">Is tuition dependency growing?</div>
          <div className="card-widget" style={{height: '420px', display: 'flex', flexDirection: 'column'}}>
            <div className="widget-description">
              Your overall tuition dependency had a <span className="green-text">10% increase</span> over 3 years. The higher grades had a <span className="red-text">5.6% increase</span>.
            </div>
            <div style={{ flexGrow: 1, minHeight: 0 }}>
              <ResponsiveContainer>
                <LineChart data={growth_data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={true} horizontal={true} stroke="#f0f0f0" />
                  <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{fill: '#888', fontSize: 12}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#888', fontSize: 12}} />
                  <Tooltip />
                  <Legend iconType="circle" verticalAlign="bottom" wrapperStyle={{paddingTop: 10, fontSize: 11}} />
                  <Line type="linear" dataKey="Std I-II" stroke="#0f4c81" strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
                  <Line type="linear" dataKey="Std III-V" stroke="#00b0ba" strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
                  <Line type="linear" dataKey="Std VI-VIII" stroke="#4bc0c0" strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
                  <Line type="linear" dataKey="Std IX+" stroke="#df3b2c" strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Efficiency Widget */}
        <div>
          <div className="bottom-col-title">Are there discrepancies in school types?</div>
          <div className="card-widget" style={{height: '420px'}}>
            <div className="widget-description">
              Government schools saw an increase of 9.9%. Private schools saw an increase of 11.5%, and the overall average increased by 10.7%.
            </div>
            <table className="metrics-table">
              <thead>
                <tr>
                  <th></th>
                  <th className="align-right">2018</th>
                  <th className="align-right">2021</th>
                </tr>
              </thead>
              <tbody>
                {efficiency_data.map((row, idx) => (
                  <tr key={idx}>
                    <td>{row.metric}</td>
                    <td className="align-right bold">{row.previous}</td>
                    <td className="align-right bold green-text">{row.current}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Reliability Widget */}
        <div>
          <div className="bottom-col-title">How do boys vs girls compare?</div>
          <div className="card-widget" style={{height: '420px', position: 'relative', display: 'flex', flexDirection: 'column'}}>
            <div style={{position:'absolute', right: '20px', top: '20px', color: '#df3b2c', fontWeight: 'bold', fontSize: '13px'}}>Total Base: {selectedState}</div>
            <div className="card-title" style={{textAlign: 'center', fontSize: '12px', marginTop: '30px', marginBottom: '10px'}}>Gender Over Time</div>
            <div style={{ flexGrow: 1, minHeight: 0 }}>
              <ResponsiveContainer>
                <BarChart data={reliability_data} margin={{ top: 20, right: 0, left: -20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E0E0E0" />
                  <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{fill: '#888', fontSize: 12}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#888', fontSize: 12}} />
                  <Tooltip cursor={{fill: 'transparent'}} />
                  <Legend iconType="square" align="right" verticalAlign="middle" layout="vertical" wrapperStyle={{right: 0, fontSize: 10}} />
                  <Bar dataKey="Boys" fill="#00b0ba" barSize={35} />
                  <Bar dataKey="Girls" fill="#0f4c81" barSize={35} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      <div style={{ marginTop: '30px' }}>
        <div className="bottom-col-title">State-Based Visualization (2021)</div>
        <div className="card-widget" style={{position: 'relative'}}>
          <div className="card-title">Top 5 States by General Tuition Dependency</div>
          <div className="widget-description">
            Looking beyond specific classes to understand broader state geographical dependencies for general private tuitions.
          </div>
          <div style={{ width: '100%', height: 350, marginTop: '20px' }}>
            <ResponsiveContainer>
              <BarChart layout="vertical" data={top_states} margin={{ top: 10, right: 30, left: 20, bottom: 10 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#E0E0E0" />
                <XAxis type="number" axisLine={false} tickLine={false} tick={{fill: '#888', fontSize: 12}} />
                <YAxis dataKey="State" type="category" axisLine={false} tickLine={false} tick={{fill: '#666', fontSize: 13, fontWeight: '500'}} width={150} />
                <Tooltip cursor={{fill: 'transparent', opacity: 0.1}} />
                <Bar dataKey="Dependency" fill="#4bc0c0" barSize={20} radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

    </div>
  );
}

export default App;
