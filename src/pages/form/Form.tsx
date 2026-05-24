import { useForm, type SubmitHandler } from "react-hook-form";
import { useState } from "react";
import { Box } from "@mui/material";
import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import Button from "@mui/material/Button";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import type { SnackbarCloseReason } from "@mui/material/Snackbar";
import PageHeader from "../../PageHeader";

type Inputs = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  role: string;
};

export default function Form() {
  const [open, setOpen] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<Inputs>({
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      address: "",
      city: "",
      role: "user",
    },
  });

  const roles = [
    { value: "admin", label: "Admin" },
    { value: "user", label: "User" },
    { value: "manager", label: "Manager" },
  ];

  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    console.log(data);

    try {
      const res = await fetch("http://localhost:3001/team", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      console.log("STATUS:", res.status);

      if (!res.ok) {
        console.log("NOT OK RESPONSE");
        return;
      }

      const result = await res.json();
      console.log("SUCCESS:", result);

      setOpen(true);
      reset();
    } catch (error) {
      console.log("ERROR:", error);
    }
  };

  const onError = (errs: unknown) => {
    console.log("FORM ERRORS", errs);
  };

  const handleClose = (
    event?: React.SyntheticEvent | Event,
    reason?: SnackbarCloseReason,
  ) => {
    if (reason === "clickaway") return;
    setOpen(false);
  };

  return (
    <div className="h-800px w-full">
      {/* TITLE */}
      <PageHeader title="FORM" subtitle="Create new team member profile" />
      <Box
        component="form"
        onSubmit={handleSubmit(onSubmit, onError)}
        sx={{ display: "flex", flexDirection: "column", gap: 2, p: 2 }}
      >
        {/* First + Last */}
        <Box sx={{ display: "flex", gap: 2 }}>
          <TextField
            label="First Name"
            variant="filled"
            fullWidth
            {...register("firstName", { required: "First name is required" })}
            error={!!errors.firstName}
            helperText={errors.firstName?.message}
          />
          <TextField
            label="Last Name"
            variant="filled"
            fullWidth
            {...register("lastName", { required: "Last name is required" })}
            error={!!errors.lastName}
            helperText={errors.lastName?.message}
          />
        </Box>

        <TextField
          label="Email"
          variant="filled"
          fullWidth
          {...register("email", { required: "Email is required" })}
          error={!!errors.email}
          helperText={errors.email?.message}
        />

        <TextField
          label="Phone"
          variant="filled"
          fullWidth
          {...register("phone")}
        />

        <TextField
          label="Address"
          variant="filled"
          fullWidth
          {...register("address")}
        />

        <TextField
          label="City"
          variant="filled"
          fullWidth
          {...register("city")}
        />

        {/* Role */}
        <TextField
          select
          label="Select Role"
          defaultValue="user"
          variant="filled"
          fullWidth
          {...register("role")}
        >
          {roles.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </TextField>

        <Box sx={{ textAlign: "right" }}>
          <Button type="submit" variant="contained">
            Create New User
          </Button>
        </Box>
      </Box>

      <Snackbar
        open={open}
        autoHideDuration={3000}
        onClose={handleClose}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert
          onClose={handleClose}
          severity="success"
          variant="filled"
          sx={{ width: "100%" }}
        >
          User created successfully 🎉
        </Alert>
      </Snackbar>
    </div>
  );
}
