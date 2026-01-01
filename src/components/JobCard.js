import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { createTheme, Divider } from "@mui/material";
import SkillsPaper from "./SkillsPaper";

// const theme = createTheme({
//   palette: {
//     grey: {
//       light: { main: "#eeeeee", contrastText: "#212121" },
//       dark: { main: "#212121", contrastText: "#eeeeee" },
//     },
//   },
// });

export default function JobCard({ job }) {
  return (
    <Card>
      <CardContent
        sx={{ borderRadius: 1, border: 1, bgcolor: "background.default" }}
      >
        <Typography
          variant="subtitle1"
          component="div"
          sx={{ color: "text.primary" }}
        >
          {job.title}
        </Typography>
        <Divider sx={{ m: 1, bgcolor: "palette.divider" }} />
        <SkillsPaper skills={job.skills} />
        <Typography
          sx={{
            color: "text.primary",
            mt: 1,
            textAlign: "justify",
          }}
        >
          {job.description}
        </Typography>
        <Button
          variant="contained"
          size="medium"
          sx={{
            width: "130px",
            mt: 2,
            backgroundColor: (theme) => theme.palette.warning.main,
          }}
        >
          Learn More
        </Button>
      </CardContent>
    </Card>
  );
}
