import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    Box,
} from "@mui/material";
import { Check } from "lucide-react";

const table =
    [
        { label: "Real estate advertising", complete: true, partial: true },
        { label: "Search for tenants", complete: true, partial: true },
        { label: "Conclusion of a lease agreement", complete: true, partial: true },
        { label: "Getting paid", complete: true, partial: true },
        { label: "Key handover", complete: true, partial: true },
        { label: "Payment processing", complete: true, partial: true },
        { label: "Dealing with repair requests", complete: true, partial: true },
        { label: "DEWA connection (electricity/water)", complete: true, partial: true },
        { label: "Registration of the rental agreement Ejari", complete: true, partial: true },
        { label: "Separate administrator", complete: true, partial: true },
        { label: "Detailed inspection of the object", complete: false, partial: true },
        { label: "Property preparation before arrival", complete: false, partial: true },
        { label: "Reporting", complete: false, partial: true },
        { label: "Repair Request Management", complete: false, partial: true },
        { label: "Repair management", complete: false, partial: true },
    ]


export const Tables = () => {
    return (
        <Box sx={{bgcolor: "#181818", p: { xs: 2, md: 6 } ,maxWidth:"1450px",margin:"auto"}}>
            <TableContainer
                component={Paper}
                sx={{ bgcolor: "#1e1e1e", boxShadow: "none", borderRadius: 1, overflowX: "auto" }}
            >
                <Table sx={{ minWidth: 650 }} aria-label="package comparison">
                    <TableHead>
                        <TableRow sx={{ bgcolor: "#f5c518" }}>
                            <TableCell sx={{ color: "#000", fontWeight: 600, border: 0 }}>
                                Included in the package
                            </TableCell>
                            <TableCell align="center" sx={{ color: "#000", fontWeight: 600, border: 0 }}>
                                Complete management
                            </TableCell>
                            <TableCell align="center" sx={{ color: "#000", fontWeight: 600, border: 0 }}>
                                Partial control
                            </TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {table.map((row, i) => (
                            <TableRow
                                key={row.label}
                                sx={{
                                    bgcolor: i % 2 === 0 ? "#2a2a2a" : "#333333",
                                    "& td": { border: 0 },
                                }}
                            >
                                <TableCell sx={{ color: "#ffffff", fontWeight: 600 }}>
                                    {row.label}
                                </TableCell>
                                <TableCell align="center">
                                    {row.complete && <Check size={18} color="#f5c518" strokeWidth={3} style={{ display: "inline" }} />}
                                </TableCell>
                                <TableCell align="center">
                                    {row.partial && <Check size={18} color="#f5c518" strokeWidth={3} style={{ display: "inline" }} />}
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </Box>
    );
}

