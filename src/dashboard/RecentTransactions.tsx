import { useEffect, useState } from "react";
import axios from "axios";
import {
  Paper,
  Typography,
  Box,
  Stack,
  Chip,
  Divider,
  useTheme,
} from "@mui/material";

type Transaction = {
  id: string;
  user: string;
  date: string;
  amount: number;
};

export default function RecentTransactions() {
  const theme = useTheme();
  const [data, setData] = useState<Transaction[]>([]);

  useEffect(() => {
    axios
      .get("http://localhost:3002/transactions")
      .then((res) => setData(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <Paper
      sx={{
        p: 2,
        borderRadius: 3,
        backgroundColor: theme.palette.background.paper,
        height: "100%",
      }}
    >
      <Typography variant="h6" fontWeight="bold" sx={{ mb: 2 }}>
        Recent Transactions
      </Typography>

      <Stack
        direction="row"
        justifyContent="space-between"
        sx={{ px: 1, mb: 1, opacity: 0.7 }}
      >
        <Typography variant="body2">ID</Typography>
        <Typography variant="body2">Date</Typography>
        <Typography variant="body2">Amount</Typography>
      </Stack>

      <Divider sx={{ mb: 1 }} />

      <Stack spacing={1}>
        {data.map((item) => (
          <Box
            key={item.id}
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              px: 1,
              py: 1,
              borderRadius: 2,
              "&:hover": { backgroundColor: theme.palette.action.hover },
            }}
          >
            <Box>
              <Typography fontWeight="bold">{item.id}</Typography>
              <Typography variant="body2" sx={{ opacity: 0.7 }}>
                {item.user}
              </Typography>
            </Box>

            <Typography variant="body2">{item.date}</Typography>

            <Chip
              label={`$${item.amount}`}
              size="small"
              sx={{
                backgroundColor: theme.palette.success.main,
                color: "#fff",
                fontWeight: "bold",
              }}
            />
          </Box>
        ))}
      </Stack>
    </Paper>
  );
}
