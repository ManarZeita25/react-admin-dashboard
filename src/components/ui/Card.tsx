/*  CARD COMPONENT */
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";

type Props = {
  title: string;
  value: number;
};

export default function Card({ title, value }: Props) {
  return (
    <Paper
      elevation={3}
      sx={(theme) => ({
        p: 2,
        borderRadius: 3,
        backgroundColor: theme.palette.background.paper,
        color: theme.palette.text.primary,
        transition: "0.5s",
      })}
    >
      <Typography sx={{ color: "text.secondary" }}>{title}</Typography>

      <Typography variant="h5" sx={{ fontWeight: "bold" }}>
        {value}
      </Typography>
    </Paper>
  );
}
