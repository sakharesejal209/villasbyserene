import {
  createTheme,
  outlinedInputClasses,
  responsiveFontSizes,
  Theme,
} from "@mui/material";

const commonColors = {
  primary: "#fecc89",
  primaryLight: "#E5BC88",
  secondary: "#044231",
  secondaryLight: "#1d5546",
  sand: "#2a2a28;",
  white: "#faf9f8",
  black: "#242324",
  textPrimary: "#ffffff",
  textSecondary: "#d4d4d4",
  divider: "#444444",
  success: "#3CB37B",
  error: "#f2a394",
  warning: "#f2d48e",
  info: "#8ad5ea",
  border: "#E0E3E7",
  borderHover: "#B2BAC2",
  borderFocused: "#7e8c9a",
  textBtnHover: "#25282E",
  textBtnFocus: "#1C1F24",
};

let darkTheme: Theme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: commonColors.primary,
      light: commonColors.primaryLight,
      contrastText: commonColors.black,
      50: "rgba(9, 154, 115, 0.1)",
    },
    secondary: {
      main: commonColors.secondary,
      light: commonColors.secondaryLight,
    },
    warning: {
      main: commonColors.warning,
    },
    error: {
      main: commonColors.error,
    },
    success: {
      main: commonColors.success,
    },
    info: {
      main: commonColors.info,
    },
    grey: {
      "100": "#666B69",
      "200": "#585959",
      "300": "#393b3a",
    },
    background: {
      default: commonColors.sand,
      paper: commonColors.black,
    },
    text: {
      primary: commonColors.textPrimary,
      secondary: commonColors.textSecondary,
    },
    divider: commonColors.divider,
  },
  shape: {
    borderRadius: 12,
  },
  typography: {
    // fontSize: 13,
    fontFamily: "var(--font-montserrat), serif !important",
    button: { textTransform: "none" },
    h1: {
      fontWeight: "700",
      fontFamily: "var(--font-eb-garamond), serif",
      fontSize: "3.5rem", // ← add
    },
    h2: {
      fontWeight: "600",
      fontFamily: "var(--font-eb-garamond), serif",
      fontSize: "2.75rem", // ← add
    },
    h3: {
      fontWeight: "600",
      fontFamily: "var(--font-eb-garamond), serif",
      fontSize: "2.25rem", // ← add
    },
    h4: {
      fontWeight: "500",
      fontFamily: "var(--font-eb-garamond), serif",
      fontSize: "1.75rem", // ← add
    },
    h5: {
      fontWeight: "500",
      fontFamily: "var(--font-eb-garamond), serif",
      fontSize: "1.375rem", // ← add
    },
    h6: {
      fontWeight: "500",
      fontFamily: "var(--font-eb-garamond), serif",
      fontSize: "1.125rem", // ← add
    },
    body1: { fontSize: "0.875rem" },
    body2: { fontSize: "0.75rem" },
  },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: "#161A1D",
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          "& label.Mui-focused": {
            color: commonColors.white,
          },
          borderRadius: "4px",
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        notchedOutline: {
          borderColor: commonColors.border,
          // borderRadius: "4px",
        },
        root: {
          "& fieldset": {
            borderColor: "#E0E3E7",
          },
          "&:hover fieldset": {
            borderColor: "#B2BAC2",
          },
          "&.Mui-focused fieldset": {
            borderColor: "#6F7E8C",
          },
          [`&:hover .${outlinedInputClasses.notchedOutline}`]: {
            borderColor: commonColors.borderHover,
          },
          [`&.Mui-focused .${outlinedInputClasses.notchedOutline}`]: {
            borderColor: commonColors.borderFocused,
          },
        },
      },
    },
    MuiButton: {
      defaultProps: {
        disableRipple: true,
      },
      styleOverrides: {
        root: {
          borderRadius: 8,
          boxShadow: "none",
          transition: "all 0.1s ease-in-out",
          "&:focus": {
            boxShadow: "none",
          },
        },
        // contained: {
        //   // color: "#fff",
        //   "&:hover": {
        //     backgroundColor: "#FAD098",
        //     boxShadow: "none",
        //   },
        //   "&:active": {
        //     boxShadow: "none",
        //     backgroundColor: "#F8B763",
        //   },
        // },
        // text: {
        //   "&:hover": {
        //     backgroundColor: "#FAD098",
        //     boxShadow: "none",
        //   },
        //   "&:active": {
        //     boxShadow: "none",
        //     backgroundColor: "#F8B763",
        //   },
        // },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 15,
          // border: `1px solid ${commonColors.border}`,
          // boxShadow: "none",
          background: '#3A3A3B'
        },
      },
    },
    MuiTabs: {
      styleOverrides: {
        indicator: {
          backgroundColor: commonColors.black,
          height: 4,
          borderRadius: 2,
          borderRight: `2px solid ${commonColors.primary}`,
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        standardSuccess: {
          backgroundColor: "#2e7d32",
        },
        standardError: {
          backgroundColor: "#c62828",
        },
      },
    },
  },
});

darkTheme = responsiveFontSizes(darkTheme);

export default darkTheme;
