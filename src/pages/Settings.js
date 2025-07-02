import React, { useState } from 'react';
import {
  Grid,
  Card,
  CardHeader,
  CardContent,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem
} from '@mui/material';
import { PlusCircle } from 'lucide-react';
import FormDialog from '../components/common/FormDialog';

// Mock Data
const initialSeasons = [ { id: 1, name: '2024-2025' }, { id: 2, name: '2025 Summer' }, { id: 3, name: '2026' }];
const initialTournamentTypes = [ { id: 1, name: 'League' }, { id: 2, name: 'Knockout' }, { id: 3, name: 'Round Robin' }];

const Settings = () => {
    const [seasons, setSeasons] = useState(initialSeasons);
    const [tournamentTypes, setTournamentTypes] = useState(initialTournamentTypes);

    const [isSeasonModalOpen, setIsSeasonModalOpen] = useState(false);
    const [newSeasonName, setNewSeasonName] = useState('');
    
    const [isTypeModalOpen, setIsTypeModalOpen] = useState(false);
    const [newTypeName, setNewTypeName] = useState('');

    const [copyState, setCopyState] = useState({ source: '', target: '', startDate: '', endDate: '', regDate: '' });

    const handleAddSeason = (e) => {
        e.preventDefault();
        if (newSeasonName.trim() === '') return;
        setSeasons([...seasons, { id: seasons.length + 1, name: newSeasonName }]);
        setNewSeasonName(''); setIsSeasonModalOpen(false);
    };

    const handleAddType = (e) => {
        e.preventDefault();
        if (newTypeName.trim() === '') return;
        setTournamentTypes([...tournamentTypes, { id: tournamentTypes.length + 1, name: newTypeName }]);
        setNewTypeName(''); setIsTypeModalOpen(false);
    };
    
    const handleCopyChange = (e) => {
        setCopyState({...copyState, [e.target.name]: e.target.value});
    };

    const handleCopySubmit = (e) => {
        e.preventDefault();
        if (Object.values(copyState).some(v => v === '')) {
            alert("Please fill all fields to copy tournaments.");
            return;
        }
        alert(`Copying tournaments from ${copyState.source} to ${copyState.target}...`);
        // In a real app, this would trigger a backend process.
        console.log("Copying with settings:", copyState);
    };

    return (
        <>
            <Grid container spacing={3}>
                <Grid item size={{sm: 6, md: 3, lg: 9}}>
                    <Card>
                        <CardHeader title="Manage Seasons" action={<Button variant="contained" startIcon={<PlusCircle size={16}/>} onClick={() => setIsSeasonModalOpen(true)}>Add Season</Button>} />
                        <TableContainer>
                            <Table>
                                <TableHead>
                                    <TableRow>
                                        <TableCell>Season</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>{seasons.map((s) => (
                                    <TableRow key={s.id}>
                                        <TableCell>{s.name}</TableCell>
                                    </TableRow>))}
                                </TableBody>
                            </Table>
                        </TableContainer>
                    </Card>
                </Grid>
                <Grid item size={{sm: 6, md: 3, lg: 3}}>
                    <Card>
                        <CardHeader title="Manage Tournament Types" action={<Button variant="contained" startIcon={<PlusCircle size={16}/>} onClick={() => setIsTypeModalOpen(true)}>Add Type</Button>} />
                        <TableContainer><Table><TableHead><TableRow><TableCell>ID</TableCell><TableCell>Type</TableCell></TableRow></TableHead>
                            <TableBody>{tournamentTypes.map((t) => (<TableRow key={t.id}><TableCell>{t.id}</TableCell><TableCell>{t.name}</TableCell></TableRow>))}</TableBody>
                        </Table></TableContainer>
                    </Card>
                </Grid>
                <Grid item size={{sm: 6, md: 3, lg: 6}}>
                    <Card>
                        <CardHeader title="Manage Sport Types" action={<Button variant="contained" startIcon={<PlusCircle size={16}/>} onClick={() => setIsTypeModalOpen(true)}>Add Type</Button>} />
                        <TableContainer><Table><TableHead><TableRow><TableCell>ID</TableCell><TableCell>Type</TableCell></TableRow></TableHead>
                            <TableBody>{tournamentTypes.map((t) => (<TableRow key={t.id}><TableCell>{t.id}</TableCell><TableCell>{t.name}</TableCell></TableRow>))}</TableBody>
                        </Table></TableContainer>
                    </Card>
                </Grid>
                <Grid item size={{sm: 6, md: 3, lg: 6}}>
                    <Card>
                        <CardHeader title="Manage Cities" action={<Button variant="contained" startIcon={<PlusCircle size={16}/>} onClick={() => setIsTypeModalOpen(true)}>Add Type</Button>} />
                        <TableContainer><Table><TableHead><TableRow><TableCell>ID</TableCell><TableCell>Type</TableCell></TableRow></TableHead>
                            <TableBody>{tournamentTypes.map((t) => (<TableRow key={t.id}><TableCell>{t.id}</TableCell><TableCell>{t.name}</TableCell></TableRow>))}</TableBody>
                        </Table></TableContainer>
                    </Card>
                </Grid>

                {/* <Grid item xs={12}>
                    <Card>
                        <CardHeader title="Copy Tournaments to New Season" />
                        <CardContent>
                            <Typography variant="body2" color="text.secondary" sx={{mb: 2}}>
                                This tool copies all tournaments from a source season to a target season, applying new dates.
                            </Typography>
                            <Box component="form" onSubmit={handleCopySubmit}>
                                <Grid container spacing={2}>
                                    <Grid item xs={12} sm={6}>
                                        <FormControl fullWidth>
                                            <InputLabel>Source Season</InputLabel>
                                            <Select name="source" value={copyState.source} label="Source Season" onChange={handleCopyChange}>{seasons.map(s => <MenuItem key={s.id} value={s.name}>{s.name}</MenuItem>)}</Select>
                                        </FormControl>
                                    </Grid>
                                    <Grid item xs={12} sm={6}>
                                        <FormControl fullWidth>
                                            <InputLabel>Target Season</InputLabel>
                                            <Select name="target" value={copyState.target} label="Target Season" onChange={handleCopyChange}>{seasons.map(s => <MenuItem key={s.id} value={s.name}>{s.name}</MenuItem>)}</Select>
                                        </FormControl>
                                    </Grid>
                                    <Grid item xs={12} sm={4}> <TextField fullWidth name="startDate" label="New Start Date" type="date" InputLabelProps={{ shrink: true }} onChange={handleCopyChange} value={copyState.startDate} /> </Grid>
                                    <Grid item xs={12} sm={4}> <TextField fullWidth name="endDate" label="New End Date" type="date" InputLabelProps={{ shrink: true }} onChange={handleCopyChange} value={copyState.endDate} /> </Grid>
                                    <Grid item xs={12} sm={4}> <TextField fullWidth name="regDate" label="New Registration End" type="date" InputLabelProps={{ shrink: true }} onChange={handleCopyChange} value={copyState.regDate} /> </Grid>
                                    <Grid item xs={12}> <Button type="submit" variant="contained">Copy Tournaments</Button> </Grid>
                                </Grid>
                            </Box>
                        </CardContent>
                    </Card>
                </Grid> */}
            </Grid>
            
            <FormDialog open={isSeasonModalOpen} handleClose={() => setIsSeasonModalOpen(false)} title="Create New Season" handleSubmit={handleAddSeason}>
                <TextField autoFocus margin="dense" label="Season Name" fullWidth variant="standard" value={newSeasonName} onChange={(e) => setNewSeasonName(e.target.value)} />
            </FormDialog>
            <FormDialog open={isTypeModalOpen} handleClose={() => setIsTypeModalOpen(false)} title="Create New Tournament Type" handleSubmit={handleAddType}>
                <TextField autoFocus margin="dense" label="Type Name" fullWidth variant="standard" value={newTypeName} onChange={(e) => setNewTypeName(e.target.value)} />
            </FormDialog>
        </>
    );
};

export default Settings;
