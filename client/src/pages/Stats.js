import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { UidContext } from '../components/AppContext';
import { 
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer, 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, 
  BarChart, Bar, Legend 
} from 'recharts';

const Stats = () => {
  const [contacts, setContacts] = useState([]);
  const uid = useContext(UidContext);

  useEffect(() => {
    axios({
      method: "get",
      url: `${process.env.REACT_APP_API_URL}api/contact`,
      withCredentials: true
    })
    .then((res) => setContacts(res.data))
    .catch((err) => console.log(err));
  }, []);

  // -- 1. Data Processing: Category --
  const categoryCount = contacts.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + 1;
    return acc;
  }, {});

  const categoryData = Object.keys(categoryCount).map(key => ({
    name: key,
    value: categoryCount[key]
  }));

  const COLORS = ['#3fad5d', '#55efc4', '#00b894', '#81ecec'];

  // -- 2. Data Processing: Monthly --
  const monthlyCount = contacts.reduce((acc, curr) => {
    const date = new Date(curr.createdAt);
    const month = date.toLocaleString('default', { month: 'short' });
    acc[month] = (acc[month] || 0) + 1;
    return acc;
  }, {});

  const monthlyData = Object.keys(monthlyCount).map(key => ({
    month: key,
    contacts: monthlyCount[key]
  }));

  // -- 3. Data Processing: Location --
  const locationCount = contacts.reduce((acc, curr) => {
    if (curr.meetLocation) {
        acc[curr.meetLocation] = (acc[curr.meetLocation] || 0) + 1;
    }
    return acc;
  }, {});

  const locationData = Object.keys(locationCount)
    .sort((a, b) => locationCount[b] - locationCount[a])
    .slice(0, 5)
    .map(key => ({
        name: key,
        value: locationCount[key]
    }));

  // -- 4. Specific Count --
  const recontacterCount = contacts.filter(c => c.status === 'à recontacter').length;

  return (
    <div className="stats-page">
      <div className="stats-container">
        <h1>Analyse de votre réseau</h1>
        <p className="subtitle">Voici un aperçu global de vos relations et de l'évolution de votre CRM.</p>

        <div className="stats-grid">
          
          {/* Highlight Card */}
          <div className="stat-card highlight">
            <div className="card-inner">
                <i className="fas fa-clock"></i>
                <div className="number">{recontacterCount}</div>
                <div className="label">Contacts à recontacter</div>
            </div>
          </div>

          <div className="stat-card">
            <h3>Répartition par Catégorie</h3>
            <div className="chart-wrapper">
                <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                    <Pie
                    data={categoryData}
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                    >
                    {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                </PieChart>
                </ResponsiveContainer>
            </div>
          </div>

          <div className="stat-card full-width">
            <h3>Croissance du réseau (par mois)</h3>
            <div className="chart-wrapper">
                <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={monthlyData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                    <defs>
                    <linearGradient id="colorContacts" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3fad5d" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#3fad5d" stopOpacity={0}/>
                    </linearGradient>
                    </defs>
                    <XAxis dataKey="month" stroke="#b2bec3" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#b2bec3" fontSize={12} tickLine={false} axisLine={false} />
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f2f5" />
                    <Tooltip />
                    <Area type="monotone" dataKey="contacts" stroke="#3fad5d" fillOpacity={1} fill="url(#colorContacts)" strokeWidth={3} />
                </AreaChart>
                </ResponsiveContainer>
            </div>
          </div>

          <div className="stat-card">
            <h3>Top 5 des Lieux de rencontre</h3>
            <div className="chart-wrapper">
                <ResponsiveContainer width="100%" height={250}>
                <BarChart data={locationData} layout="vertical">
                    <XAxis type="number" hide />
                    <YAxis dataKey="name" type="category" stroke="#636e72" fontSize={11} width={100} tickLine={false} axisLine={false} />
                    <Tooltip cursor={{fill: 'transparent'}} />
                    <Bar dataKey="value" fill="#3fad5d" radius={[0, 10, 10, 0]} barSize={20} />
                </BarChart>
                </ResponsiveContainer>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Stats;
