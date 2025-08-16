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
  ButtonGroup,
  Avatar,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material';
import { Edit, PlusCircle, Trash2, Upload } from 'lucide-react';
import FormDialog from '../components/common/FormDialog';
import { useGetSports, useGetSportType, usePostSport, useDeleteSport, useGetPresignedUrl } from '../hook/useSports';
import { theme } from '../theme/theme';

const Sports = () => {
    const [newSportName, setNewSportName] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState({});
    const [logoPreview, setLogoPreview] = useState(null);
    const [selectedFile, setSelectedFile] = useState(null);
    const [pageNo, setPageNo] = useState(1);

    const { data: sport_type, isLoading, isError, error } = useGetSportType();
    const { data: sports, isSportsLoading, isSportsError, sportsError } = useGetSports({page_no:pageNo, page_size:5});
    const postSportMutation = usePostSport();
    const deleteSportMutation = useDeleteSport();
    const getPresignedUrlMutation = useGetPresignedUrl();




    if(isLoading || !sport_type) {
        return <CircularProgress sx={{ width: 100, height: 100, position: 'absolute', top: '50%', left: '50%'}} />;
    }

    if(isSportsLoading || !sports) {
        return <CircularProgress sx={{ width: 100, height: 100, position: 'absolute', top: '50%', left: '50%'}} />;
    }

    const handleAddSport = async (e) => {
        e.preventDefault();
        if(formData.sportName === '' || formData.description === '' || formData.sportType === '') {
            return;
        }
        const presignedUrl = await getPresignedUrlMutation.mutateAsync({
            filename: selectedFile.name,
            filetype: selectedFile.type
        });

        await fetch(presignedUrl.data.presigned_url, {
            method: 'PUT',
            headers: {
                'Content-Type': selectedFile.type
            },
            body: selectedFile
        });


        const newSport = {
            'name': formData.sportName,
            'description': formData.description,
            'sport_type': formData.sportType,
            'cover_image': presignedUrl.data.public_url,
        };
        postSportMutation.mutate(newSport);
        console.log(formData);
        closeModal();
    };

    const closeModal = () => {
        setFormData({});
        setIsModalOpen(false);
        setSelectedFile(null);
        setLogoPreview(null);
    }

    const deleteSport = (sport_id) => {
        console.log(sport_id);
        deleteSportMutation.mutate(sport_id);
    };

    const handleFileSelect = (e) => {
        const file = e.target.files[0]
        if(file) {
            setLogoPreview(URL.createObjectURL(file));
            setSelectedFile(file);
        }
    };

    const getStartCount = () => {
        return (pageNo - 1) * 5 + 1;
    };

    const getEndCount = () => {
        return Math.min(pageNo * 5, sports.count);
    };

    const getStatusChip = (status) => {
        const colors = {
            'DRAFT': 'warning',
            'ACTIVE': 'success',
            'DELETED': 'error',
        };
        return <Chip label={status} color={colors[status] || 'default'} />;
    };

    // Add mock status to sports data
    const sportsWithStatus = sports.results.map((sport, index) => {
        const statuses = ['DRAFT', 'ACTIVE', 'DELETED'];
        return { ...sport, status: statuses[index % statuses.length] };
    });

    return (<>
        <Card>
            <CardHeader title="Sports" action={ <Button variant="contained" startIcon={<PlusCircle size={16} />} onClick={() => setIsModalOpen(true)}>Add Sport</Button> } />
            <TableContainer>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Cover Image</TableCell>
                            <TableCell>Name</TableCell>
                            <TableCell>Description</TableCell>
                            <TableCell>Type</TableCell>
                            <TableCell>Status</TableCell>
                            <TableCell>Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {sportsWithStatus.map((sport) => (
                            <TableRow key={sport.id}>
                                <TableCell><Avatar sx={{width: 64, height: 64}} src={sport.cover_image}/></TableCell>
                                <TableCell sx={{textWrap: 'nowrap'}}><Typography variant='body1' color='text.primary'>{sport.name}</Typography></TableCell>
                                <TableCell><Typography sx={{WebkitLineClamp: 2, overflow: 'hidden', textOverflow: 'ellipsis', display: '-webkit-box', '-webkit-box-orient': 'vertical', '-webkit-line-clamp': 2}} variant="body2" color="text.secondary" >{sport.description}</Typography></TableCell>
                                <TableCell><Chip label={sport_type.data.find(t => t.id === sport.sport_type).name} variant='filled' /></TableCell>
                                <TableCell>{getStatusChip(sport.status)}</TableCell>
                                <TableCell>
                                    <ButtonGroup size="large" variant='outlined'>
                                        <Button disabled={sport.status !== 'DRAFT'}><Edit size={16} /></Button>
                                        <Button onClick={() => deleteSport(sport.id)}><Trash2 size={16} /></Button>
                                    </ButtonGroup>
                                </TableCell>
                            </TableRow>))}
                    </TableBody>
                </Table>
            </TableContainer>
            <Box sx={{my: 2, mx: 2, display: 'flex', justifyContent: 'space-between'}}>
                <Typography>Showing {getStartCount()} to {getEndCount()} of {sports.count}</Typography>
                <ButtonGroup size="large" variant='outlined'>
                    <Button disabled={sports.previous === null} onClick={() => setPageNo(pageNo - 1)}>Previous</Button>
                    <Button disabled={sports.next === null} onClick={() => setPageNo(pageNo + 1)}>Next</Button>
                </ButtonGroup>
            </Box>
        </Card>
        <FormDialog open={isModalOpen} handleClose={() => closeModal()} title="Create a New Sport" handleSubmit={handleAddSport}>
            <Box sx={{ display: 'flex', alignItems: 'center', mt: 4 }} fullWidth>
                <Button variant="outlined" component="label" startIcon={<Upload size={16}/>}>Upload Cover Image<input type="file" hidden accept="image/*" onChange={handleFileSelect}/></Button>
                {logoPreview && <Avatar src={logoPreview} sx={{ ml: 2 }} />}
            </Box>
            <TextField autoFocus margin="normal" id="sportName" label="Sport Name" type="text" fullWidth value={formData.sportName || ''} onChange={(e) => setFormData({ ...formData, sportName:e.target.value})} />
            <TextField autoFocus margin="normal" id="description" multiline rows={4} label="Description" fullWidth value={formData.description || ''} onChange={(e) => setFormData({ ...formData, description:e.target.value})} />
            <FormControl fullWidth sx={{marginTop:2}}>
                <InputLabel id='type-select-label'>Type</InputLabel>
                <Select
                    slotProps={{ inputLabel: { shrink: false }}}
                    labelId='type-select-label'
                    id='type-select'
                    value={formData.sportType || ''}
                    label='Type'
                    onChange={(e) => {
                        setFormData({ ...formData, sportType: e.target.value})
                }}>
                    {sport_type.data.map(type => (
                        <MenuItem key={type.id} value={type.id}>{type.name}</MenuItem>
                    ))} 
                </Select>
            </FormControl>
        </FormDialog>
    </>);
};

export default Sports;
