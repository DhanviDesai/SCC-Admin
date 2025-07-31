import { Card, CardHeader, Grid, TextField, Box, Button } from "@mui/material";

const Home = () => {

    return (
        <>
            <Grid container spacing={2}>
                <Grid size={{ xs: 12, md: 6, lg: 6}}>
                    <Card>
                        <CardHeader title="News and Feeds" />
                        <Box component="div" sx={{ mx: 2, my: 2}}>
                            <TextField fullWidth multiline rows={8} label="Announce 📣" />
                            <Box sx={{ display: 'flex', justifyContent: 'flex-end', mx: 2, my: 2}}>
                                <Button variant="contained">Publish</Button>
                            </Box>
                        </Box>
                    </Card>
                </Grid>
            </Grid>
        </>
    )

}

export default Home;