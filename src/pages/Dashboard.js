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
    useTheme,
    Checkbox,
    FormControlLabel,
    IconButton,
} from '@mui/material';
import ReactMarkdown from 'react-markdown';
import StatCard from '../components/common/StatCard';
// import { callGeminiAPI } from '../api/gemini';
import * as LucideIcons from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

// Mock data for the chart
const participationData = [
    { name: 'Football', participants: 4000 },
    { name: 'Basketball', participants: 3000 },
    { name: 'Tennis', participants: 2000 },
    { name: 'Cricket', participants: 5500 },
    { name: 'Hockey', participants: 1500 },
];

const mockIcons = ['Trophy', 'Swords', 'Building', 'Users', 'Newspaper', 'Calendar', 'Flag', 'Star'];


const Dashboard = () => {
    const theme = useTheme();
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [image, setImage] = useState(null);
    const [showAsCarousel, setShowAsCarousel] = useState(false);
    const [selectedIcon, setSelectedIcon] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(null);


    const handleImageChange = (e) => {
        if (e.target.files[0]) {
            setImage(e.target.files[0]);
        }
    };

    const handleSubmit = async () => {
        if (!title.trim() || !description.trim() || !selectedIcon) {
            setError("Title, description, and an icon are required.");
            return;
        }
        setIsSubmitting(true);
        setError(null);
        setSuccess(null);
        // Mock API call
        try {
            await new Promise(resolve => setTimeout(resolve, 1500));
            console.log({ title, description, image, showAsCarousel, selectedIcon });
            setSuccess("News added successfully!");
            // Reset form
            setTitle('');
            setDescription('');
            setImage(null);
            setShowAsCarousel(false);
            setSelectedIcon('');
        } catch (err) {
            setError("Failed to add news. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Grid container spacing={3}>
            {/* Stat Cards */}
            <Grid item size={{sm: 6, md: 3, lg: 6}}><StatCard title="Total Sports" value="12" icon={<LucideIcons.Trophy />} color={theme.palette.primary.main} /></Grid>
            <Grid item size={{sm: 6, md: 3, lg: 6}}><StatCard title="Active Tournaments" value="8" icon={<LucideIcons.Swords />} color="#f57c00" /></Grid>
            <Grid item size={{sm: 6, md: 3, lg: 6}}><StatCard title="Sponsors" value="23" icon={<LucideIcons.Building />} color="#388e3c" /></Grid>
            <Grid item size={{sm: 6, md: 3, lg: 6}}><StatCard title="Participants" value="12,500" icon={<LucideIcons.Users />} color="#d32f2f" /></Grid>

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

            {/* Add News Card */}
            <Grid item xs={12} lg={6}>
                <Card>
                    <CardContent>
                        <Typography variant="h6" gutterBottom>Add News</Typography>
                        <Grid container spacing={2}>
                            <Grid item xs={12}>
                                <TextField
                                    label="Title"
                                    fullWidth
                                    variant="outlined"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                />
                            </Grid>
                            <Grid item xs={12}>
                                <TextField
                                    label="Description (Markdown Supported)"
                                    multiline
                                    rows={4}
                                    fullWidth
                                    variant="outlined"
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                />
                            </Grid>
                            <Grid item xs={12}>
                                <Typography variant="subtitle2" gutterBottom>Preview</Typography>
                                <Box sx={{ p: 2, border: '1px solid #ccc', borderRadius: '4px', minHeight: 120, background: '#f9f9f9' }}>
                                    <ReactMarkdown>{description}</ReactMarkdown>
                                </Box>
                            </Grid>
                            <Grid item xs={12}>
                                <Typography variant="subtitle2" gutterBottom>Select Icon</Typography>
                                <Box sx={{ display: 'flex', overflowX: 'auto', p: 1, border: '1px solid #ccc', borderRadius: '4px' }}>
                                    {mockIcons.map(iconName => {
                                        const IconComponent = LucideIcons[iconName];
                                        return (
                                            <IconButton
                                                key={iconName}
                                                onClick={() => setSelectedIcon(iconName)}
                                                color={selectedIcon === iconName ? 'primary' : 'default'}
                                                sx={{ border: selectedIcon === iconName ? `2px solid ${theme.palette.primary.main}`: '2px solid transparent', m: 0.5 }}
                                            >
                                                <IconComponent />
                                            </IconButton>
                                        );
                                    })}
                                </Box>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <Button
                                    variant="outlined"
                                    component="label"
                                    startIcon={<LucideIcons.Upload />}
                                    fullWidth
                                >
                                    Upload Image
                                    <input
                                        type="file"
                                        hidden
                                        onChange={handleImageChange}
                                        accept="image/*"
                                    />
                                </Button>
                                {image && <Typography variant="body2" sx={{ mt: 1 }}>{image.name}</Typography>}
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <FormControlLabel
                                    control={<Checkbox checked={showAsCarousel} onChange={(e) => setShowAsCarousel(e.target.checked)} />}
                                    label="Show as Carousel"
                                 />
                            </Grid>
                            <Grid item xs={12}>
                                <Button
                                    variant="contained"
                                    color="primary"
                                    onClick={handleSubmit}
                                    disabled={isSubmitting}
                                    fullWidth
                                >
                                    {isSubmitting ? <CircularProgress size={24} color="inherit" /> : "Add News"}
                                </Button>
                            </Grid>
                            <Grid item xs={12}>
                                {error && <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>}
                                {success && <Alert severity="success" sx={{ mt: 2 }}>{success}</Alert>}
                            </Grid>
                        </Grid>
                    </CardContent>
                </Card>
            </Grid>
        </Grid>
    );
};

export default Dashboard;
