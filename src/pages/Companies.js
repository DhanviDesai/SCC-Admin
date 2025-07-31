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
} from '@mui/material';
import { styled } from '@mui/material/styles';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import { Edit, PlusCircle, Trash2, Upload } from 'lucide-react';
import FormDialog from '../components/common/FormDialog';
import { useGetSports, useGetSportType, usePostSport } from '../hook/useSports';
import { theme } from '../theme/theme';
import { useDeleteComapny, useGetCompanies, usePostComapny, useGetPresignedUrl } from '../hook/useCompanies';

const VisuallyHiddenInput = styled('input')({
    clip: 'rect(0 0 0 0)',
    clipPath: 'inset(50%)',
    height: 1,
    overflow: 'hidden',
    position: 'absolute',
    bottom: 0,
    left: 0,
    whiteSpace: 'nowrap',
    width: 1,
  });

const Companies = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState({});
    const [pageNo, setPageNo] = useState(1);
    const [logoPreview, setLogoPreview] = useState(null);
    const [selectedFile, setSelectedFile] = useState(null);

    const { data: companies, isLoading, isError, error } = useGetCompanies(pageNo);
    const deleteCompanyMutation = useDeleteComapny();
    const postCompanyMutation = usePostComapny();
    const getPresignedUrlMutation = useGetPresignedUrl();


    if(isLoading || !companies) {
        return <CircularProgress sx={{ width: 100, height: 100, position: 'absolute', top: '50%', left: '50%'}} />;
    }

    const handleAddCompany = async (e) => {
        e.preventDefault();
        if(formData.companyName === '' || selectedFile === null) {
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

        const newCompany = {
            'company_name': formData.companyName,
            'company_logo_link': presignedUrl.data.public_url
        };
        
        postCompanyMutation.mutate(newCompany);

        setFormData({});
        setIsModalOpen(false);
        setSelectedFile(null);
        setLogoPreview(null);
    };

    const getStartCount = () => {
        return (pageNo - 1) * 5 + 1;
    };

    const getEndCount = () => {
        return Math.min(pageNo * 5, companies.count);
    };

    const handleFileSelect = (e) => {
        const file = e.target.files[0]
        if(file) {
            setLogoPreview(URL.createObjectURL(file));
            setSelectedFile(file);
        }

    };

    const handleClose = () => {
        setLogoPreview(null);
        setIsModalOpen(false);
    };

    const deleteCompany = (company_id) => {
        deleteCompanyMutation.mutate(company_id);
    };

    return (<>
        <Card>
            <CardHeader title="Companies" action={ <Button variant="contained" startIcon={<PlusCircle size={16} />} onClick={() => setIsModalOpen(true)}>Add Company</Button> } />
            <TableContainer>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Logo</TableCell>
                            <TableCell>Name</TableCell>
                            <TableCell>Total Employees</TableCell>
                            <TableCell>Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {companies.results.map((company) => (
                            <TableRow key={company.company_id}>
                                <TableCell><Avatar sx={{width: 56, height: 56}} src={company.company_logo}/></TableCell>
                                <TableCell><Typography >{company.company_name}</Typography></TableCell>
                                <TableCell><Chip label={company.total_employees} variant='filled' /></TableCell>
                                <TableCell>
                                    <ButtonGroup size="large" variant='outlined'>
                                        <Button onClick={() => deleteCompany(company.company_id)}><Trash2 size={16} /></Button>
                                    </ButtonGroup>
                                </TableCell>
                            </TableRow>))}
                    </TableBody>
                </Table>
            </TableContainer>
            <Box sx={{my: 2, mx: 2, display: 'flex', justifyContent: 'space-between'}}>
                <Typography>Showing {getStartCount()} to {getEndCount()} of {companies.count}</Typography>
                <ButtonGroup size="large" variant='outlined'>
                    <Button disabled={companies.previous === null} onClick={() => setPageNo(pageNo - 1)}>Previous</Button>
                    <Button disabled={companies.next === null} onClick={() => setPageNo(pageNo + 1)}>Next</Button>
                </ButtonGroup>
            </Box>
        </Card>
        <FormDialog open={isModalOpen} handleClose={() => handleClose()} title="Create a New Company" handleSubmit={handleAddCompany}>
            <TextField autoFocus margin="normal" id="sportName" label="Company Name" type="text" fullWidth value={formData.companyName || ''} onChange={(e) => setFormData({ ...formData, companyName:e.target.value})} />
            <Box sx={{ display: 'flex', alignItems: 'center', mt: 4 }}>
                <Button variant="outlined" component="label" startIcon={<Upload size={16}/>}>Upload Logo<input type="file" hidden accept="image/*" onChange={handleFileSelect}/></Button>
                {logoPreview && <Avatar src={logoPreview} sx={{ ml: 2 }} />}
            </Box>
            
        </FormDialog>
    </>);
};

export default Companies;
