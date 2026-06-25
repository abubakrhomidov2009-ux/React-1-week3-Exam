import { Box, Container, Grid, TextField, Button, Typography, Stack } from "@mui/material";
import { MapContainer, TileLayer, Marker } from "react-leaflet";
import L from "leaflet";
// import "leaflet/dist/leaflet.css";

const icon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});



export const Contact =() => {
  const yellow = "#f5b820";
  const dark = "#2a2a2a";
  return (
    <Box sx={{ bgcolor: dark, minHeight: "100vh", color: "#fff", py: { xs: 4, md: 6 } }}>
      <Container maxWidth="lg">
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 3 }}>Contact</Typography>
        <Box sx={{ position: "relative", border: `2px solid ${"#3aa9ff"}`, borderRadius: 1, overflow: "hidden", height: { xs: 420, md: 520 } }}>
          <MapContainer center={[25.2048, 55.2708]} zoom={13} style={{ height: "100%", width: "100%" }}>
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" attribution="&copy; OpenStreetMap" />
            <Marker position={[25.2048, 55.2708]} icon={icon} />
          </MapContainer>
          <Box sx={{ position: "absolute", top: { xs: 16, md: 40 },display: { xs: "none", md: "block" }, left: { xs: 16, md: 60 }, bgcolor: dark, color: "#fff", p: { xs: 3, md: 4 }, width: { xs: "calc(100% - 32px)", sm: 320 }, zIndex: 1000, boxShadow: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>Dubai, <span style={{ color: yellow }}>UAE</span></Typography>
            <Typography variant="body2" sx={{ color: "#aaa", mt: 1 }}>356 King Str, 35th Floor, Ural House Building, Dubai, UAE 38001.</Typography>
            <Typography variant="h6" sx={{ fontWeight: 700, mt: 3 }}>+99 (0) 344 956 4050</Typography>
            <Stack spacing={1.2} sx={{ mt: 2.5 }}>
              <Typography variant="body2"><b>Email :</b> <span style={{ color: "#aaa" }}>info@spachi.us</span></Typography>
              <Typography variant="body2"><b>Follow us</b></Typography>
              <Typography variant="body2"><b>Work Hours :</b> <span style={{ color: "#aaa" }}>Monday – Friday / 09:00 – 17:00</span></Typography>
            </Stack>
          </Box>
        </Box>

        <Box sx={{ mt: 8, maxWidth: 780, mx: "auto" }}>
          <Typography sx={{ color: yellow, fontWeight: 600 }}>Be in touch</Typography>
          <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>with us</Typography>
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, sm: 4 }}><TextField fullWidth label="Name" variant="outlined" sx={fieldSx} /></Grid>
            <Grid size={{ xs: 12, sm: 4 }}><TextField fullWidth label="Email *" variant="outlined" sx={fieldSx} /></Grid>
            <Grid size={{ xs: 12, sm: 4 }}><TextField fullWidth label="Subject" variant="outlined" sx={fieldSx} /></Grid>
            <Grid size={12}><TextField fullWidth multiline rows={5} label="Message *" variant="outlined" sx={fieldSx} /></Grid>
          </Grid>
          <Button variant="contained" sx={{ mt: 3, bgcolor: yellow, color: "#000", fontWeight: 700, px: 4, borderRadius: 0, "&:hover": { bgcolor: "#d99a13" } }}>SUBMIT</Button>
        </Box>
      </Container>
    </Box>
  );
}
export default Contact

const fieldSx = {
  "& .MuiOutlinedInput-root": { color: "#fff", "& fieldset": { borderColor: "#444" }, "&:hover fieldset": { borderColor: "#666" } },
  "& .MuiInputLabel-root": { color: "#888" },
};
