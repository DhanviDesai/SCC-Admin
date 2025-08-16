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
import { Download, Edit, PlusCircle, Trash2, Upload } from 'lucide-react';
import FormDialog from '../components/common/FormDialog';
import { useDeleteTournament, useGetCities, useGetSeasons, useGetTournaments, useGetTournamentTypes, usePostTournament, usePutTournament } from "../hook/useTournaments";
import { useGetSports } from "../hook/useSports";

const Tournaments = ({ season }) => {
    const { data: seasons, isSeasonLoading, isSeasonError, seasonError } = useGetSeasons();
    const { data: tournamentTypes, isLoading, isError, error } = useGetTournamentTypes();
    const { data: sports, isSportsLoading, isSportsError, sportsError } = useGetSports({page_no:1, page_size:100});
    const { data: cities, isCitiesLoading, isCitiesError, citiesError } = useGetCities();
    const [selectedSeason, setSelectedSeason] = useState(season);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState({});
    const [pageNo, setPageNo] = useState(1);
    const postTournamentMutation = usePostTournament();
    const deleteTournamentMutation = useDeleteTournament();
    const putTournamentMutation = usePutTournament();

    const[tournamentNameError, setTournamentNameError] = useState(false);
    const[cityError, setCityError] = useState(false);
    const[typeError, setTypeError] = useState(false);
    const[startDateError, setStartDateError] = useState(false);
    const[endDateError, setEndDateError] = useState(false);
    const[registrationStartDateError, setRegistrationStartDateError] = useState(false);
    const[registrationEndDateError, setRegistrationEndDateError] = useState(false);
    const[sportError, setSportError] = useState(false);
    const[teamSizeError, setTeamSizeError] = useState(false);

    const[editing, setEditing] = useState(false);

    const { data: tournaments, isTournamentsLoading, isTournamentError, tournamentError } = useGetTournaments(pageNo, selectedSeason.id);

    if(isSeasonLoading || !seasons) {
        return <CircularProgress sx={{ width: 100, height: 100, position: 'absolute', top: '50%', left: '50%'}} />;
    }

    if(isTournamentsLoading || !tournaments || !cities) {
        return <CircularProgress sx={{ width: 100, height: 100, position: 'absolute', top: '50%', left: '50%'}} />;
    }

    const handleAddTournament = (e) => {
        e.preventDefault();
        if(!formData.name || formData.name === '') {
            setTournamentNameError(true);
            return;
        }
        setTournamentNameError(false);
        if(!formData.sport || formData.sport === '') {
            setSportError(true);
            return;
        }
        setSportError(false);
        if(!formData.cities || formData.cities.length === 0) {
            setCityError(true);
            return;
        }
        setCityError(false);
        if(!formData.type || formData.type === '') {
            setTypeError(true);
            return;
        }
        setTypeError(false);
        const type = tournamentTypes.data.find((type) => type.id === formData.type)
        if(type.name.toLowerCase().includes("team") && !formData.team_size) {
            setTeamSizeError(true);
            return;
        }
        setTeamSizeError(false);
        if(!formData.start_date || formData.start_date === '') {
            setStartDateError(true);
            return;
        }
        setStartDateError(false);
        if(!formData.end_date || formData.end_date === '') {
            setEndDateError(true);
            return;
        }
        setEndDateError(false);
        if(!formData.registration_start_date ||formData.registration_start_date === '') {
            setRegistrationStartDateError(true);
            return;
        }
        setRegistrationStartDateError(false);
        if(!formData.registration_end_date ||formData.registration_end_date === '') {
            setRegistrationEndDateError(true);
            return;
        }
        setRegistrationEndDateError(false);
        const newTournament = {
            'name': formData.name,
            'description': formData.description,
            'sport': formData.sport,
            'city': formData.cities,
            'type': formData.type,
            'start_date': formData.start_date,
            'end_date': formData.end_date,
            'registration_start_date': formData.registration_start_date,
            'registration_end_date': formData.registration_end_date,
            'season': selectedSeason.id,
            'team_size': formData.team_size,
        };
        console.log(newTournament);
        if(editing) {
            console.log(newTournament);
            putTournamentMutation.mutate({
                tournament_id: formData.id,
                tournament: newTournament,
            });
        } else {
            postTournamentMutation.mutate(newTournament);
        }
        closeModal();
    };

    const deleteTournament = (tournament_id) => {
        deleteTournamentMutation.mutate(tournament_id);
    };

    const editTournament = (tournament_id) => {
        setFormData(tournaments.results.find((tournament) => tournament.id === tournament_id))
        setEditing(true);
        setIsModalOpen(true);
    }

    const closeModal = () => {
        setFormData({});
        setIsModalOpen(false);
        setEditing(false);
    }

    const getStartCount = () => {
        return (pageNo - 1) * 5 + 1;
    };

    const getEndCount = () => {
        return Math.min(pageNo * 5, tournaments.count);
    };

    const getStatusChip = (status) => {
        const colors = {
            'DRAFT': 'warning',
            'ACTIVE': 'success',
            'DELETED': 'error',
        };
        return <Chip label={status} color={colors[status] || 'default'} />;
    };

    // Add mock status to tournaments data
    const tournamentsWithStatus = tournaments.results.map((tournament, index) => {
        const statuses = ['DRAFT', 'ACTIVE', 'DELETED'];
        return { ...tournament, status: statuses[index % statuses.length] };
    });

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
                            <TableCell>Total Registrants</TableCell>
                            <TableCell>Status</TableCell>
                            <TableCell>Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {tournamentsWithStatus.map((tournament) => (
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
                            <TableCell><Chip label={tournament.total_registrants} variant='filled' /></TableCell>
                            <TableCell>{getStatusChip(tournament.status)}</TableCell>
                            <TableCell>
                                <ButtonGroup size="large" variant='outlined'>
                                    <Tooltip title="Upload schedule">
                                        <Button><Upload size={16} /></Button>
                                    </Tooltip>
                                    <Tooltip title="Download registrants">
                                        <Button><Download size={16} /></Button>
                                    </Tooltip>
                                    <Tooltip title="Edit tournament">
                                        <Button disabled={tournament.status !== 'DRAFT'} onClick={() => editTournament(tournament.id)}><Edit size={16} /></Button>
                                    </Tooltip>
                                    <Tooltip title="Delete tournament">
                                        <Button onClick={() => deleteTournament(tournament.id)}><Trash2 size={16} /></Button>
                                    </Tooltip>
                                </ButtonGroup>
                            </TableCell>
                            </TableRow>))}
                    </TableBody>
                </Table>
            </TableContainer>
            <Box sx={{my: 2, mx: 2, display: 'flex', justifyContent: 'space-between'}}>
                <Typography>Showing {getStartCount()} to {getEndCount()} of {tournaments.count}</Typography>
                <ButtonGroup size="large" variant='outlined'>
                    <Button disabled={tournaments.previous === null} onClick={() => setPageNo(pageNo - 1)}>Previous</Button>
                    <Button disabled={tournaments.next === null} onClick={() => setPageNo(pageNo + 1)}>Next</Button>
                </ButtonGroup>
            </Box>
        </Card>
        <FormDialog open={isModalOpen} handleClose={() => closeModal()} title="Tournament" handleSubmit={handleAddTournament}>
            <TextField autoFocus error={tournamentNameError} margin="normal" id="sportName" label="Tournament Name" type="text" fullWidth value={formData.name || ''} onChange={(e) => setFormData({ ...formData, name:e.target.value})} />
            <FormControl fullWidth sx={{marginTop:2}}>
                <InputLabel error={typeError} id='sport-select-label'>Sport</InputLabel>
                <Select
                    slotProps={{ inputLabel: { shrink: false }}}
                    labelId='sport-select-label'
                    id='sport-select'
                    value={formData.sport || ''}
                    label='Type'
                    onChange={(e) => {
                        setFormData({ ...formData, sport: e.target.value})
                }}>
                    {sports.results.map(sport => (
                        <MenuItem key={sport.id} value={sport.id}>{sport.name}</MenuItem>
                    ))} 
                </Select>
            </FormControl>
            <FormControl fullWidth sx={{marginTop:2}}>
                <InputLabel error={cityError} id='city-select-label'>City</InputLabel>
                <Select
                    labelId='city-select-label'
                    id='city-select'
                    multiple
                    value={formData.cities || []}
                    label='City'
                    error={cityError}
                    onChange={(e) => {
                        setFormData({ ...formData, cities: Array.from(e.target.value, option => option)})
                        }}>
                        {cities.results.map(city => (
                            <MenuItem key={city.id} value={city.id}>{city.name}</MenuItem>
                        ))}
                </Select>
            </FormControl>
            <FormControl fullWidth sx={{marginTop:2}}>
                <InputLabel error={typeError} id='type-select-label'>Type</InputLabel>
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
            <TextField autoFocus margin="normal" error={teamSizeError} id="team_size" type="number" label="Team size" fullWidth value={formData.team_size || ''} onChange={(e) => setFormData({...formData, team_size:e.target.value})} />
            <TextField autoFocus margin="normal" id="description" multiline rows={4} label="Description" fullWidth value={formData.description || ''} onChange={(e) => setFormData({ ...formData, description:e.target.value})} />
            <Box sx={{ display: 'flex', gap: 2}}>
                <TextField autoFocus margin="normal" error={startDateError} id="startDate" label="Start Date" type="date" slotProps={{ inputLabel: { shrink: true } }} fullWidth value={formData.start_date || ''} onChange={(e) => setFormData({ ...formData, start_date:e.target.value})} />
                <TextField autoFocus margin="normal" error={endDateError} id="startDate" label="End Date" type="date" slotProps={{ inputLabel: { shrink: true } }} fullWidth value={formData.end_date || ''} onChange={(e) => setFormData({ ...formData, end_date:e.target.value})} />
            </Box>
            <Box sx={{ display: 'flex', gap: 2}}>
                <TextField autoFocus margin="normal" error={registrationStartDateError} id="startDate" label="Registration Start Date" type="date" slotProps={{ inputLabel: { shrink: true } }} fullWidth value={formData.registration_start_date || ''} onChange={(e) => setFormData({ ...formData, registration_start_date:e.target.value})} />
                <TextField autoFocus margin="normal" error={registrationEndDateError} id="startDate" label="Registration End Date" type="date" slotProps={{ inputLabel: { shrink: true } }} fullWidth value={formData.registration_end_date || ''} onChange={(e) => setFormData({ ...formData, registration_end_date:e.target.value})} />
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