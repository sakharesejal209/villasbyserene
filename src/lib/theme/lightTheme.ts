import {
  createTheme,
  outlinedInputClasses,
  responsiveFontSizes,
  Theme,
} from "@mui/material";

const commonColors = {
  secondary: "#fecc89",
  secondaryLight: "#FFDAA9",
  primary: "#044231",
  primaryLight: "#1d5546",
  sand: "#ffffff",
  white: "#faf9f8",
  black: "#242324",
  textPrimary: "#10162F",
  textSecondary: "rgba(16,22,47,0.6)",
  divider: "#cccccc",
  success: "#329868",
  error: "#EF5136",
  warning: "#EEB329",
  info: "#1DB8D7",
  border: "#A3ACB8",
  borderHover: "#8995A4",
  borderFocused: "#6F7D90",
  textBtnHover: "#FAFAFA",
  textBtnFocus: "#F2F2F2",
};

let lightTheme: Theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: commonColors.primary,
      light: commonColors.primaryLight,
      contrastText: commonColors.white,
      50: "rgba(4, 66, 49, 0.2)",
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
      "100": "#708F8F",
      "200": "#8AA3A3",
      "300": "#A4B7B7",
      "400": "#C0CDCD",
      "500": "#DAE1E1",
      "600": "#f1f4f4",
    },
    background: {
      default: commonColors.sand,
      paper: commonColors.white,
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
    MuiTextField: {
      styleOverrides: {
        root: {
          "& label.Mui-focused": {
            color: commonColors.borderFocused,
          },
          borderRadius: "4px",
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        notchedOutline: {
          borderColor: commonColors.border,
        },
        root: {
          [`& .${outlinedInputClasses.notchedOutline}`]: {
            borderColor: commonColors.border,
            // borderRadius: "4px",
          },
          [`&:hover .${outlinedInputClasses.notchedOutline}`]: {
            borderColor: commonColors.borderHover,
          },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: `${commonColors.borderFocused} !important`,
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
        //   "&:hover": {
        //     backgroundColor: "##BE996F",
        //     // backgroundColor: "#066048",
        //     boxShadow: "none",
        //   },
        //   "&:active": {
        //     boxShadow: "none",
        //     backgroundColor: "##DBC6AE",
        //     // backgroundColor: "#07785a",
        //   },
        // },
        // text: {
        //   "&:hover": {
        //     backgroundColor: commonColors.textBtnHover,
        //     boxShadow: "none",
        //   },
        //   "&:active": {
        //     boxShadow: "none",
        //     backgroundColor: commonColors.textBtnFocus,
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
          background: "#FAF8F5",
        },
      },
    },
    MuiTabs: {
      styleOverrides: {
        indicator: {
          backgroundColor: commonColors.white,
          height: 4,
          borderRadius: 2,
          borderRight: `2px solid ${commonColors.primary}`,
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        standardSuccess: {
          backgroundColor: "#dff0d8",
        },
        standardError: {
          backgroundColor: "#f8d7da",
        },
      },
    },
    MuiAccordion: {
      styleOverrides: {
        root: {
          borderRadius: 0,
          border: `1px solid ${commonColors.border}`,
          boxShadow: "none",
        },
      },
    },
  },
});

lightTheme = responsiveFontSizes(lightTheme);

export default lightTheme;
