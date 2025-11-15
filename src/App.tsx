// src/App.tsx
import React, { useState } from "react";
import {
  Card,
  CardContent,
  Button,
  FormControlLabel,
  Checkbox,
  Divider,
  Box,
  ThemeProvider,
  createTheme,
} from "@mui/material";

const theme = createTheme({
  palette: {
    primary: {
      main: "#1976d2",
    },
  },
  typography: {
    fontFamily: "Montserrat, Arial, sans-serif",
  },
  components: {
    MuiFormControlLabel: {
      styleOverrides: {
        label: {
          color: "#1F2128",
          fontSize: "14px",
          lineHeight: "130%",
          fontFamily: "Montserrat, Arial, sans-serif",
        },
      },
    },
    MuiTypography: {
      styleOverrides: {
        root: {
          color: "#1F2128",
          fontSize: "14px",
          fontFamily: "Montserrat, Arial, sans-serif",
          lineHeight: "130%",
        },
      },
    },
  },
});

interface SelectedPages {
  all: boolean;
  page1: boolean;
  page2: boolean;
  page3: boolean;
  page4: boolean;
}

const App: React.FC = () => {
  const [selectedPages, setSelectedPages] = useState<SelectedPages>({
    all: false,
    page1: false,
    page2: false,
    page3: false,
    page4: false,
  });

  const handleAllPages = () => {
    const newValue = !selectedPages.all;
    setSelectedPages({
      all: newValue,
      page1: newValue,
      page2: newValue,
      page3: newValue,
      page4: newValue,
    });
  };

  const handlePageToggle = (page: keyof SelectedPages) => {
    const newSelectedPages = {
      ...selectedPages,
      [page]: !selectedPages[page],
    };

    const allPagesSelected =
      newSelectedPages.page1 &&
      newSelectedPages.page2 &&
      newSelectedPages.page3 &&
      newSelectedPages.page4;

    newSelectedPages.all = allPagesSelected;
    setSelectedPages(newSelectedPages);
  };

  return (
    <ThemeProvider theme={theme}>
      <Box
        sx={{
          minHeight: "120vh",
          display: "flex",
          alignItems: "start",
          justifyContent: "center",
          backgroundColor: "#f5f5f5",
          paddingTop: 13,
          fontFamily: "Montserrat",
        }}
      >
        <Card
          sx={{
            maxWidth: 400,
            width: "100%",
            boxShadow: 3,
            borderRadius: 2,
            fontFamily: "Montserrat",
          }}
        >
          <CardContent sx={{ padding: 3 }}>
            {/* All pages checkbox */}
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mb: 2,
              }}
            >
              <FormControlLabel
                control={
                  <Checkbox
                    checked={selectedPages.all}
                    onChange={handleAllPages}
                    icon={
                      <Box
                        sx={{
                          width: 24,
                          height: 24,
                          border: "2px solid #d0d0d0",
                          borderRadius: "6px",
                          backgroundColor: "#fff",
                        }}
                      />
                    }
                    checkedIcon={
                      <Box
                        sx={{
                          width: 24,
                          height: 24,
                          backgroundColor: "#1976d2",
                          border: "2px solid #1976d2",
                          borderRadius: "6px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 16 16"
                          fill="none"
                        >
                          <path
                            d="M13.3333 4L6 11.3333L2.66667 8"
                            stroke="white"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </Box>
                    }
                  />
                }
                label="All pages"
                labelPlacement="start"
                sx={{
                  margin: 0,
                  width: "100%",
                  justifyContent: "space-between",
                }}
              />
            </Box>

            <Divider sx={{ mb: 2 }} />

            {/* Individual page checkboxes */}
            {[1, 2, 3, 4].map((pageNum) => (
              <Box
                key={pageNum}
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  mb: 1.5,
                }}
              >
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={
                        selectedPages[`page${pageNum}` as keyof SelectedPages]
                      }
                      onChange={() =>
                        handlePageToggle(
                          `page${pageNum}` as keyof SelectedPages
                        )
                      }
                      icon={
                        <Box
                          sx={{
                            width: 24,
                            height: 24,
                            border: "2px solid #d0d0d0",
                            borderRadius: "6px",
                            backgroundColor: "#fff",
                          }}
                        />
                      }
                      checkedIcon={
                        <Box
                          sx={{
                            width: 24,
                            height: 24,
                            backgroundColor: "#1976d2",
                            border: "2px solid #1976d2",
                            borderRadius: "6px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 16 16"
                            fill="none"
                          >
                            <path
                              d="M13.3333 4L6 11.3333L2.66667 8"
                              stroke="white"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </Box>
                      }
                    />
                  }
                  label={`Page ${pageNum}`}
                  labelPlacement="start"
                  sx={{
                    margin: 0,
                    width: "100%",
                    justifyContent: "space-between",
                  }}
                />
              </Box>
            ))}

            <Divider sx={{ mb: 2 }} />

            {/* Done button */}
            <Button
              variant="contained"
              fullWidth
              sx={{
                backgroundColor: "#FFC107",
                color: "#000",
                textTransform: "none",
                fontSize: "16px",
                fontWeight: 500,
                padding: "12px",
                boxShadow: "none",
                fontFamily: "Montserrat",
                lineHeight: "130%",
                "&:hover": {
                  backgroundColor: "#FFB300",
                  boxShadow: "none",
                },
              }}
            >
              Done
            </Button>
          </CardContent>
        </Card>
      </Box>
    </ThemeProvider>
  );
};

export default App;
