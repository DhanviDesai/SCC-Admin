import React, { useEffect, useState } from 'react';
import { CircularProgress, ThemeProvider } from '@mui/material';
import { theme } from './theme/theme';
import Layout from './components/layout/Layout';
import Dashboard from './pages/Dashboard';
import Sports from './pages/Sports';
import Login from './pages/Login';
import Tournaments from './pages/Tournaments';
import Companies from './pages/Companies';
// import Results from './pages/Results';
import Settings from './pages/Settings';
import Home from './pages/Home'
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
  } from 'recharts';
import { onAuthStateChanged } from 'firebase/auth';
import { auth, setUser } from './firebase';
import { useGetSeasons } from './hook/useTournaments';

// Main App component to handle routing and layout
function App() {
  const [activeTab, setActiveTab] = useState('Sports');

  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const { data:seasons, isLoading, isError, error } = useGetSeasons();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if(user) {
        setCurrentUser(user);
        setUser(user);
        console.log(await user.getIdToken())
      } else {
        setCurrentUser(null);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if(loading || isLoading || !seasons) {
    return <CircularProgress sx={{ color: theme.palette.primary.main, width: '100%', height: '100%', position: 'absolute', top: '50%', left: '50%' }} />;
  }

  const renderContent = () => {
    switch (activeTab) {
      // case 'Dashboard': return <Dashboard />;
      case 'Home': return <Home />;
      case 'Sports': return <Sports />;
      case 'Tournaments': return <Tournaments season={seasons.data[0]} />;
      case 'Companies': return <Companies />;
      // case 'Results': return <Results />;
      // case 'Settings': return <Settings />;
      default: return <Dashboard />;
    }
  };

  const renderMain = () => (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      {renderContent()}
    </Layout>
  )

  return (
    <ThemeProvider theme={theme}>
      {currentUser && renderMain()}
      {!currentUser && <Login />}
    </ThemeProvider>
  )
}

// NOTE: In a real create-react-app project, you would import recharts.
// For this environment, we are assuming it's loaded globally via a script tag in index.html, e.g.:
// <script src="https://unpkg.com/recharts/umd/Recharts.min.js"></script>

export default App;
