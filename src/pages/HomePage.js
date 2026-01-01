import {
  Box,
  Container,
  FormControl,
  FormControlLabel,
  Radio,
  RadioGroup,
  useColorScheme,
} from "@mui/material";
import Grid from "@mui/material/Grid";
import jobs from "../data/jobs.json";
import JobCard from "../components/JobCard";
import { useState } from "react";

function HomePage() {
  const [currentPage, setCurrentPage] = useState(1);
  const jobsPerPage = 5;

  // Calculate pagination
  const totalPages = Math.ceil(jobs.length / jobsPerPage);
  const indexOfLastJob = currentPage * jobsPerPage;
  const indexOfFirstJob = indexOfLastJob - jobsPerPage;
  const currentJobs = jobs.slice(indexOfFirstJob, indexOfLastJob);

  // Handle page change
  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const { mode, setMode } = useColorScheme();
  if (!mode) {
    return null;
  }
  return (
    <>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          bgcolor: "background.default",
          color: "text.primary",
        }}
      >
        <FormControl>
          <RadioGroup
            aria-labelledby="demo-theme-toggle"
            name="theme-toggle"
            row
            value={mode}
            onChange={(event) => setMode(event.target.value)}
          >
            <FormControlLabel value="light" control={<Radio />} label="Light" />
            <FormControlLabel value="dark" control={<Radio />} label="Dark" />
          </RadioGroup>
        </FormControl>
      </Box>
      <Container>
        <Grid container spacing={2} mt={2}>
          {currentJobs.map((job) => (
            <Grid key={job.id} size={{ xs: 12, sm: 6, md: 4 }}>
              <JobCard job={job} />
            </Grid>
          ))}
        </Grid>

        {/* Pagination */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "8px",
            flexWrap: "wrap",
            margin: 20,
          }}
        >
          {/* Previous Button */}
          <button
            onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
            style={{
              backgroundColor: currentPage === 1 ? "#2c2c2c" : "#1e1e1e",
              color: currentPage === 1 ? "#666" : "#fff",
              border: "none",
              padding: "8px 16px",
              borderRadius: "4px",
              cursor: currentPage === 1 ? "not-allowed" : "pointer",
              fontSize: "14px",
              fontWeight: "500",
            }}
          >
            « Prev
          </button>

          {/* Page Numbers */}
          {[...Array(totalPages)].map((_, index) => {
            const pageNumber = index + 1;
            return (
              <button
                key={pageNumber}
                onClick={() => handlePageChange(pageNumber)}
                style={{
                  backgroundColor:
                    currentPage === pageNumber ? "#d32f2f" : "#1e1e1e",
                  color: "#fff",
                  border: "none",
                  padding: "8px 16px",
                  borderRadius: "4px",
                  cursor: "pointer",
                  fontSize: "14px",
                  fontWeight: currentPage === pageNumber ? "700" : "500",
                  minWidth: "40px",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => {
                  if (currentPage !== pageNumber) {
                    e.currentTarget.style.backgroundColor = "#2c2c2c";
                  }
                }}
                onMouseLeave={(e) => {
                  if (currentPage !== pageNumber) {
                    e.currentTarget.style.backgroundColor = "#1e1e1e";
                  }
                }}
              >
                {pageNumber}
              </button>
            );
          })}

          {/* Next Button */}
          <button
            onClick={() =>
              handlePageChange(Math.min(totalPages, currentPage + 1))
            }
            disabled={currentPage === totalPages}
            style={{
              backgroundColor:
                currentPage === totalPages ? "#2c2c2c" : "#1e1e1e",
              color: currentPage === totalPages ? "#666" : "#fff",
              border: "none",
              padding: "8px 16px",
              borderRadius: "4px",
              cursor: currentPage === totalPages ? "not-allowed" : "pointer",
              fontSize: "14px",
              fontWeight: "500",
            }}
          >
            Next »
          </button>
        </div>
      </Container>
    </>
  );
}

export default HomePage;
