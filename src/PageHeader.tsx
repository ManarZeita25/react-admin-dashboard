import { Box, Typography } from "@mui/material";

type PageHeaderProps = {
  title: string;
  subtitle?: string;
};

export default function PageHeader({ title, subtitle }: PageHeaderProps) {
  return (
    <Box sx={{ mb: 4 }}>
      <Typography variant="h4" fontWeight={700} sx={{ color: "primary.main" }}>
        {title}
      </Typography>

      {subtitle && (
        <Typography variant="body1" sx={{ color: "text.secondary" }}>
          {subtitle}
        </Typography>
      )}
    </Box>
  );
}
