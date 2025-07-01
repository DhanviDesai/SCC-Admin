import React, { useState } from 'react';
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
  ButtonGroup
} from '@mui/material';
import { Edit, PlusCircle, Trash2 } from 'lucide-react';
import FormDialog from '../components/common/FormDialog';
import { useGetSports, useGetSportType, usePostSport } from '../hook/useSports';
import { theme } from '../theme/theme';

const Sports = () => {
    const [newSportName, setNewSportName] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState({});

    const { data: sport_type, isLoading, isError, error } = useGetSportType();
    const { data: sports, isSportsLoading, isSportsError, sportsError } = useGetSports();
    const postSportMutation = usePostSport();


    if(isLoading || !sport_type) {
        return <CircularProgress sx={{ width: 100, height: 100, position: 'absolute', top: '50%', left: '50%'}} />;
    }

    if(isSportsLoading || !sports) {
        return <CircularProgress sx={{ width: 100, height: 100, position: 'absolute', top: '50%', left: '50%'}} />;
    }

    const handleAddSport = (e) => {
        e.preventDefault();
        if(formData.sportName === '' || formData.description === '' || formData.sportType === '') {
            return;
        }
        const newSport = {
            'name': formData.sportName,
            'description': formData.description,
            'sport_type': formData.sportType
        };
        postSportMutation.mutate(newSport);
        console.log(formData);
        setFormData({});
        setIsModalOpen(false);
    };

    const handleChange = (event, option) => {
        if(option) {
            setFormData({ ...formData, sportType: option.id });
        } else {
            setFormData({ ...formData, sportType: '' });
        }
    };

    return (<>
        <Card>
            <CardHeader title="Sports" action={ <Button variant="contained" startIcon={<PlusCircle size={16} />} onClick={() => setIsModalOpen(true)}>Add Sport</Button> } />
            <TableContainer>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Name</TableCell>
                            <TableCell>Description</TableCell>
                            <TableCell>Type</TableCell>
                            <TableCell>Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {sports.results.map((sport) => (
                            <TableRow key={sport.id}>
                            <TableCell sx={{textWrap: 'nowrap'}}><Typography variant='body1' color='text.primary'>{sport.name}</Typography></TableCell>
                            <TableCell><Typography sx={{WebkitLineClamp: 2, overflow: 'hidden', textOverflow: 'ellipsis', display: '-webkit-box', '-webkit-box-orient': 'vertical', '-webkit-line-clamp': 2}} variant="body2" color="text.secondary" >{sport.description}</Typography></TableCell>
                            <TableCell><Chip label={sport_type.data.find(t => t.id === sport.sport_type).name} variant='filled' /></TableCell>
                            <TableCell>
                                <ButtonGroup size="large" variant='outlined'>
                                    <Button><Edit size={16} /></Button>
                                    <Button><Trash2 size={16} /></Button>
                                </ButtonGroup>
                            </TableCell>
                            </TableRow>))}
                    </TableBody>
                </Table>
            </TableContainer>
        </Card>
        <FormDialog open={isModalOpen} handleClose={() => setIsModalOpen(false)} title="Create a New Sport" handleSubmit={handleAddSport}>
            <TextField autoFocus margin="normal" id="sportName" label="Sport Name" type="text" fullWidth value={formData.sportName || ''} onChange={(e) => setFormData({ ...formData, sportName:e.target.value})} />
            <TextField autoFocus margin="normal" id="description" multiline rows={4} label="Description" fullWidth value={formData.description || ''} onChange={(e) => setFormData({ ...formData, description:e.target.value})} />
            <Autocomplete autoFocus margin="normal" id="sporttype" sx={{marginTop:2}}
            getOptionLabel={(option) => {
                const type = sport_type.data.find(t => t.id === option.id)
                if(type) {
                    return type.name;
                } else {
                    return '';
                }
            }}
            disablePortal options={sport_type.data} fullWidth renderInput={(params) => <TextField {...params} label="Sport type" />} value={''} onChange={handleChange} />
        </FormDialog>
    </>);
};

export default Sports;
