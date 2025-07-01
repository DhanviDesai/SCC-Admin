import React, { useState } from 'react';
import {
  Grid,
  Card,
  CardContent,
  TextField,
  Button,
  Box,
  Typography,
  CircularProgress,
  Alert,
  useTheme
} from '@mui/material';
import StatCard from '../components/common/StatCard';
// import { callGeminiAPI } from '../api/gemini';
import { Trophy, Swords, Building, Users, Bell, Sparkles } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

// Mock data for the chart
const participationData = [
  { name: 'Football', participants: 4000 },
  { name: 'Basketball', participants: 3000 },
  { name: 'Tennis', participants: 2000 },
  { name: 'Cricket', participants: 5500 },
  { name: 'Hockey', participants: 1500 },
];

const Dashboard = () => {
    const theme = useTheme();
    const [newsContent, setNewsContent] = useState('');
    const [newsTopic, setNewsTopic] = useState('');
    const [isGenerating, setIsGenerating] = useState(false);
    const [isSummarizing, setIsSummarizing] = useState(false);
    const [summary, setSummary] = useState('');

    const handleNotify = () => alert("Notification sent to all users!");
    
    const handleGenerateArticle = async () => {
        if (!newsTopic.trim()) { alert("Please enter a topic for the article."); return; }
        setIsGenerating(true); setNewsContent('');
        const prompt = `Write a short, engaging news article for a sports dashboard about the following topic: "${newsTopic}". Keep it under 200 words.`;
        // const generatedText = await callGeminiAPI(prompt);
        // setNewsContent(generatedText); setIsGenerating(false);
    };

    const handleSummarize = async () => {
        if (!newsContent.trim()) { alert("There is no content to summarize."); return; }
        setIsSummarizing(true); setSummary('');
        const prompt = `Summarize the following text into a single, concise sentence: "${newsContent}"`;
        // const generatedSummary = await callGeminiAPI(prompt);
        // setSummary(generatedSummary); setIsSummarizing(false);
    };

    return (
        <Grid container spacing={3}>
            {/* Stat Cards */}
            <Grid item size={{sm: 6, md: 3, lg: 6}}><StatCard title="Total Sports" value="12" icon={<Trophy />} color={theme.palette.primary.main} /></Grid>
            <Grid item size={{sm: 6, md: 3, lg: 6}}><StatCard title="Active Tournaments" value="8" icon={<Swords />} color="#f57c00" /></Grid>
            <Grid item size={{sm: 6, md: 3, lg: 6}}><StatCard title="Sponsors" value="23" icon={<Building />} color="#388e3c" /></Grid>
            <Grid item size={{sm: 6, md: 3, lg: 6}}><StatCard title="Participants" value="12,500" icon={<Users />} color="#d32f2f" /></Grid>

            {/* Participation Chart */}
            <Grid item size={{xs:12, lg:6}}>
                <Card>
                    <CardContent>
                        <Typography variant="h6" gutterBottom>Participation by Sport</Typography>
                        <Box sx={{ height: 300 }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={participationData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="name" />
                                    <YAxis />
                                    <Tooltip />
                                    <Legend />
                                    <Bar dataKey="participants" fill={theme.palette.primary.main} />
                                </BarChart>
                            </ResponsiveContainer>
                        </Box>
                    </CardContent>
                </Card>
            </Grid>

            {/* Participants by company chart */}
            <Grid item size={{xs:12, lg:6}}>
                <Card>
                    <CardContent>
                        <Typography variant="h6" gutterBottom>Participation by Compnay</Typography>
                        <Box sx={{ height: 300 }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={participationData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="name" />
                                    <YAxis />
                                    <Tooltip />
                                    <Legend />
                                    <Bar dataKey="participants" fill={theme.palette.primary.main} />
                                </BarChart>
                            </ResponsiveContainer>
                        </Box>
                    </CardContent>
                </Card>
            </Grid>

            {/* Participation by city */}
            <Grid item size={{xs:12, lg:6}}>
                <Card>
                    <CardContent>
                        <Typography variant="h6" gutterBottom>Participation by City</Typography>
                        <Box sx={{ height: 300 }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={participationData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="name" />
                                    <YAxis />
                                    <Tooltip />
                                    <Legend />
                                    <Bar dataKey="participants" fill={theme.palette.primary.main} />
                                </BarChart>
                            </ResponsiveContainer>
                        </Box>
                    </CardContent>
                </Card>
            </Grid>

            {/* AI News Assistant */}
            {/* <Grid item xs={12} lg={5}>
                 <Card sx={{ height: '100%' }}>
                    <CardContent sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                        <Typography variant="h6" gutterBottom>AI News Assistant</Typography>
                        <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
                            <TextField size="small" label="Article Topic" fullWidth variant="outlined" value={newsTopic} onChange={(e) => setNewsTopic(e.target.value)} />
                            <Button variant="contained" color="primary" onClick={handleGenerateArticle} disabled={isGenerating}>{isGenerating ? <CircularProgress size={24} color="inherit" /> : <Sparkles size={16} />}</Button>
                        </Box>
                        <TextField
                            label="News Content" multiline rows={4} fullWidth
                            variant="outlined" value={newsContent} onChange={(e) => setNewsContent(e.target.value)}
                            placeholder="Write or generate news..." sx={{ flexGrow: 1 }}
                        />
                        <Box mt={2} display="flex" justifyContent="space-between">
                            <Button variant="outlined" startIcon={isSummarizing ? <CircularProgress size={20} /> : <Sparkles size={16}/>} onClick={handleSummarize} disabled={isSummarizing}>Summarize</Button>
                            <Button variant="outlined" color="secondary" startIcon={<Bell size={16} />} onClick={handleNotify}>Notify</Button>
                        </Box>
                        {summary && <Alert severity="info" sx={{ mt: 2 }}>{summary}</Alert>}
                    </CardContent>
                </Card>
            </Grid> */}
        </Grid>
    );
};

export default Dashboard;
