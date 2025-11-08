import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { BrowserRouter } from 'react-router-dom'
import { createTheme, ThemeProvider } from '@mui/material'

const muiTheme = createTheme({
  // palette: {
  //   primary: {
  //     main: "#158CD1",
  //   }
  // },
  components: {
    // MuiInputBase: {
    //   styleOverrides: {
    //     root: {
    //       fontSize: ".9rem"
    //     }
    //   }
    // },
    // MuiInputLabel: {
    //   styleOverrides: {
    //     root: {
    //       fontSize: ".9rem"
    //     }
    //   }
    // },
    MuiTab: {
      styleOverrides: {
        root: {
          textTransform: "none",
          color: "#fff5"
        }
      }
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none"
        }
      }
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          '& .MuiTouchRipple-root .MuiTouchRipple-child': {
            backgroundColor: 'rgba(255, 255, 255, 0.3)',
          },
        },
      },
    },
  }
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <ThemeProvider theme={muiTheme}>
        <App />
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>,
)
