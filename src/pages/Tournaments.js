import React, { useState, useEffect, use } from 'react';
import {
  Card,
  CardHeader,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  CircularProgress,
  Autocomplete,
  Typography,
  Chip,
  Box,
  ButtonGroup,
  Tooltip,
  InputLabel,
  Select,
  MenuItem,
  FormControl,
} from '@mui/material';
import { Edit, PlusCircle, Trash2, Upload } from 'lucide-react';
import FormDialog from '../components/common/FormDialog';
import { useDeleteTournament, useGetCities, useGetSeasons, useGetTournaments, useGetTournamentTypes, usePostTournament } from "../hook/useTournaments";
import { useGetSports } from "../hook/useSports";

const Tournaments = () => {
    const { data: seasons, isSeasonLoading, isSeasonError, seasonError } = useGetSeasons();
    const { data: tournamentTypes, isLoading, isError, error } = useGetTournamentTypes();
    const { data: sports, isSportsLoading, isSportsError, sportsError } = useGetSports({page_no:1, page_size:100});
    const { data: cities, isCitiesLoading, isCitiesError, citiesError } = useGetCities();
    const [selectedSeason, setSelectedSeason] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState({});
    const postTournamentMutation = usePostTournament();
    const deleteTournamentMutation = useDeleteTournament();

    useEffect(() => {

        if(seasons && seasons.data.length > 0) {
            setSelectedSeason(seasons.data[0]);
        }

    }, [selectedSeason, setSelectedSeason, seasons])

    const { data: tournaments, isTournamentsLoading, isTournamentError, tournamentError } = useGetTournaments(selectedSeason.id);

    if(isSeasonLoading || !seasons) {
        return <CircularProgress sx={{ width: 100, height: 100, position: 'absolute', top: '50%', left: '50%'}} />;
    }

    if(isTournamentsLoading || !tournaments || !cities) {
        return <CircularProgress sx={{ width: 100, height: 100, position: 'absolute', top: '50%', left: '50%'}} />;
    }

    const handleAddTournament = (e) => {
        e.preventDefault();
        if(formData.tournamentName === '' || formData.description === '' || formData.sport === '' || !formData.cities || formData.cities.length === 0 || formData.type === '') {
            return;
        }
        const newTournament = {
            'name': formData.tournamentName,
            'description': formData.description,
            'sport': formData.sport,
            'city': formData.cities,
            'type': formData.type,
            'start_date': formData.startDate,
            'end_date': formData.endDate,
            'registration_start_date': formData.registrationStartDate,
            'registration_end_date': formData.registrationEndDate,
            'season': selectedSeason.id
        };
        console.log(newTournament);
        postTournamentMutation.mutate(newTournament);
        setFormData({});
        setIsModalOpen(false);
    };

    const deleteTournament = (tournament_id) => {
        deleteTournamentMutation.mutate(tournament_id);
    };

    return (<>
        <Card>
            <Box sx={{ my: 2, display: 'flex', alignItems: 'center'}}>
                <Autocomplete sx={{ mx: 2, width: 300 }} options={seasons.data} getOptionLabel={(option) => option.name} value={selectedSeason} onChange={(e, option) => setSelectedSeason(option)} renderInput={(params) => <TextField {...params} label="Season" />} />
            </Box>
            <CardHeader title="Tournaments" action={ <Button variant="contained" startIcon={<PlusCircle size={16} />} onClick={() => setIsModalOpen(true)}>Add Tournament</Button> } />
            <TableContainer>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Name</TableCell>
                            <TableCell>Sport</TableCell>
                            <TableCell>City</TableCell>
                            <TableCell>Description</TableCell>
                            <TableCell>Type</TableCell>
                            <TableCell>Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {tournaments.results.map((tournament) => (
                            <TableRow key={tournament.id}>
                            <TableCell sx={{textWrap: 'nowrap'}}><Typography variant='body1' color='text.primary'>{tournament.name}</Typography></TableCell>
                            <TableCell><Chip label={sports.results.find(s => s.id === tournament.sport).name} variant='filled' /></TableCell>
                            <TableCell>
                                <Box sx={{ display: 'flex', gap: 1}}>
                                    {tournament.cities.map(city => (
                                        <Chip key={city} label={cities.results.find(c => c.id === city).name} variant='filled' />
                                    ))}
                                </Box>
                            </TableCell>
                            <TableCell><Typography sx={{WebkitLineClamp: 2, overflow: 'hidden', textOverflow: 'ellipsis', display: '-webkit-box', '-webkit-box-orient': 'vertical', '-webkit-line-clamp': 2}} variant="body2" color="text.secondary" >{tournament.description}</Typography></TableCell>
                            <TableCell><Chip label={tournamentTypes.data.find(t => t.id === tournament.type).name} variant='filled' /></TableCell>
                            <TableCell>
                                <ButtonGroup size="large" variant='outlined'>
                                    <Tooltip title="Upload schedule">
                                        <Button><Upload size={16} /></Button>
                                    </Tooltip>
                                    <Button><Edit size={16} /></Button>
                                    <Button onClick={() => deleteTournament(tournament.id)}><Trash2 size={16} /></Button>
                                </ButtonGroup>
                            </TableCell>
                            </TableRow>))}
                    </TableBody>
                </Table>
            </TableContainer>
        </Card>
        <FormDialog open={isModalOpen} handleClose={() => setIsModalOpen(false)} title="Create a New Tournament" handleSubmit={handleAddTournament}>
            <TextField autoFocus margin="normal" id="sportName" label="Tournament Name" type="text" fullWidth value={formData.tournamentName || ''} onChange={(e) => setFormData({ ...formData, tournamentName:e.target.value})} />
            <Autocomplete autoFocus sx={{marginTop:2}} margin="normal" id="sport" options={sports.results} getOptionLabel={(option) => option.name} 
            onChange={(e, option) => {
                if(option) {
                    setFormData({ ...formData, sport:option.id})
                }
            }}
            renderInput={(params) => <TextField {...params} label="Sport" />} />
            <FormControl fullWidth sx={{marginTop:2}}>
                <InputLabel id='city-select-label'>City</InputLabel>
                <Select
                    labelId='city-select-label'
                    id='city-select'
                    multiple
                    value={formData.cities || []}
                    label='City'
                    onChange={(e) => {
                        setFormData({ ...formData, cities: Array.from(e.target.value, option => option)})
                        }}>
                        {cities.results.map(city => (
                            <MenuItem key={city.id} value={city.id}>{city.name}</MenuItem>
                        ))}
                </Select>
            </FormControl>
            <FormControl fullWidth sx={{marginTop:2}}>
                <InputLabel id='type-select-label'>Type</InputLabel>
                <Select
                    slotProps={{ inputLabel: { shrink: false }}}
                    labelId='type-select-label'
                    id='type-select'
                    value={formData.type || ''}
                    label='Type'
                    onChange={(e) => {
                        setFormData({ ...formData, type: e.target.value})
                }}>
                    {tournamentTypes.data.map(type => (
                        <MenuItem key={type.id} value={type.id}>{type.name}</MenuItem>
                    ))} 
                </Select>
            </FormControl>
            <TextField autoFocus margin="normal" id="description" multiline rows={4} label="Description" fullWidth value={formData.description || ''} onChange={(e) => setFormData({ ...formData, description:e.target.value})} />
            <Box sx={{ display: 'flex', gap: 2}}>
                <TextField autoFocus margin="normal" id="startDate" label="Start Date" type="date" slotProps={{ inputLabel: { shrink: true } }} fullWidth value={formData.startDate || ''} onChange={(e) => setFormData({ ...formData, startDate:e.target.value})} />
                <TextField autoFocus margin="normal" id="startDate" label="End Date" type="date" slotProps={{ inputLabel: { shrink: true } }} fullWidth value={formData.endDate || ''} onChange={(e) => setFormData({ ...formData, endDate:e.target.value})} />
            </Box>
            <Box sx={{ display: 'flex', gap: 2}}>
                <TextField autoFocus margin="normal" id="startDate" label="Registration Start Date" type="date" slotProps={{ inputLabel: { shrink: true } }} fullWidth value={formData.registrationStartDate || ''} onChange={(e) => setFormData({ ...formData, registrationStartDate:e.target.value})} />
                <TextField autoFocus margin="normal" id="startDate" label="Registration End Date" type="date" slotProps={{ inputLabel: { shrink: true } }} fullWidth value={formData.registrationEndDate || ''} onChange={(e) => setFormData({ ...formData, registrationEndDate:e.target.value})} />
            </Box>
            
            
            {/* <Autocomplete autoFocus margin="normal" id="sporttype" sx={{marginTop:2}}
            getOptionLabel={(option) => {
                const type = sport_type.data.find(t => t.id === option.id)
                if(type) {
                    return type.name;
                } else {
                    return '';
                }
            }}
            disablePortal options={sport_type.data} fullWidth renderInput={(params) => <TextField {...params} label="Sport type" />} value={''} onChange={handleChange} /> */}
        </FormDialog>
    </>);
};

export default Tournaments;