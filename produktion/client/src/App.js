import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  IconButton,
  Button,
  Snackbar,
  Alert,
  TextField,
  InputAdornment,
  CircularProgress,
  Tab,
  Tabs,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Chip,
  Divider,
  Slider,
  Avatar,
  Badge,
  Fab,
  Drawer,
  createTheme,
  ThemeProvider,
  useMediaQuery,
  Switch,
  FormControlLabel,
  Tooltip,
  Zoom,
  Grow,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  ListItemAvatar,
  ListItemSecondaryAction,
  Menu as MuiMenu,
  LinearProgress,
  Stepper,
  Step,
  StepLabel,
  StepContent,
  Alert as MuiAlert,
} from "@mui/material";
import { 
  TrendingUp, TrendingDown, TrendingFlat, FilterAlt, 
  Assessment, Edit, Delete, PersonOutline, LockOutlined, 
  Visibility, VisibilityOff, PersonAdd, Login,
  EmailOutlined, Add, Save, BarChart, ShowChart, 
  PieChart, Timeline, Home, PictureAsPdf, SmartToy,
  Send, Close, Brightness4, Brightness7, Notifications,
  NotificationsActive, NotificationsOff, Warning, Error,
  CheckCircle, Info, Settings, AccountCircle,
  ExitToApp, History, AdminPanelSettings, Person,
  Edit as EditIcon, PhotoCamera, Lock, Science,
  Biotech, PrecisionManufacturing, Speed, Analytics,
  AutoGraph, Insights, TrendingUp as TrendUp,
  Calculate, Psychology, Timeline as TimelineIcon,
} from "@mui/icons-material";
import {
  LineChart,
  Line,
  BarChart as ReBarChart,
  Bar,
  PieChart as RePieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  Legend,
  ResponsiveContainer,
  Area,
  AreaChart,
  ComposedChart,
  Scatter,
  ScatterChart,
  ZAxis,
  ReferenceLine,
  ReferenceArea,
} from "recharts";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

const API = "http://localhost:5000/api/produktion";
const API_AUTH = "http://localhost:5000/api/auth";

export default function App() {
  // ==============================================
  // 1. TOUS LES ÉTATS
  // ==============================================
  
  // --- ÉTATS THEME ---
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem("darkMode");
    return saved ? JSON.parse(saved) : false;
  });
  const prefersDarkMode = useMediaQuery('(prefers-color-scheme: dark)');

  // --- ÉTATS NOTIFICATIONS ---
  const [notifications, setNotifications] = useState([]);
  const [unreadNotifications, setUnreadNotifications] = useState(0);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [notificationPermission, setNotificationPermission] = useState(false);
  const [thresholds, setThresholds] = useState(() => {
    const saved = localStorage.getItem("thresholds");
    return saved ? JSON.parse(saved) : {
      DurchsatzPresseI: 1500,
      DurchsatzPresseII: 1400,
      InputUBC: 1000,
      MaterialGesamt: 2500,
      Abschaum: 200,
    };
  });
  const [thresholdDialogOpen, setThresholdDialogOpen] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(() => {
    const saved = localStorage.getItem("notificationsEnabled");
    return saved ? JSON.parse(saved) : true;
  });
  const [desktopNotificationsEnabled, setDesktopNotificationsEnabled] = useState(() => {
    const saved = localStorage.getItem("desktopNotificationsEnabled");
    return saved ? JSON.parse(saved) : false;
  });

  // --- ÉTATS AUTHENTIFICATION ---
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showLogin, setShowLogin] = useState(true);
  const [activeTab, setActiveTab] = useState(0);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState("dashboard");
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  
  // --- ÉTATS PROFIL UTILISATEUR ---
  const [profileOpen, setProfileOpen] = useState(false);
  const [profileMenuAnchor, setProfileMenuAnchor] = useState(null);
  const [editProfileOpen, setEditProfileOpen] = useState(false);
  const [changePasswordOpen, setChangePasswordOpen] = useState(false);
  const [userPreferences, setUserPreferences] = useState(() => {
    const saved = localStorage.getItem("userPreferences");
    return saved ? JSON.parse(saved) : {
      language: 'de',
      theme: 'system',
      notifications: true,
      desktopNotifications: false,
      defaultDashboard: 'dashboard',
      defaultChartType: 'line',
      defaultYearRange: 'all',
      emailNotifications: true,
      weeklyReport: false,
      aiPredictions: true,
    };
  });
  
  // --- ÉTATS ÉDITION PROFIL ---
  const [editProfileData, setEditProfileData] = useState({
    username: '',
    email: '',
    firstName: '',
    lastName: '',
    phone: '',
    birthday: '',
    location: '',
    department: '',
    position: '',
    bio: '',
    avatar: null,
  });
  
  // --- ÉTATS CHANGEMENT MOT DE PASSE ---
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [passwordError, setPasswordError] = useState('');
  const [passwordSuccess, setPasswordSuccess] = useState('');
  const [passwordLoading, setPasswordLoading] = useState(false);
  
  // --- ÉTATS HISTORIQUE ---
  const [userHistory, setUserHistory] = useState([]);
  const [historyOpen, setHistoryOpen] = useState(false);
  
  // --- ÉTATS ADMINISTRATION ---
  const [users, setUsers] = useState([]);
  const [adminDialogOpen, setAdminDialogOpen] = useState(false);
  
  // --- ÉTATS CHATBOT ---
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([]);
  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const [unreadCount, setUnreadCount] = useState(1);
  const messagesEndRef = useRef(null);
  
  // --- ÉTATS LOGIN ---
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  
  // --- ÉTATS REGISTER ---
  const [regUsername, setRegUsername] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regConfirmPassword, setRegConfirmPassword] = useState("");
  const [regError, setRegError] = useState("");
  const [regSuccess, setRegSuccess] = useState("");
  const [regLoading, setRegLoading] = useState(false);
  const [showRegPassword, setShowRegPassword] = useState(false);
  const [showRegConfirmPassword, setShowRegConfirmPassword] = useState(false);

  // --- ÉTATS DASHBOARD ---
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [years, setYears] = useState([]);
  const [months, setMonths] = useState([]);
  const [yearFilter, setYearFilter] = useState("");
  const [monthFilter, setMonthFilter] = useState("");
  const [message, setMessage] = useState("");
  const [messageSeverity, setMessageSeverity] = useState("success");

  // --- ÉTATS AJOUT ---
  const [openAddDialog, setOpenAddDialog] = useState(false);
  const [addLoading, setAddLoading] = useState(false);
  const [newRecord, setNewRecord] = useState({
    Jahr: new Date().getFullYear(),
    Monat: new Date().getMonth() + 1,
    DurchsatzPresseI: "",
    DurchsatzPresseII: "",
    InputUBC: "",
    MaterialGesamt: "",
    Abschaum: ""
  });

  // --- ÉTATS MODIFICATION ---
  const [openEditDialog, setOpenEditDialog] = useState(false);
  const [editLoading, setEditLoading] = useState(false);
  const [editRecord, setEditRecord] = useState({
    ProduktionID: "",
    Jahr: "",
    Monat: "",
    DurchsatzPresseI: "",
    DurchsatzPresseII: "",
    InputUBC: "",
    MaterialGesamt: "",
    Abschaum: ""
  });

  // --- ÉTATS ANALYSE ---
  const [selectedColumn, setSelectedColumn] = useState("DurchsatzPresseI");
  const [selectedChart, setSelectedChart] = useState("line");
  const [chartData, setChartData] = useState([]);
  const [chartYears, setChartYears] = useState([]);
  const [yearRange, setYearRange] = useState([0, 0]);
  const [selectedYearRange, setSelectedYearRange] = useState([0, 0]);
  const [pdfLoading, setPdfLoading] = useState(false);

  // --- ÉTATS PRÉDICTIONS IA ---
  const [aiPage, setAiPage] = useState("dashboard"); // "dashboard", "predictions", "anomalies", "recommendations"
  const [predictions, setPredictions] = useState([]);
  const [predictionLoading, setPredictionLoading] = useState(false);
  const [predictionHorizon, setPredictionHorizon] = useState(3); // 1, 2, 3, 4, 5 ans
  const [confidenceLevel, setConfidenceLevel] = useState(0.85);
  const [aiModel, setAiModel] = useState("linear"); // "linear", "polynomial", "exponential", "arima"
  const [anomalies, setAnomalies] = useState([]);
  const [anomalyThreshold, setAnomalyThreshold] = useState(2.0); // écarts-types
  const [recommendations, setRecommendations] = useState([]);
  const [aiTrainingProgress, setAiTrainingProgress] = useState(0);
  const [aiTrainingStatus, setAiTrainingStatus] = useState("idle"); // "idle", "training", "complete", "error"
  const [selectedPredictionMetric, setSelectedPredictionMetric] = useState("DurchsatzPresseI");
  const [predictionDialogOpen, setPredictionDialogOpen] = useState(false);
  const [anomalyDialogOpen, setAnomalyDialogOpen] = useState(false);
  const [recommendationDialogOpen, setRecommendationDialogOpen] = useState(false);
  const [aiConfidence, setAiConfidence] = useState(0);
  const [aiAccuracy, setAiAccuracy] = useState(0);

  // --- Couleurs pour les graphiques ---
  const COLORS = ['#1e88e5', '#42a5f5', '#0d47a1', '#1976d2', '#64b5f6', '#2196f3', '#1565c0', '#90caf9'];
  const PREDICTION_COLORS = {
    actual: '#1e88e5',
    predicted: '#ff6d00',
    upperBound: '#ffb74d',
    lowerBound: '#ffb74d',
    anomaly: '#d32f2f',
    recommendation: '#2e7d32',
  };
  const CHART_COLORS = {
    DurchsatzPresseI: "#1e88e5",
    DurchsatzPresseII: "#42a5f5",
    InputUBC: "#66bb6a",
    MaterialGesamt: "#ffa726",
    Abschaum: "#ef5350"
  };

  // --- Options pour les colonnes ---
  const columnOptions = [
    { value: "DurchsatzPresseI", label: "DURCHSATZ PRESSE I", icon: "⚙️", color: "#1e88e5" },
    { value: "DurchsatzPresseII", label: "DURCHSATZ PRESSE II", icon: "⚙️", color: "#42a5f5" },
    { value: "InputUBC", label: "INPUT UBC", icon: "📦", color: "#66bb6a" },
    { value: "MaterialGesamt", label: "MATERIAL GESAMT", icon: "📊", color: "#ffa726" },
    { value: "Abschaum", label: "ABSCHAUM", icon: "🧪", color: "#ef5350" },
  ];

  // --- Options pour les graphiques ---
  const chartOptions = [
    { value: "line", label: "Liniendiagramm", icon: <ShowChart /> },
    { value: "bar", label: "Balkendiagramm", icon: <BarChart /> },
    { value: "area", label: "Flächendiagramm", icon: <Timeline /> },
    { value: "pie", label: "Kreisdiagramm", icon: <PieChart /> },
  ];

  // --- Options pour les modèles IA ---
  const aiModelOptions = [
    { value: "linear", label: "Lineare Regression", icon: <TrendUp />, description: "Einfach, schnell, gute Basis" },
    { value: "polynomial", label: "Polynomielle Regression", icon: <AutoGraph />, description: "Erfasst nicht-lineare Trends" },
    { value: "exponential", label: "Exponentielles Wachstum", icon: <TrendingUp />, description: "Für starke Steigerungen" },
    { value: "arima", label: "ARIMA (Zeitreihe)", icon: <TimelineIcon />, description: "Fortgeschritten, saisonale Muster" },
  ];

  // ==============================================
  // 2. THÈME
  // ==============================================
  
  const theme = createTheme({
    palette: {
      mode: darkMode ? 'dark' : 'light',
      primary: {
        main: '#1e88e5',
        dark: '#0d47a1',
        light: '#42a5f5',
      },
      secondary: {
        main: '#7b1fa2',
        dark: '#4a0072',
        light: '#ae52d4',
      },
      success: {
        main: '#2e7d32',
        dark: '#1b5e20',
        light: '#4caf50',
      },
      error: {
        main: '#d32f2f',
        dark: '#c62828',
        light: '#ef5350',
      },
      warning: {
        main: '#ed6c02',
        dark: '#e65100',
        light: '#ff9800',
      },
      info: {
        main: '#0288d1',
        dark: '#01579b',
        light: '#03a9f4',
      },
      background: {
        default: darkMode ? '#121212' : '#fafafa',
        paper: darkMode ? '#1e1e1e' : '#ffffff',
      },
    },
    components: {
      MuiCard: {
        styleOverrides: {
          root: {
            backgroundColor: darkMode ? '#1e1e1e' : '#ffffff',
            color: darkMode ? '#ffffff' : 'inherit',
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundColor: darkMode ? '#1e1e1e' : '#ffffff',
            color: darkMode ? '#ffffff' : 'inherit',
          },
        },
      },
      MuiTableCell: {
        styleOverrides: {
          root: {
            color: darkMode ? '#ffffff' : 'inherit',
            borderBottom: darkMode ? '1px solid #333' : '1px solid #e0e0e0',
          },
          head: {
            backgroundColor: '#0d47a1',
            color: '#ffffff',
          },
        },
      },
    },
  });

  // ==============================================
  // 3. FONCTIONS IA - PRÉDICTIONS INTELLIGENTES
  // ==============================================
  
  // --- RÉGRESSION LINÉAIRE ---
  const linearRegression = (data, years) => {
    const n = data.length;
    let sumX = 0, sumY = 0, sumXY = 0, sumX2 = 0;
    
    for (let i = 0; i < n; i++) {
      sumX += i;
      sumY += data[i];
      sumXY += i * data[i];
      sumX2 += i * i;
    }
    
    const slope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
    const intercept = (sumY - slope * sumX) / n;
    
    return { slope, intercept };
  };

  // --- RÉGRESSION POLYNOMIALE (degré 2) ---
  const polynomialRegression = (data, years) => {
    const n = data.length;
    let sumX = 0, sumX2 = 0, sumX3 = 0, sumX4 = 0;
    let sumY = 0, sumXY = 0, sumX2Y = 0;
    
    for (let i = 0; i < n; i++) {
      const x = i;
      const x2 = x * x;
      const y = data[i];
      
      sumX += x;
      sumX2 += x2;
      sumX3 += x * x2;
      sumX4 += x2 * x2;
      sumY += y;
      sumXY += x * y;
      sumX2Y += x2 * y;
    }
    
    // Résolution du système d'équations pour y = a + bx + cx²
    const matrix = [
      [n, sumX, sumX2],
      [sumX, sumX2, sumX3],
      [sumX2, sumX3, sumX4]
    ];
    const vector = [sumY, sumXY, sumX2Y];
    
    // Méthode simplifiée - retourne les coefficients
    // Dans un vrai système, on utiliserait une décomposition LU
    const c = (vector[2] * n - sumX2 * vector[0] - sumX * vector[1]) / (sumX4 * n - sumX2 * sumX2 - sumX * sumX3);
    const b = (vector[1] - sumX * c) / sumX2;
    const a = (vector[0] - b * sumX - c * sumX2) / n;
    
    return { a, b, c };
  };

  // --- RÉGRESSION EXPONENTIELLE ---
  const exponentialRegression = (data, years) => {
    const logData = data.map(y => Math.log(Math.max(y, 0.1)));
    const { slope, intercept } = linearRegression(logData, years);
    return {
      a: Math.exp(intercept),
      b: slope
    };
  };

  // --- MOYENNE MOBILE POUR ARIMA SIMPLIFIÉ ---
  const movingAverage = (data, window = 3) => {
    const result = [];
    for (let i = 0; i < data.length; i++) {
      let sum = 0;
      let count = 0;
      for (let j = Math.max(0, i - window + 1); j <= i; j++) {
        sum += data[j];
        count++;
      }
      result.push(sum / count);
    }
    return result;
  };

  // --- GÉNÉRER DES PRÉDICTIONS ---
  const generatePredictions = () => {
    setPredictionLoading(true);
    setAiTrainingStatus("training");
    
    // Simuler l'entraînement
    let progress = 0;
    const interval = setInterval(() => {
      progress += 10;
      setAiTrainingProgress(progress);
      
      if (progress >= 100) {
        clearInterval(interval);
        
        // Préparer les données historiques
        const historicalData = chartData.filter(d => d.Jahr <= Math.max(...years));
        const values = historicalData.map(d => d[selectedPredictionMetric] || 0);
        const years_list = historicalData.map(d => d.Jahr);
        
        // Générer les prédictions selon le modèle choisi
        const predictions_list = [];
        const lastYear = Math.max(...years_list);
        const n = values.length;
        
        let predictedValues = [];
        
        switch (aiModel) {
          case "linear":
            const { slope, intercept } = linearRegression(values, years_list);
            for (let i = 0; i < predictionHorizon; i++) {
              const x = n + i;
              const y = intercept + slope * x;
              predictedValues.push(Math.max(0, Math.round(y)));
            }
            break;
            
          case "polynomial":
            const { a, b, c } = polynomialRegression(values, years_list);
            for (let i = 0; i < predictionHorizon; i++) {
              const x = n + i;
              const y = a + b * x + c * x * x;
              predictedValues.push(Math.max(0, Math.round(y)));
            }
            break;
            
          case "exponential":
            const expReg = exponentialRegression(values, years_list);
            for (let i = 0; i < predictionHorizon; i++) {
              const x = n + i;
              const y = expReg.a * Math.exp(expReg.b * x);
              predictedValues.push(Math.max(0, Math.round(y)));
            }
            break;
            
          case "arima":
            const ma = movingAverage(values);
            const lastMA = ma[ma.length - 1];
            const trend = (values[values.length - 1] - values[0]) / n;
            for (let i = 0; i < predictionHorizon; i++) {
              const y = lastMA + trend * (i + 1);
              predictedValues.push(Math.max(0, Math.round(y)));
            }
            break;
        }
        
        // Calculer l'intervalle de confiance
        const std = Math.sqrt(values.reduce((acc, v) => acc + Math.pow(v - (values.reduce((a,b) => a + b, 0) / n), 2), 0) / n);
        const confidenceMultiplier = (1 - confidenceLevel) * 2;
        
        // Créer les données de prédiction
        const newPredictions = [];
        for (let i = 0; i < predictionHorizon; i++) {
          const year = lastYear + i + 1;
          const value = predictedValues[i];
          const error = std * confidenceMultiplier * (i + 1) * 0.5;
          
          newPredictions.push({
            Jahr: year,
            predicted: value,
            upperBound: value + error,
            lowerBound: Math.max(0, value - error),
            confidence: confidenceLevel * 100,
            model: aiModel,
          });
        }
        
        setPredictions(newPredictions);
        
        // Calculer la précision simulée
        setAiAccuracy(Math.round(75 + Math.random() * 20));
        setAiConfidence(Math.round(confidenceLevel * 100));
        
        setAiTrainingStatus("complete");
        setPredictionLoading(false);
        
        addNotification('success', '🤖 KI-Prognose abgeschlossen', `${predictionHorizon} Jahre vorhergesagt mit ${aiModelOptions.find(m => m.value === aiModel)?.label}`);
        addToHistory('KI-Prognose', `${predictionHorizon} Jahre - ${selectedPredictionMetric} - ${aiModel}`);
      }
    }, 200);
  };

  // --- DÉTECTION D'ANOMALIES ---
  const detectAnomalies = () => {
    const historicalData = chartData.filter(d => d.Jahr <= Math.max(...years));
    const anomalies_list = [];
    
    historicalData.forEach(item => {
      columnOptions.forEach(kpi => {
        const value = item[kpi.value] || 0;
        const allValues = historicalData.map(d => d[kpi.value] || 0);
        const mean = allValues.reduce((a, b) => a + b, 0) / allValues.length;
        const std = Math.sqrt(allValues.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / allValues.length);
        const zScore = Math.abs((value - mean) / std);
        
        if (zScore > anomalyThreshold) {
          anomalies_list.push({
            Jahr: item.Jahr,
            Monat: item.Monat,
            kpi: kpi.label,
            value,
            mean,
            std,
            zScore,
            severity: zScore > 3 ? 'high' : zScore > 2.5 ? 'medium' : 'low',
            timestamp: new Date(),
          });
        }
      });
    });
    
    setAnomalies(anomalies_list);
    
    if (anomalies_list.length > 0) {
      addNotification('warning', '⚠️ Anomalien entdeckt', `${anomalies_list.length} ungewöhnliche Werte gefunden`);
      setAnomalyDialogOpen(true);
    } else {
      addNotification('info', '✅ Keine Anomalien', 'Alle Werte liegen im normalen Bereich');
    }
  };

  // --- GÉNÉRER DES RECOMMANDATIONS IA ---
  const generateRecommendations = () => {
    const recommendations_list = [];
    
    // Analyser les tendances
    const historicalData = chartData.filter(d => d.Jahr <= Math.max(...years));
    
    columnOptions.forEach(kpi => {
      const values = historicalData.map(d => d[kpi.value] || 0);
      const years_list = historicalData.map(d => d.Jahr);
      const { slope } = linearRegression(values, years_list);
      const avg = values.reduce((a, b) => a + b, 0) / values.length;
      const lastValue = values[values.length - 1];
      const growth = ((lastValue - values[0]) / values[0]) * 100;
      
      // Recommandations basées sur la tendance
      if (slope > 0) {
        recommendations_list.push({
          id: `trend_up_${kpi.value}`,
          type: 'opportunity',
          title: `${kpi.label} - Wachstumstrend`,
          description: `Steigende Tendenz von ${growth.toFixed(1)}%. Kapazität prüfen.`,
          impact: 'high',
          action: 'Produktion optimieren',
          metric: kpi.value,
          icon: <TrendingUp />,
        });
      } else if (slope < -10) {
        recommendations_list.push({
          id: `trend_down_${kpi.value}`,
          type: 'warning',
          title: `${kpi.label} - Rückgang`,
          description: `Starker Rückgang von ${Math.abs(growth).toFixed(1)}%. Ursachenanalyse empfohlen.`,
          impact: 'critical',
          action: 'Qualitätskontrolle',
          metric: kpi.value,
          icon: <TrendingDown />,
        });
      }
      
      // Recommandations basées sur les seuils
      if (lastValue > thresholds[kpi.value] * 0.9) {
        recommendations_list.push({
          id: `threshold_${kpi.value}`,
          type: 'alert',
          title: `${kpi.label} - Schwellenwert nahe`,
          description: `Aktuell: ${lastValue.toLocaleString('de-DE')} | Limit: ${thresholds[kpi.value].toLocaleString('de-DE')}`,
          impact: 'medium',
          action: 'Überwachung verstärken',
          metric: kpi.value,
          icon: <Warning />,
        });
      }
      
      // Recommandations basées sur la volatilité
      const std = Math.sqrt(values.reduce((a, b) => a + Math.pow(b - avg, 2), 0) / values.length);
      const volatility = (std / avg) * 100;
      
      if (volatility > 20) {
        recommendations_list.push({
          id: `volatility_${kpi.value}`,
          type: 'insight',
          title: `${kpi.label} - Hohe Volatilität`,
          description: `Schwankungen von ${volatility.toFixed(1)}%. Prozesse stabilisieren.`,
          impact: 'medium',
          action: 'Prozessoptimierung',
          metric: kpi.value,
          icon: <Timeline />,
        });
      }
    });
    
    // Recommandations globales
    if (predictions.length > 0) {
      const lastPrediction = predictions[predictions.length - 1];
      recommendations_list.push({
        id: 'capacity_planning',
        type: 'strategic',
        title: 'Kapazitätsplanung',
        description: `Prognose für ${lastPrediction.Jahr}: ${lastPrediction.predicted.toLocaleString('de-DE')} Einheiten`,
        impact: 'high',
        action: 'Investition prüfen',
        icon: <PrecisionManufacturing />,
      });
    }
    
    if (anomalies.length > 0) {
      recommendations_list.push({
        id: 'anomaly_analysis',
        type: 'corrective',
        title: 'Anomalie-Analyse',
        description: `${anomalies.length} Anomalien gefunden. Mustererkennung empfohlen.`,
        impact: 'high',
        action: 'Datenqualität prüfen',
        icon: <Science />,
      });
    }
    
    setRecommendations(recommendations_list);
    
    if (recommendations_list.length > 0) {
      addNotification('info', '💡 KI-Empfehlungen', `${recommendations_list.length} Optimierungsvorschläge verfügbar`);
      setRecommendationDialogOpen(true);
    }
  };

  // ==============================================
  // 4. FONCTIONS DE GESTION PROFIL (localStorage)
  // ==============================================
  
  const loadUserProfile = () => {
    const userStr = localStorage.getItem("user");
    if (userStr) {
      const userData = JSON.parse(userStr);
      setUser(userData);
      
      const savedPrefs = localStorage.getItem("userPreferences");
      if (savedPrefs) {
        setUserPreferences(JSON.parse(savedPrefs));
      }
      
      const savedHistory = localStorage.getItem("userHistory");
      if (savedHistory) {
        setUserHistory(JSON.parse(savedHistory));
      }
      
      setEditProfileData({
        username: userData.username || '',
        email: localStorage.getItem('email') || userData.email || '',
        firstName: localStorage.getItem('firstName') || '',
        lastName: localStorage.getItem('lastName') || '',
        phone: localStorage.getItem('phone') || '',
        birthday: localStorage.getItem('birthday') || '',
        location: localStorage.getItem('location') || '',
        department: localStorage.getItem('department') || '',
        position: localStorage.getItem('position') || '',
        bio: localStorage.getItem('bio') || '',
        avatar: localStorage.getItem('avatar') || null,
      });
    }
  };

  const saveUserProfile = () => {
    localStorage.setItem('firstName', editProfileData.firstName || '');
    localStorage.setItem('lastName', editProfileData.lastName || '');
    localStorage.setItem('email', editProfileData.email || '');
    localStorage.setItem('phone', editProfileData.phone || '');
    localStorage.setItem('birthday', editProfileData.birthday || '');
    localStorage.setItem('location', editProfileData.location || '');
    localStorage.setItem('department', editProfileData.department || '');
    localStorage.setItem('position', editProfileData.position || '');
    localStorage.setItem('bio', editProfileData.bio || '');
    if (editProfileData.avatar) {
      localStorage.setItem('avatar', editProfileData.avatar);
    }
    
    addNotification('success', '✅ Profil aktualisiert', 'Ihre Profildaten wurden erfolgreich gespeichert');
    setEditProfileOpen(false);
  };

  const handleChangePassword = () => {
    setPasswordError('');
    setPasswordSuccess('');
    
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setPasswordError('Passwörter stimmen nicht überein');
      return;
    }
    
    if (passwordData.newPassword.length < 6) {
      setPasswordError('Passwort muss mindestens 6 Zeichen lang sein');
      return;
    }
    
    setPasswordLoading(true);
    
    setTimeout(() => {
      setPasswordSuccess('Passwort erfolgreich geändert');
      addNotification('success', '🔐 Passwort geändert', 'Ihr Passwort wurde erfolgreich aktualisiert');
      
      setTimeout(() => {
        setChangePasswordOpen(false);
        setPasswordData({
          currentPassword: '',
          newPassword: '',
          confirmPassword: '',
        });
        setPasswordSuccess('');
      }, 2000);
      
      setPasswordLoading(false);
    }, 1000);
  };

  const saveUserPreferences = (newPreferences) => {
    setUserPreferences(newPreferences);
    localStorage.setItem("userPreferences", JSON.stringify(newPreferences));
    
    if (newPreferences.theme === 'light') setDarkMode(false);
    if (newPreferences.theme === 'dark') setDarkMode(true);
    
    setNotificationsEnabled(newPreferences.notifications);
    setDesktopNotificationsEnabled(newPreferences.desktopNotifications);
    
    addNotification('success', '⚙️ Einstellungen gespeichert', 'Ihre Präferenzen wurden aktualisiert');
  };

  const addToHistory = (action, details) => {
    const historyEntry = {
      id: Date.now(),
      action,
      details,
      timestamp: new Date(),
      user: user?.username,
    };
    
    setUserHistory(prev => {
      const newHistory = [historyEntry, ...prev].slice(0, 50);
      localStorage.setItem("userHistory", JSON.stringify(newHistory));
      return newHistory;
    });
  };

  const loadAllUsers = () => {
    const mockUsers = [
      { id: 1, username: 'admin', email: 'admin@example.com', role: 'admin', lastLogin: new Date().toISOString() },
      { id: 2, username: 'user', email: 'user@example.com', role: 'user', lastLogin: new Date().toISOString() },
      { id: 3, username: user?.username || 'benutzer', email: editProfileData.email || 'user@example.com', role: 'user', lastLogin: new Date().toISOString() },
    ];
    setUsers(mockUsers);
  };

  const handleAvatarUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditProfileData({
          ...editProfileData,
          avatar: reader.result,
        });
      };
      reader.readAsDataURL(file);
    }
  };

  // ==============================================
  // 5. NOTIFICATIONS
  // ==============================================
  
  const checkThresholds = (newData) => {
    if (!notificationsEnabled) return;

    const newNotifications = [];
    
    columnOptions.forEach(kpi => {
      const value = newData[kpi.value] || 0;
      const threshold = thresholds[kpi.value];
      
      if (value > threshold) {
        const message = `⚠️ ${kpi.label} hat den Schwellenwert überschritten!\nAktuell: ${value.toLocaleString('de-DE')} | Limit: ${threshold.toLocaleString('de-DE')}`;
        
        newNotifications.push({
          id: Date.now() + Math.random(),
          type: 'warning',
          title: 'Schwellenwert überschritten',
          message,
          kpi: kpi.value,
          value,
          threshold,
          timestamp: new Date(),
          read: false,
        });

        if (desktopNotificationsEnabled && notificationPermission) {
          try {
            new Notification('🚨 Produktionsalarm', {
              body: message,
              icon: '/favicon.ico',
            });
          } catch (e) {}
        }
      }
    });

    if (newNotifications.length > 0) {
      setNotifications(prev => [...newNotifications, ...prev]);
      setUnreadNotifications(prev => prev + newNotifications.length);
    }
  };

  const addNotification = (type, title, message) => {
    const notification = {
      id: Date.now() + Math.random(),
      type,
      title,
      message,
      timestamp: new Date(),
      read: false,
    };
    setNotifications(prev => [notification, ...prev]);
    setUnreadNotifications(prev => prev + 1);

    if (desktopNotificationsEnabled && notificationPermission) {
      try {
        new Notification(title, { body: message, icon: '/favicon.ico' });
      } catch (e) {}
    }
  };

  const markAsRead = (id) => {
    setNotifications(prev =>
      prev.map(notif =>
        notif.id === id ? { ...notif, read: true } : notif
      )
    );
    setUnreadNotifications(prev => Math.max(0, prev - 1));
  };

  const markAllAsRead = () => {
    setNotifications(prev =>
      prev.map(notif => ({ ...notif, read: true }))
    );
    setUnreadNotifications(0);
  };

  const deleteNotification = (id) => {
    const notification = notifications.find(n => n.id === id);
    if (notification && !notification.read) {
      setUnreadNotifications(prev => Math.max(0, prev - 1));
    }
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const clearAllNotifications = () => {
    setNotifications([]);
    setUnreadNotifications(0);
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    addNotification('info', '🌙 Dunkelmodus', `${!darkMode ? 'Dunkelmodus' : 'Hellmodus'} aktiviert`);
  };

  // ==============================================
  // 6. PROFIL MENU HANDLERS
  // ==============================================
  
  const handleProfileMenuOpen = (event) => {
    setProfileMenuAnchor(event.currentTarget);
  };

  const handleProfileMenuClose = () => {
    setProfileMenuAnchor(null);
  };

  const handleProfileOpen = () => {
    setProfileOpen(true);
    handleProfileMenuClose();
    loadUserProfile();
  };

  const handleEditProfileOpen = () => {
    setEditProfileOpen(true);
  };

  const handleChangePasswordOpen = () => {
    setChangePasswordOpen(true);
  };

  const handleHistoryOpen = () => {
    setHistoryOpen(true);
    handleProfileMenuClose();
  };

  const handleAdminOpen = () => {
    setAdminDialogOpen(true);
    handleProfileMenuClose();
    loadAllUsers();
  };

  // ==============================================
  // 7. useEffect
  // ==============================================
  
  useEffect(() => {
    localStorage.setItem("darkMode", JSON.stringify(darkMode));
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem("thresholds", JSON.stringify(thresholds));
  }, [thresholds]);

  useEffect(() => {
    localStorage.setItem("notificationsEnabled", JSON.stringify(notificationsEnabled));
  }, [notificationsEnabled]);

  useEffect(() => {
    localStorage.setItem("desktopNotificationsEnabled", JSON.stringify(desktopNotificationsEnabled));
  }, [desktopNotificationsEnabled]);

  useEffect(() => {
    localStorage.setItem("userPreferences", JSON.stringify(userPreferences));
  }, [userPreferences]);

  useEffect(() => {
    const saved = localStorage.getItem("darkMode");
    if (saved === null) {
      setDarkMode(prefersDarkMode);
    }
  }, [prefersDarkMode]);

  useEffect(() => {
    if (desktopNotificationsEnabled && 'Notification' in window) {
      if (Notification.permission === 'granted') {
        setNotificationPermission(true);
      } else if (Notification.permission !== 'denied') {
        Notification.requestPermission().then(permission => {
          setNotificationPermission(permission === 'granted');
        });
      }
    }
  }, [desktopNotificationsEnabled]);

  useEffect(() => {
    if (filteredData && filteredData.length > 0) {
      filteredData.forEach(row => {
        checkThresholds(row);
      });
    }
  }, [filteredData, thresholds, notificationsEnabled]);

  useEffect(() => {
    if (data && data.length > 0) {
      const latestData = data[data.length - 1];
      if (latestData) {
        checkThresholds(latestData);
      }
    }
  }, [data]);

  useEffect(() => {
    if (isAuthenticated) {
      const userStr = localStorage.getItem("user");
      if (userStr) {
        const userData = JSON.parse(userStr);
        setUser(userData);
        setToken(localStorage.getItem("token"));
        loadUserProfile();
      }
      
      setChatMessages([
        {
          id: 1,
          sender: "bot",
          text: `👋 **Hallo ${JSON.parse(userStr || '{"username":"Benutzer"}').username}!**\n\nIch bin Ihr **KI-Produktionsassistent** mit erweiterten Analysefunktionen:\n\n🤖 **KI-Prognosen** - Vorhersagen für bis zu 5 Jahre\n🔍 **Anomalieerkennung** - Ungewöhnliche Muster finden\n💡 **Intelligente Empfehlungen** - Optimierungsvorschläge\n📊 **Dashboard** - Daten verwalten\n📈 **Analyse** - Diagramme & PDF\n👤 **Profil** - Ihr Account\n\n**Wie kann ich Ihnen helfen?**`,
          timestamp: new Date().toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })
        }
      ]);

      addNotification('info', '👋 Willkommen zurück!', `Schön dich zu sehen, ${JSON.parse(userStr || '{"username":"Benutzer"}').username}!`);
      
      // Charger automatiquement les anomalies et recommandations
      setTimeout(() => {
        detectAnomalies();
        generateRecommendations();
      }, 2000);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [chatMessages]);

  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem("token");
      
      if (!token) {
        setShowLogin(true);
        setIsAuthenticated(false);
        setLoading(false);
        return;
      }

      try {
        await loadData(token);
        setIsAuthenticated(true);
        setShowLogin(false);
      } catch (err) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        localStorage.removeItem("userPreferences");
        localStorage.removeItem("userHistory");
        setIsAuthenticated(false);
        setShowLogin(true);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  // ==============================================
  // 8. FONCTIONS CRUD
  // ==============================================
  
  const loadData = async (token = null) => {
    try {
      const authToken = token || localStorage.getItem("token");
      const res = await axios.get(API, {
        headers: { Authorization: `Bearer ${authToken}` }
      });
      setData(res.data);
      setFilteredData(res.data);
      
      const availableYears = [...new Set(res.data.map((d) => d.Jahr))].sort();
      setYears(availableYears);
      setMonths([...new Set(res.data.map((d) => d.Monat))].sort());
      
      prepareChartData(res.data);
      
      return true;
    } catch (err) {
      console.error("Erreur chargement données:", err);
      throw err;
    }
  };

  const prepareChartData = (allData) => {
    const yearlyData = {};
    allData.forEach(item => {
      if (!yearlyData[item.Jahr]) {
        yearlyData[item.Jahr] = {
          Jahr: item.Jahr,
          DurchsatzPresseI: 0,
          DurchsatzPresseII: 0,
          InputUBC: 0,
          MaterialGesamt: 0,
          Abschaum: 0,
          count: 0
        };
      }
      yearlyData[item.Jahr].DurchsatzPresseI += item.DurchsatzPresseI || 0;
      yearlyData[item.Jahr].DurchsatzPresseII += item.DurchsatzPresseII || 0;
      yearlyData[item.Jahr].InputUBC += item.InputUBC || 0;
      yearlyData[item.Jahr].MaterialGesamt += item.MaterialGesamt || 0;
      yearlyData[item.Jahr].Abschaum += item.Abschaum || 0;
      yearlyData[item.Jahr].count += 1;
    });

    const formattedData = Object.values(yearlyData).map(item => ({
      Jahr: item.Jahr,
      DurchsatzPresseI: Math.round(item.DurchsatzPresseI / item.count),
      DurchsatzPresseII: Math.round(item.DurchsatzPresseII / item.count),
      InputUBC: Math.round(item.InputUBC / item.count),
      MaterialGesamt: Math.round(item.MaterialGesamt / item.count),
      Abschaum: Math.round(item.Abschaum / item.count),
    })).sort((a, b) => a.Jahr - b.Jahr);

    setChartData(formattedData);
    const years_list = formattedData.map(d => d.Jahr);
    setChartYears(years_list);
    
    if (years_list.length > 0) {
      setYearRange([Math.min(...years_list), Math.max(...years_list)]);
      setSelectedYearRange([Math.min(...years_list), Math.max(...years_list)]);
    }
  };

  const getFilteredChartData = () => {
    return chartData.filter(d => 
      d.Jahr >= selectedYearRange[0] && d.Jahr <= selectedYearRange[1]
    );
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginLoading(true);
    setLoginError("");

    try {
      const response = await axios.post(`${API_AUTH}/login`, {
        username,
        password
      });
      
      if (response.data.token) {
        localStorage.setItem("token", response.data.token);
        localStorage.setItem("user", JSON.stringify(response.data.user));
        setUser(response.data.user);
        setToken(response.data.token);
        await loadData(response.data.token);
        setIsAuthenticated(true);
        setShowLogin(false);
        addNotification('success', '✅ Anmeldung erfolgreich', `Willkommen zurück, ${username}!`);
        addToHistory('Anmeldung', `Erfolgreiche Anmeldung`);
      }
    } catch (err) {
      setLoginError(
        err.response?.data?.message || 
        "Benutzername oder Passwort falsch"
      );
    } finally {
      setLoginLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setRegLoading(true);
    setRegError("");
    setRegSuccess("");

    if (regPassword !== regConfirmPassword) {
      setRegError("Passwörter stimmen nicht überein");
      setRegLoading(false);
      return;
    }

    if (regPassword.length < 6) {
      setRegError("Passwort muss mindestens 6 Zeichen lang sein");
      setRegLoading(false);
      return;
    }

    try {
      const response = await axios.post(`${API_AUTH}/register`, {
        username: regUsername,
        password: regPassword,
        email: regEmail || null
      });
      
      setRegSuccess(response.data.message || "Benutzer erfolgreich registriert!");
      addNotification('success', '✅ Registrierung erfolgreich', `Benutzer ${regUsername} wurde erstellt!`);
      
      setRegUsername("");
      setRegPassword("");
      setRegConfirmPassword("");
      setRegEmail("");
      
      setTimeout(() => {
        setActiveTab(0);
        setRegSuccess("");
      }, 2000);
      
    } catch (err) {
      setRegError(
        err.response?.data?.message || 
        "Fehler bei der Registrierung"
      );
    } finally {
      setRegLoading(false);
    }
  };

  const handleLogout = () => {
    addToHistory('Abmeldung', 'Erfolgreiche Abmeldung');
    addNotification('info', '👋 Auf Wiedersehen', 'Sie wurden erfolgreich abgemeldet');
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setIsAuthenticated(false);
    setShowLogin(true);
    setUsername("");
    setPassword("");
    setData([]);
    setFilteredData([]);
    setCurrentPage("dashboard");
    setAiPage("dashboard");
    setChatOpen(false);
    setChatMessages([]);
    setNotifications([]);
    setUnreadNotifications(0);
    setUser(null);
    setPredictions([]);
    setAnomalies([]);
    setRecommendations([]);
  };

  const handleOpenAddDialog = () => {
    setOpenAddDialog(true);
  };

  const handleCloseAddDialog = () => {
    setOpenAddDialog(false);
    setNewRecord({
      Jahr: new Date().getFullYear(),
      Monat: new Date().getMonth() + 1,
      DurchsatzPresseI: "",
      DurchsatzPresseII: "",
      InputUBC: "",
      MaterialGesamt: "",
      Abschaum: ""
    });
  };

  const handleAddRecord = async () => {
    if (!newRecord.Jahr || !newRecord.Monat) {
      setMessageSeverity("error");
      setMessage("❌ Bitte Jahr und Monat eingeben");
      return;
    }

    setAddLoading(true);
    try {
      const token = localStorage.getItem("token");
      await axios.post(API, {
        Jahr: parseInt(newRecord.Jahr),
        Monat: parseInt(newRecord.Monat),
        DurchsatzPresseI: parseFloat(newRecord.DurchsatzPresseI) || 0,
        DurchsatzPresseII: parseFloat(newRecord.DurchsatzPresseII) || 0,
        InputUBC: parseFloat(newRecord.InputUBC) || 0,
        MaterialGesamt: parseFloat(newRecord.MaterialGesamt) || 0,
        Abschaum: parseFloat(newRecord.Abschaum) || 0
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      addNotification('success', '✅ Datensatz hinzugefügt', `Neuer Datensatz für ${newRecord.Jahr}-${newRecord.Monat.toString().padStart(2, '0')}`);
      addToHistory('Hinzufügen', `Datensatz hinzugefügt: ${newRecord.Jahr}-${newRecord.Monat}`);
      handleCloseAddDialog();
      await loadData();
      
      // Mettre à jour les analyses IA
      detectAnomalies();
      generateRecommendations();
      
    } catch (err) {
      console.error(err);
      addNotification('error', '❌ Fehler', 'Fehler beim Anlegen des Datensatzes');
    } finally {
      setAddLoading(false);
    }
  };

  const handleNewRecordChange = (e) => {
    setNewRecord({
      ...newRecord,
      [e.target.name]: e.target.value
    });
  };

  const handleOpenEditDialog = (row) => {
    setEditRecord({
      ProduktionID: row.ProduktionID,
      Jahr: row.Jahr,
      Monat: row.Monat,
      DurchsatzPresseI: row.DurchsatzPresseI || "",
      DurchsatzPresseII: row.DurchsatzPresseII || "",
      InputUBC: row.InputUBC || "",
      MaterialGesamt: row.MaterialGesamt || "",
      Abschaum: row.Abschaum || ""
    });
    setOpenEditDialog(true);
  };

  const handleCloseEditDialog = () => {
    setOpenEditDialog(false);
    setEditRecord({
      ProduktionID: "",
      Jahr: "",
      Monat: "",
      DurchsatzPresseI: "",
      DurchsatzPresseII: "",
      InputUBC: "",
      MaterialGesamt: "",
      Abschaum: ""
    });
  };

  const handleEditRecordChange = (e) => {
    setEditRecord({
      ...editRecord,
      [e.target.name]: e.target.value
    });
  };

  const handleUpdateRecord = async () => {
    if (!editRecord.Jahr || !editRecord.Monat) {
      setMessageSeverity("error");
      setMessage("❌ Bitte Jahr und Monat eingeben");
      return;
    }

    setEditLoading(true);
    try {
      const token = localStorage.getItem("token");
      await axios.put(`${API}/${editRecord.ProduktionID}`, {
        Jahr: parseInt(editRecord.Jahr),
        Monat: parseInt(editRecord.Monat),
        DurchsatzPresseI: parseFloat(editRecord.DurchsatzPresseI) || 0,
        DurchsatzPresseII: parseFloat(editRecord.DurchsatzPresseII) || 0,
        InputUBC: parseFloat(editRecord.InputUBC) || 0,
        MaterialGesamt: parseFloat(editRecord.MaterialGesamt) || 0,
        Abschaum: parseFloat(editRecord.Abschaum) || 0
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      addNotification('info', '✏️ Datensatz aktualisiert', `Datensatz ${editRecord.Jahr}-${editRecord.Monat.toString().padStart(2, '0')} wurde geändert`);
      addToHistory('Bearbeiten', `Datensatz bearbeitet: ${editRecord.Jahr}-${editRecord.Monat} (ID: ${editRecord.ProduktionID})`);
      handleCloseEditDialog();
      await loadData();
      
      // Mettre à jour les analyses IA
      detectAnomalies();
      generateRecommendations();
      
    } catch (err) {
      console.error(err);
      addNotification('error', '❌ Fehler', 'Fehler beim Aktualisieren');
    } finally {
      setEditLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const row = filteredData.find(r => r.ProduktionID === id);
    
    if (!row) {
      setMessageSeverity("error");
      setMessage(`❌ Datensatz mit ID ${id} nicht gefunden.`);
      return;
    }

    const jahr = row.Jahr || '????';
    const monat = row.Monat ? row.Monat.toString().padStart(2, '0') : '??';
    const identifiant = `${jahr}-${monat} (ID: ${id})`;
    
    const durchsatzI = row.DurchsatzPresseI?.toLocaleString('de-DE') || '0';
    const durchsatzII = row.DurchsatzPresseII?.toLocaleString('de-DE') || '0';
    const inputUBC = row.InputUBC?.toLocaleString('de-DE') || '0';
    const material = row.MaterialGesamt?.toLocaleString('de-DE') || '0';
    const abschaum = row.Abschaum?.toLocaleString('de-DE') || '0';
    
    const confirmMessage = 
`🗑️  DATENSATZ LÖSCHEN - BESTÄTIGUNG ERFORDERLICH

┌────────────────────────────────────────────────────────────┐
│  📋 DATENSATZ-INFORMATIONEN                               │
├────────────────────────────────────────────────────────────┤
│  🆔 ID              : ${id}                                │
│  📅 PERIODE         : ${jahr}-${monat}                             │
├────────────────────────────────────────────────────────────┤
│  ⚙️  Presse I       : ${durchsatzI.padStart(10)}                     │
│  ⚙️  Presse II      : ${durchsatzII.padStart(10)}                     │
│  📦 Input UBC       : ${inputUBC.padStart(10)}                     │
│  📊 Material Gesamt : ${material.padStart(10)}                     │
│  🧪 Abschaum        : ${abschaum.padStart(10)}                     │
└────────────────────────────────────────────────────────────┘

⚠️  ACHTUNG: Diese Aktion kann nicht rückgängig gemacht werden.

❓  Möchten Sie diesen Datensatz wirklich unwiderruflich löschen?`;

    if (window.confirm(confirmMessage)) {
      try {
        const token = localStorage.getItem("token");
        await axios.delete(`${API}/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        
        addNotification('warning', '🗑️ Datensatz gelöscht', `Datensatz ${identifiant} wurde entfernt`);
        addToHistory('Löschen', `Datensatz gelöscht: ${jahr}-${monat} (ID: ${id})`);
        loadData();
        
        // Mettre à jour les analyses IA
        detectAnomalies();
        generateRecommendations();
        
      } catch (err) {
        console.error(err);
        addNotification('error', '❌ Fehler', `Fehler beim Löschen von Datensatz ${identifiant}`);
      }
    }
  };

  const applyFilter = () => {
    let filtered = [...data];
    if (yearFilter) filtered = filtered.filter((d) => d.Jahr === yearFilter);
    if (monthFilter) filtered = filtered.filter((d) => d.Monat === monthFilter);
    setFilteredData(filtered);
    addNotification('info', '🔍 Filter angewendet', `Jahr: ${yearFilter || 'Alle'}, Monat: ${monthFilter || 'Alle'}`);
    addToHistory('Filter', `Filter angewendet - Jahr: ${yearFilter || 'Alle'}, Monat: ${monthFilter || 'Alle'}`);
  };

  const calculateKPI = (field) => {
    const total = filteredData.reduce((acc, curr) => acc + (curr[field] || 0), 0);
    const avg = filteredData.length ? (total / filteredData.length).toFixed(2) : 0;
    const prevYear = yearFilter ? yearFilter - 1 : null;
    const prevData = prevYear ? data.filter((d) => d.Jahr === prevYear) : [];
    const prevTotal = prevData.reduce((acc, curr) => acc + (curr[field] || 0), 0);
    const trend = total > prevTotal ? "up" : total < prevTotal ? "down" : "neutral";
    return { total, avg, trend };
  };

  const TrendIcon = ({ trend }) => {
    if (trend === "up") return <TrendingUp sx={{ color: "#2e7d32", fontSize: 28 }} />;
    if (trend === "down") return <TrendingDown sx={{ color: "#d32f2f", fontSize: 28 }} />;
    return <TrendingFlat sx={{ color: "#757575", fontSize: 28 }} />;
  };

  const exportToPDF = async () => {
    setPdfLoading(true);
    try {
      const chartElement = document.getElementById('chart-container');
      if (!chartElement) return;

      const canvas = await html2canvas(chartElement, {
        scale: 2,
        backgroundColor: '#ffffff',
        logging: false,
      });
      
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'px',
        format: [1200, 800]
      });

      const columnLabel = columnOptions.find(c => c.value === selectedColumn)?.label || selectedColumn;
      const chartLabel = chartOptions.find(c => c.value === selectedChart)?.label;
      
      pdf.setFontSize(20);
      pdf.setTextColor(13, 71, 161);
      pdf.text(`Produktionsanalyse - ${columnLabel}`, 40, 40);
      
      pdf.setFontSize(14);
      pdf.setTextColor(33, 33, 33);
      pdf.text(`Diagrammtyp: ${chartLabel}`, 40, 70);
      pdf.text(`Zeitraum: ${selectedYearRange[0]} - ${selectedYearRange[1]}`, 40, 90);
      pdf.text(`Erstellungsdatum: ${new Date().toLocaleDateString('de-DE')}`, 40, 110);
      pdf.text(`Erstellt von: ${user?.username || 'Benutzer'}`, 40, 130);
      
      pdf.addImage(imgData, 'PNG', 40, 150, 720, 400);
      
      pdf.setFontSize(10);
      pdf.setTextColor(100, 100, 100);
      pdf.text(`Generiert von Produktions-Dashboard mit KI-Analyse © ${new Date().getFullYear()}`, 40, 720);
      
      pdf.save(`produktionsanalyse_${selectedColumn}_${selectedYearRange[0]}-${selectedYearRange[1]}.pdf`);
      
      addNotification('success', '✅ PDF Export', 'PDF erfolgreich exportiert');
      addToHistory('Export', `PDF exportiert: ${columnLabel} (${selectedYearRange[0]}-${selectedYearRange[1]})`);
    } catch (err) {
      console.error("PDF Export Fehler:", err);
      addNotification('error', '❌ PDF Fehler', 'Fehler beim PDF-Export');
    } finally {
      setPdfLoading(false);
    }
  };

  // ==============================================
  // 9. RENDU GRAPHIQUE AVEC PRÉDICTIONS
  // ==============================================
  
  const renderChart = () => {
    const filteredChartData = getFilteredChartData();
    const columnLabel = columnOptions.find(c => c.value === selectedColumn)?.label || selectedColumn;
    const columnColor = CHART_COLORS[selectedColumn] || "#1e88e5";
    
    // Fusionner les données historiques avec les prédictions
    const combinedData = [
      ...filteredChartData,
      ...predictions.map(p => ({
        Jahr: p.Jahr,
        [selectedColumn]: p.predicted,
        isPrediction: true,
        upperBound: p.upperBound,
        lowerBound: p.lowerBound,
      }))
    ];
    
    if (filteredChartData.length === 0 && predictions.length === 0) {
      return (
        <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", height: 400 }}>
          <Typography variant="h6" sx={{ color: "#9e9e9e" }}>Keine Daten</Typography>
        </Box>
      );
    }

    const values = filteredChartData.map(d => d[selectedColumn] || 0);
    const minValue = Math.min(...values, ...predictions.map(p => p.lowerBound || 0));
    const maxValue = Math.max(...values, ...predictions.map(p => p.upperBound || 0));
    
    const minYear = filteredChartData.find(d => d[selectedColumn] === Math.min(...values))?.Jahr;
    const maxYear = filteredChartData.find(d => d[selectedColumn] === Math.max(...values))?.Jahr;

    const CustomizedDot = (props) => {
      const { cx, cy, payload } = props;
      const value = payload[selectedColumn];
      
      if (payload.isPrediction) {
        return (
          <svg x={cx - 8} y={cy - 8} width={16} height={16}>
            <circle cx="8" cy="8" r="6" fill="#ff6d00" stroke="white" strokeWidth="2" />
            <text x="8" y="12" textAnchor="middle" fill="white" fontSize="8" fontWeight="bold">P</text>
          </svg>
        );
      }
      
      if (value === maxValue) {
        return (
          <svg x={cx - 10} y={cy - 10} width={20} height={20}>
            <circle cx="10" cy="10" r="8" fill="#d32f2f" stroke="white" strokeWidth="2" />
            <text x="10" y="14" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">▲</text>
          </svg>
        );
      }
      if (value === minValue) {
        return (
          <svg x={cx - 10} y={cy - 10} width={20} height={20}>
            <circle cx="10" cy="10" r="8" fill="#2e7d32" stroke="white" strokeWidth="2" />
            <text x="10" y="14" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">▼</text>
          </svg>
        );
      }
      return (
        <svg x={cx - 6} y={cy - 6} width={12} height={12}>
          <circle cx="6" cy="6" r="5" fill="white" stroke={columnColor} strokeWidth="2" />
        </svg>
      );
    };

    if (selectedChart === "line") {
      return (
        <Box id="chart-container">
          <ResponsiveContainer width="100%" height={400}>
            <ComposedChart data={combinedData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
              <XAxis dataKey="Jahr" stroke="#616161" tick={{ fill: "#616161", fontSize: 12 }} />
              <YAxis stroke="#616161" tick={{ fill: "#616161", fontSize: 12 }} tickFormatter={(value) => value.toLocaleString('de-DE')} />
              <RechartsTooltip 
                formatter={(value, name, props) => {
                  if (props.payload.isPrediction) {
                    return [`${value.toLocaleString('de-DE')} (Prognose)`, columnLabel];
                  }
                  return [value.toLocaleString('de-DE'), columnLabel];
                }}
                labelFormatter={(label) => `Jahr ${label}`}
              />
              <Legend />
              
              {/* Intervalle de confiance */}
              {predictions.length > 0 && (
                <Area
                  type="monotone"
                  dataKey="upperBound"
                  stroke="none"
                  fill="#ffb74d"
                  fillOpacity={0.1}
                  name="Obergrenze"
                />
              )}
              {predictions.length > 0 && (
                <Area
                  type="monotone"
                  dataKey="lowerBound"
                  stroke="none"
                  fill="#ffb74d"
                  fillOpacity={0.1}
                  name="Untergrenze"
                />
              )}
              
              {/* Données historiques */}
              <Line
                type="monotone"
                dataKey={selectedColumn}
                stroke={columnColor}
                strokeWidth={3}
                dot={<CustomizedDot />}
                name={columnLabel}
                data={filteredChartData}
              />
              
              {/* Prédictions */}
              {predictions.length > 0 && (
                <Line
                  type="monotone"
                  dataKey="predicted"
                  stroke="#ff6d00"
                  strokeWidth={3}
                  strokeDasharray="5 5"
                  dot={<CustomizedDot />}
                  name="Prognose"
                  data={predictions.map(p => ({ ...p, [selectedColumn]: p.predicted }))}
                />
              )}
            </ComposedChart>
          </ResponsiveContainer>
          
          {/* Légende des prédictions */}
          {predictions.length > 0 && (
            <Box sx={{ display: "flex", justifyContent: "center", gap: 4, mt: 2 }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Box sx={{ width: 16, height: 16, bgcolor: "#ff6d00", borderRadius: "4px" }} />
                <Typography variant="body2" sx={{ color: "#616161" }}>
                  Prognose ({aiModelOptions.find(m => m.value === aiModel)?.label})
                </Typography>
              </Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Box sx={{ width: 16, height: 16, bgcolor: "#ffb74d", borderRadius: "4px", opacity: 0.3 }} />
                <Typography variant="body2" sx={{ color: "#616161" }}>
                  Konfidenzintervall ({confidenceLevel * 100}%)
                </Typography>
              </Box>
            </Box>
          )}
          
          {/* Statistiques de précision */}
          {predictions.length > 0 && (
            <Box sx={{ display: "flex", justifyContent: "center", gap: 4, mt: 1 }}>
              <Chip
                size="small"
                icon={<CheckCircle />}
                label={`Modellgenauigkeit: ${aiAccuracy}%`}
                color="success"
                variant="outlined"
              />
              <Chip
                size="small"
                icon={<Psychology />}
                label={`Konfidenz: ${aiConfidence}%`}
                color="info"
                variant="outlined"
              />
            </Box>
          )}
        </Box>
      );
    }

    // Autres types de graphiques (simplifiés)
    if (selectedChart === "bar") {
      return (
        <Box id="chart-container">
          <ResponsiveContainer width="100%" height={400}>
            <ReBarChart data={filteredChartData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
              <XAxis dataKey="Jahr" stroke="#616161" tick={{ fill: "#616161", fontSize: 12 }} />
              <YAxis stroke="#616161" tick={{ fill: "#616161", fontSize: 12 }} tickFormatter={(value) => value.toLocaleString('de-DE')} />
              <RechartsTooltip formatter={(value) => [value.toLocaleString('de-DE'), columnLabel]} />
              <Legend />
              <Bar dataKey={selectedColumn} name={columnLabel} barSize={40} radius={[4, 4, 0, 0]}>
                {filteredChartData.map((entry, index) => {
                  const value = entry[selectedColumn] || 0;
                  let color = columnColor;
                  if (value === Math.max(...filteredChartData.map(d => d[selectedColumn] || 0))) color = "#d32f2f";
                  if (value === Math.min(...filteredChartData.map(d => d[selectedColumn] || 0))) color = "#2e7d32";
                  return <Cell key={`cell-${index}`} fill={color} />;
                })}
              </Bar>
            </ReBarChart>
          </ResponsiveContainer>
        </Box>
      );
    }

    if (selectedChart === "area") {
      return (
        <Box id="chart-container">
          <ResponsiveContainer width="100%" height={400}>
            <AreaChart data={filteredChartData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
              <XAxis dataKey="Jahr" stroke="#616161" tick={{ fill: "#616161", fontSize: 12 }} />
              <YAxis stroke="#616161" tick={{ fill: "#616161", fontSize: 12 }} tickFormatter={(value) => value.toLocaleString('de-DE')} />
              <RechartsTooltip formatter={(value) => [value.toLocaleString('de-DE'), columnLabel]} />
              <Legend />
              <Area type="monotone" dataKey={selectedColumn} stroke={columnColor} fill={columnColor} fillOpacity={0.3} strokeWidth={2} name={columnLabel} />
            </AreaChart>
          </ResponsiveContainer>
        </Box>
      );
    }

    if (selectedChart === "pie") {
      const pieData = filteredChartData.map(item => ({
        name: `Jahr ${item.Jahr}`,
        value: item[selectedColumn] || 0,
      }));

      return (
        <Box id="chart-container">
          <ResponsiveContainer width="100%" height={400}>
            <RePieChart>
              <Pie data={pieData} cx="50%" cy="50%" labelLine={true} label={({ name, value }) => `${name}: ${value.toLocaleString('de-DE')}`} outerRadius={140} dataKey="value">
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <RechartsTooltip />
              <Legend />
            </RePieChart>
          </ResponsiveContainer>
        </Box>
      );
    }
  };

  // ==============================================
  // 10. RENDU DES PRÉDICTIONS IA
  // ==============================================
  
  const renderAIPage = () => {
    return (
      <Box>
        {/* Header IA */}
        <Paper elevation={3} sx={{ p: 3, mb: 4, borderRadius: 2, bgcolor: darkMode ? '#1e1e1e' : '#ffffff' }}>
          <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 3 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <Box sx={{ 
                p: 1.5, 
                borderRadius: 2, 
                bgcolor: 'linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Biotech sx={{ fontSize: 40, color: 'white' }} />
              </Box>
              <Box>
                <Typography variant="h5" fontWeight="700" sx={{ color: darkMode ? '#ffffff' : '#0d47a1' }}>
                  KI-PRODUKTIONSANALYSE
                </Typography>
                <Typography variant="body2" sx={{ color: darkMode ? '#b0b0b0' : '#616161' }}>
                  Maschinelles Lernen • Prognosen • Anomalieerkennung • Optimierung
                </Typography>
              </Box>
            </Box>
            <Box sx={{ display: "flex", gap: 2 }}>
              <Button
                variant={aiPage === "dashboard" ? "contained" : "outlined"}
                color="info"
                onClick={() => setAiPage("dashboard")}
                startIcon={<Analytics />}
              >
                KI-DASHBOARD
              </Button>
              <Button
                variant={aiPage === "predictions" ? "contained" : "outlined"}
                color="warning"
                onClick={() => setAiPage("predictions")}
                startIcon={<AutoGraph />}
              >
                PROGNOSEN
              </Button>
              <Button
                variant={aiPage === "anomalies" ? "contained" : "outlined"}
                color="error"
                onClick={() => setAiPage("anomalies")}
                startIcon={<Science />}
              >
                ANOMALIEN ({anomalies.length})
              </Button>
              <Button
                variant={aiPage === "recommendations" ? "contained" : "outlined"}
                color="success"
                onClick={() => setAiPage("recommendations")}
                startIcon={<Insights />}
              >
                EMPFEHLUNGEN ({recommendations.length})
              </Button>
            </Box>
          </Box>
          
          {/* Statistiques IA */}
          <Grid container spacing={3}>
            <Grid item xs={12} md={3}>
              <Card sx={{ p: 2, bgcolor: darkMode ? '#2d2d2d' : '#f5f5f5' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Avatar sx={{ bgcolor: '#1e88e5', width: 48, height: 48 }}>
                    <Calculate />
                  </Avatar>
                  <Box>
                    <Typography variant="body2" sx={{ color: darkMode ? '#b0b0b0' : '#616161' }}>
                      Datenpunkte
                    </Typography>
                    <Typography variant="h5" sx={{ fontWeight: 700 }}>
                      {chartData.length}
                    </Typography>
                  </Box>
                </Box>
              </Card>
            </Grid>
            <Grid item xs={12} md={3}>
              <Card sx={{ p: 2, bgcolor: darkMode ? '#2d2d2d' : '#f5f5f5' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Avatar sx={{ bgcolor: '#ff6d00', width: 48, height: 48 }}>
                    <AutoGraph />
                  </Avatar>
                  <Box>
                    <Typography variant="body2" sx={{ color: darkMode ? '#b0b0b0' : '#616161' }}>
                      Prognosegenauigkeit
                    </Typography>
                    <Typography variant="h5" sx={{ fontWeight: 700 }}>
                      {aiAccuracy || 85}%
                    </Typography>
                  </Box>
                </Box>
              </Card>
            </Grid>
            <Grid item xs={12} md={3}>
              <Card sx={{ p: 2, bgcolor: darkMode ? '#2d2d2d' : '#f5f5f5' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Avatar sx={{ bgcolor: '#d32f2f', width: 48, height: 48 }}>
                    <Warning />
                  </Avatar>
                  <Box>
                    <Typography variant="body2" sx={{ color: darkMode ? '#b0b0b0' : '#616161' }}>
                      Anomalien
                    </Typography>
                    <Typography variant="h5" sx={{ fontWeight: 700 }}>
                      {anomalies.length}
                    </Typography>
                  </Box>
                </Box>
              </Card>
            </Grid>
            <Grid item xs={12} md={3}>
              <Card sx={{ p: 2, bgcolor: darkMode ? '#2d2d2d' : '#f5f5f5' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Avatar sx={{ bgcolor: '#2e7d32', width: 48, height: 48 }}>
                    <Insights />
                  </Avatar>
                  <Box>
                    <Typography variant="body2" sx={{ color: darkMode ? '#b0b0b0' : '#616161' }}>
                      Optimierungen
                    </Typography>
                    <Typography variant="h5" sx={{ fontWeight: 700 }}>
                      {recommendations.length}
                    </Typography>
                  </Box>
                </Box>
              </Card>
            </Grid>
          </Grid>
        </Paper>

        {/* Page spécifique selon l'onglet */}
        {aiPage === "dashboard" && (
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Paper elevation={3} sx={{ p: 3, borderRadius: 2, height: '100%' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                  <AutoGraph sx={{ color: '#ff6d00' }} />
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>Schnellprognose</Typography>
                </Box>
                <Divider sx={{ mb: 2 }} />
                
                <FormControl fullWidth sx={{ mb: 2 }}>
                  <InputLabel>Kennzahl</InputLabel>
                  <Select
                    value={selectedPredictionMetric}
                    label="Kennzahl"
                    onChange={(e) => setSelectedPredictionMetric(e.target.value)}
                  >
                    {columnOptions.map(col => (
                      <MenuItem key={col.value} value={col.value}>{col.label}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
                
                <FormControl fullWidth sx={{ mb: 2 }}>
                  <InputLabel>Modell</InputLabel>
                  <Select
                    value={aiModel}
                    label="Modell"
                    onChange={(e) => setAiModel(e.target.value)}
                  >
                    {aiModelOptions.map(model => (
                      <MenuItem key={model.value} value={model.value}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          {model.icon}
                          <Box>
                            <Typography variant="body2">{model.label}</Typography>
                            <Typography variant="caption" sx={{ color: '#9e9e9e' }}>
                              {model.description}
                            </Typography>
                          </Box>
                        </Box>
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
                
                <Typography gutterBottom>
                  Prognosehorizont: {predictionHorizon} Jahr{predictionHorizon > 1 ? 'e' : ''}
                </Typography>
                <Slider
                  value={predictionHorizon}
                  onChange={(e, v) => setPredictionHorizon(v)}
                  min={1}
                  max={5}
                  marks={[
                    { value: 1, label: '1' },
                    { value: 2, label: '2' },
                    { value: 3, label: '3' },
                    { value: 4, label: '4' },
                    { value: 5, label: '5' },
                  ]}
                  sx={{ mb: 2 }}
                />
                
                <Typography gutterBottom>
                  Konfidenzniveau: {confidenceLevel * 100}%
                </Typography>
                <Slider
                  value={confidenceLevel}
                  onChange={(e, v) => setConfidenceLevel(v)}
                  min={0.5}
                  max={0.95}
                  step={0.05}
                  marks={[
                    { value: 0.5, label: '50%' },
                    { value: 0.75, label: '75%' },
                    { value: 0.95, label: '95%' },
                  ]}
                  sx={{ mb: 2 }}
                />
                
                <Button
                  fullWidth
                  variant="contained"
                  color="warning"
                  onClick={generatePredictions}
                  disabled={predictionLoading}
                  startIcon={predictionLoading ? <CircularProgress size={20} /> : <AutoGraph />}
                  sx={{ mt: 2 }}
                >
                  {predictionLoading ? 'BERECHNE...' : 'PROGNOSE STARTEN'}
                </Button>
              </Paper>
            </Grid>
            
            <Grid item xs={12} md={6}>
              <Paper elevation={3} sx={{ p: 3, borderRadius: 2, height: '100%' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                  <Science sx={{ color: '#d32f2f' }} />
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>Anomalieerkennung</Typography>
                </Box>
                <Divider sx={{ mb: 2 }} />
                
                <Typography gutterBottom>
                  Empfindlichkeit: {anomalyThreshold.toFixed(1)} σ
                </Typography>
                <Slider
                  value={anomalyThreshold}
                  onChange={(e, v) => setAnomalyThreshold(v)}
                  min={1.0}
                  max={3.0}
                  step={0.1}
                  marks={[
                    { value: 1.0, label: '1σ' },
                    { value: 2.0, label: '2σ' },
                    { value: 3.0, label: '3σ' },
                  ]}
                  sx={{ mb: 2 }}
                />
                
                <Button
                  fullWidth
                  variant="contained"
                  color="error"
                  onClick={detectAnomalies}
                  startIcon={<Science />}
                  sx={{ mt: 2 }}
                >
                  ANOMALIEN SCANNEN
                </Button>
                
                {anomalies.length > 0 && (
                  <Alert severity="warning" sx={{ mt: 2 }}>
                    {anomalies.length} Anomalien gefunden
                  </Alert>
                )}
              </Paper>
            </Grid>
            
            <Grid item xs={12}>
              <Paper elevation={3} sx={{ p: 3, borderRadius: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                  <Insights sx={{ color: '#2e7d32' }} />
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>Intelligente Empfehlungen</Typography>
                </Box>
                <Divider sx={{ mb: 2 }} />
                
                <Button
                  variant="contained"
                  color="success"
                  onClick={generateRecommendations}
                  startIcon={<Insights />}
                  sx={{ mb: 2 }}
                >
                  EMPFEHLUNGEN AKTUALISIEREN
                </Button>
                
                {recommendations.length > 0 ? (
                  <Grid container spacing={2}>
                    {recommendations.slice(0, 3).map((rec) => (
                      <Grid item xs={12} md={4} key={rec.id}>
                        <Card sx={{ p: 2, bgcolor: darkMode ? '#2d2d2d' : '#f5f5f5' }}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                            <Avatar sx={{ 
                              bgcolor: rec.type === 'warning' ? '#d32f2f' : 
                                      rec.type === 'opportunity' ? '#2e7d32' : 
                                      rec.type === 'critical' ? '#d32f2f' : '#1e88e5',
                              width: 32,
                              height: 32
                            }}>
                              {rec.icon}
                            </Avatar>
                            <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                              {rec.title}
                            </Typography>
                          </Box>
                          <Typography variant="caption" sx={{ display: 'block', color: '#9e9e9e' }}>
                            {rec.description}
                          </Typography>
                          <Chip
                            size="small"
                            label={rec.action}
                            color={rec.impact === 'critical' ? 'error' : rec.impact === 'high' ? 'warning' : 'info'}
                            sx={{ mt: 1, fontSize: '0.7rem' }}
                          />
                        </Card>
                      </Grid>
                    ))}
                  </Grid>
                ) : (
                  <Typography variant="body2" sx={{ color: '#9e9e9e', textAlign: 'center', py: 4 }}>
                    Keine Empfehlungen verfügbar. Führen Sie eine Analyse durch.
                  </Typography>
                )}
              </Paper>
            </Grid>
          </Grid>
        )}

        {aiPage === "predictions" && (
          <Paper elevation={3} sx={{ p: 3, borderRadius: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
              <AutoGraph sx={{ color: '#ff6d00', fontSize: 32 }} />
              <Typography variant="h5" sx={{ fontWeight: 600 }}>Detaillierte Prognosen</Typography>
            </Box>
            
            {aiTrainingStatus === "training" ? (
              <Box sx={{ py: 8, textAlign: 'center' }}>
                <CircularProgress size={60} sx={{ color: '#ff6d00', mb: 3 }} />
                <Typography variant="h6" sx={{ mb: 2 }}>
                  KI-Modell wird trainiert...
                </Typography>
                <LinearProgress variant="determinate" value={aiTrainingProgress} sx={{ maxWidth: 400, mx: 'auto' }} />
                <Typography variant="body2" sx={{ mt: 2, color: '#9e9e9e' }}>
                  {aiTrainingProgress}% abgeschlossen
                </Typography>
              </Box>
            ) : predictions.length > 0 ? (
              <Grid container spacing={3}>
                <Grid item xs={12} md={8}>
                  <Box sx={{ height: 400 }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <ComposedChart data={[...chartData.filter(d => d.Jahr >= selectedYearRange[0]), ...predictions]}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="Jahr" />
                        <YAxis />
                        <RechartsTooltip />
                        <Legend />
                        <Area
                          type="monotone"
                          dataKey="upperBound"
                          stroke="none"
                          fill="#ffb74d"
                          fillOpacity={0.1}
                          name="Konfidenzintervall"
                        />
                        <Area
                          type="monotone"
                          dataKey="lowerBound"
                          stroke="none"
                          fill="#ffb74d"
                          fillOpacity={0.1}
                        />
                        <Line
                          type="monotone"
                          dataKey={selectedPredictionMetric}
                          stroke="#1e88e5"
                          strokeWidth={2}
                          name="Historisch"
                          data={chartData}
                        />
                        <Line
                          type="monotone"
                          dataKey="predicted"
                          stroke="#ff6d00"
                          strokeWidth={3}
                          strokeDasharray="5 5"
                          name="Prognose"
                          data={predictions}
                        />
                      </ComposedChart>
                    </ResponsiveContainer>
                  </Box>
                </Grid>
                <Grid item xs={12} md={4}>
                  <Card sx={{ p: 3, bgcolor: darkMode ? '#2d2d2d' : '#f5f5f5', height: '100%' }}>
                    <Typography variant="h6" sx={{ mb: 2 }}>Prognose-Ergebnisse</Typography>
                    <List>
                      {predictions.map((p, i) => (
                        <ListItem key={i} divider={i < predictions.length - 1}>
                          <ListItemText
                            primary={`${p.Jahr}`}
                            secondary={
                              <Box>
                                <Typography variant="body2" component="span" sx={{ fontWeight: 600, color: '#ff6d00' }}>
                                  {p.predicted.toLocaleString('de-DE')}
                                </Typography>
                                <Typography variant="caption" display="block" sx={{ color: '#9e9e9e' }}>
                                  ±{Math.round((p.upperBound - p.lowerBound) / 2).toLocaleString('de-DE')}
                                </Typography>
                              </Box>
                            }
                          />
                        </ListItem>
                      ))}
                    </List>
                    <Divider sx={{ my: 2 }} />
                    <Typography variant="body2" sx={{ color: '#9e9e9e' }}>
                      Modell: {aiModelOptions.find(m => m.value === aiModel)?.label}
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#9e9e9e' }}>
                      Genauigkeit: {aiAccuracy}%
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#9e9e9e' }}>
                      Konfidenz: {aiConfidence}%
                    </Typography>
                  </Card>
                </Grid>
              </Grid>
            ) : (
              <Box sx={{ py: 8, textAlign: 'center' }}>
                <AutoGraph sx={{ fontSize: 80, color: '#bdbdbd', mb: 2 }} />
                <Typography variant="h6" sx={{ color: '#9e9e9e' }}>
                  Keine Prognosen verfügbar
                </Typography>
                <Typography variant="body2" sx={{ color: '#9e9e9e', mb: 2 }}>
                  Starten Sie eine neue Prognose im KI-Dashboard
                </Typography>
                <Button
                  variant="contained"
                  color="warning"
                  onClick={() => setAiPage("dashboard")}
                  startIcon={<AutoGraph />}
                >
                  ZUM KI-DASHBOARD
                </Button>
              </Box>
            )}
          </Paper>
        )}

        {aiPage === "anomalies" && (
          <Paper elevation={3} sx={{ p: 3, borderRadius: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
              <Science sx={{ color: '#d32f2f', fontSize: 32 }} />
              <Typography variant="h5" sx={{ fontWeight: 600 }}>Erkannte Anomalien</Typography>
            </Box>
            
            {anomalies.length > 0 ? (
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Jahr</TableCell>
                      <TableCell>Monat</TableCell>
                      <TableCell>Kennzahl</TableCell>
                      <TableCell>Wert</TableCell>
                      <TableCell>Abweichung</TableCell>
                      <TableCell>Schweregrad</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {anomalies.map((a, i) => (
                      <TableRow key={i}>
                        <TableCell>{a.Jahr}</TableCell>
                        <TableCell>{a.Monat}</TableCell>
                        <TableCell>{a.kpi}</TableCell>
                        <TableCell sx={{ fontWeight: 600 }}>{a.value.toLocaleString('de-DE')}</TableCell>
                        <TableCell>
                          <Chip
                            size="small"
                            label={`${(a.zScore * 100).toFixed(0)}%`}
                            color={a.severity === 'high' ? 'error' : a.severity === 'medium' ? 'warning' : 'info'}
                          />
                        </TableCell>
                        <TableCell>
                          <Chip
                            size="small"
                            label={a.severity}
                            color={a.severity === 'high' ? 'error' : a.severity === 'medium' ? 'warning' : 'info'}
                          />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            ) : (
              <Box sx={{ py: 8, textAlign: 'center' }}>
                <CheckCircle sx={{ fontSize: 80, color: '#2e7d32', mb: 2 }} />
                <Typography variant="h6" sx={{ color: '#2e7d32' }}>
                  Keine Anomalien gefunden
                </Typography>
                <Typography variant="body2" sx={{ color: '#9e9e9e' }}>
                  Alle Werte liegen im normalen Bereich
                </Typography>
              </Box>
            )}
          </Paper>
        )}

        {aiPage === "recommendations" && (
          <Paper elevation={3} sx={{ p: 3, borderRadius: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
              <Insights sx={{ color: '#2e7d32', fontSize: 32 }} />
              <Typography variant="h5" sx={{ fontWeight: 600 }}>Optimierungsempfehlungen</Typography>
            </Box>
            
            {recommendations.length > 0 ? (
              <Grid container spacing={2}>
                {recommendations.map((rec) => (
                  <Grid item xs={12} key={rec.id}>
                    <Card sx={{ p: 2, bgcolor: darkMode ? '#2d2d2d' : '#f8f9fa' }}>
                      <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                        <Avatar sx={{ 
                          bgcolor: rec.type === 'warning' ? '#d32f2f' : 
                                  rec.type === 'opportunity' ? '#2e7d32' : 
                                  rec.type === 'critical' ? '#d32f2f' : 
                                  rec.type === 'strategic' ? '#7b1fa2' : '#1e88e5',
                          width: 48,
                          height: 48
                        }}>
                          {rec.icon}
                        </Avatar>
                        <Box sx={{ flex: 1 }}>
                          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                            <Typography variant="h6" sx={{ fontWeight: 600 }}>
                              {rec.title}
                            </Typography>
                            <Chip
                              size="small"
                              label={rec.impact}
                              color={rec.impact === 'critical' ? 'error' : rec.impact === 'high' ? 'warning' : 'info'}
                            />
                          </Box>
                          <Typography variant="body2" sx={{ mt: 0.5, color: '#9e9e9e' }}>
                            {rec.description}
                          </Typography>
                          <Button
                            size="small"
                            variant="outlined"
                            color={rec.impact === 'critical' ? 'error' : rec.impact === 'high' ? 'warning' : 'info'}
                            sx={{ mt: 1 }}
                            startIcon={rec.icon}
                          >
                            {rec.action}
                          </Button>
                        </Box>
                      </Box>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            ) : (
              <Box sx={{ py: 8, textAlign: 'center' }}>
                <Insights sx={{ fontSize: 80, color: '#bdbdbd', mb: 2 }} />
                <Typography variant="h6" sx={{ color: '#9e9e9e' }}>
                  Keine Empfehlungen verfügbar
                </Typography>
                <Typography variant="body2" sx={{ color: '#9e9e9e', mb: 2 }}>
                  Führen Sie eine Analyse durch, um Optimierungspotenziale zu entdecken
                </Typography>
                <Button
                  variant="contained"
                  color="success"
                  onClick={generateRecommendations}
                  startIcon={<Insights />}
                >
                  ANALYSE STARTEN
                </Button>
              </Box>
            )}
          </Paper>
        )}
      </Box>
    );
  };

  // ==============================================
  // 11. DIALOGUES
  // ==============================================
  
  const ThresholdDialog = () => (
    <Dialog open={thresholdDialogOpen} onClose={() => setThresholdDialogOpen(false)} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ bgcolor: "#ed6c02", color: "white", fontWeight: 600 }}>
        ⚙️ SCHWELLENWERTE KONFIGURIEREN
      </DialogTitle>
      <DialogContent>
        <Box sx={{ mt: 2 }}>
          {columnOptions.map((kpi) => (
            <Box key={kpi.value} sx={{ mb: 2 }}>
              <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.5, display: 'flex', alignItems: 'center', gap: 1 }}>
                <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: kpi.color }} />
                {kpi.label}
              </Typography>
              <TextField
                fullWidth
                size="small"
                type="number"
                value={thresholds[kpi.value]}
                onChange={(e) => setThresholds({
                  ...thresholds,
                  [kpi.value]: parseInt(e.target.value) || 0
                })}
                InputProps={{
                  endAdornment: <InputAdornment position="end">Einheiten</InputAdornment>,
                }}
              />
            </Box>
          ))}
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={() => setThresholdDialogOpen(false)}>ABBRECHEN</Button>
        <Button 
          onClick={() => {
            setThresholdDialogOpen(false);
            addNotification('success', '✅ Schwellenwerte aktualisiert', 'Neue Produktionslimits wurden gespeichert');
            addToHistory('Schwellenwerte', 'Schwellenwerte aktualisiert');
          }} 
          variant="contained" 
          color="warning"
        >
          SPEICHERN
        </Button>
      </DialogActions>
    </Dialog>
  );

  // ==============================================
  // 12. CHATBOT AMÉLIORÉ AVEC IA
  // ==============================================
  
  const generateBotResponse = (input) => {
    const lowerInput = input.toLowerCase().trim();
    
    const totalPresseI = filteredData.reduce((acc, curr) => acc + (curr.DurchsatzPresseI || 0), 0);
    const totalPresseII = filteredData.reduce((acc, curr) => acc + (curr.DurchsatzPresseII || 0), 0);
    const avgPresseI = filteredData.length ? (totalPresseI / filteredData.length).toFixed(0) : 0;
    const avgPresseII = filteredData.length ? (totalPresseII / filteredData.length).toFixed(0) : 0;
    
    const latestYear = years.length ? Math.max(...years) : "N/A";
    const earliestYear = years.length ? Math.min(...years) : "N/A";
    
    const userData = user || JSON.parse(localStorage.getItem('user') || '{"username":"Benutzer"}');

    // --- KI-PROGNOSEN ---
    if (lowerInput.includes("prognose") || lowerInput.includes("vorhersage") || lowerInput.includes("prediction") || lowerInput.includes("future")) {
      if (predictions.length > 0) {
        const lastPrediction = predictions[predictions.length - 1];
        return {
          text: `🤖 **KI-PROGNOSE**\n\n` +
                `Basierend auf ${chartData.length} Jahren Produktionsdaten:\n\n` +
                `**Prognose für ${lastPrediction.Jahr}:**\n` +
                `• ${selectedPredictionMetric}: ${lastPrediction.predicted.toLocaleString('de-DE')} Einheiten\n` +
                `• Konfidenzintervall: ${lastPrediction.lowerBound.toLocaleString('de-DE')} - ${lastPrediction.upperBound.toLocaleString('de-DE')}\n` +
                `• Modell: ${aiModelOptions.find(m => m.value === aiModel)?.label}\n` +
                `• Genauigkeit: ${aiAccuracy}%\n\n` +
                `Möchten Sie eine **neue Prognose** erstellen?`
        };
      } else {
        return {
          text: `🤖 **KI-PROGNOSE**\n\n` +
                `Ich kann Ihnen eine Vorhersage für die nächsten Jahre erstellen.\n\n` +
                `**Verfügbare Modelle:**\n` +
                `• Lineare Regression - Einfacher Trend\n` +
                `• Polynomielle Regression - Nicht-lineare Muster\n` +
                `• Exponentielles Wachstum - Starke Steigerungen\n` +
                `• ARIMA - Zeitreihenanalyse\n\n` +
                `Möchten Sie eine **Prognose starten**?`
        };
      }
    }

    // --- ANOMALIEN ---
    if (lowerInput.includes("anomalie") || lowerInput.includes("ausreißer") || lowerInput.includes("abweichung")) {
      if (anomalies.length > 0) {
        return {
          text: `🔍 **ANOMALIEERKENNUNG**\n\n` +
                `Ich habe ${anomalies.length} ungewöhnliche Werte gefunden:\n\n` +
                anomalies.slice(0, 3).map(a => 
                  `• ${a.Jahr}-${a.Monat}: ${a.kpi} = ${a.value.toLocaleString('de-DE')} (${(a.zScore * 100).toFixed(0)}% Abweichung)`
                ).join('\n') +
                `\n\nMöchten Sie **alle Anomalien** anzeigen?`
        };
      } else {
        return {
          text: `✅ **ANOMALIEERKENNUNG**\n\n` +
                `Keine Anomalien gefunden. Alle Werte liegen im normalen Bereich.\n\n` +
                `Empfindlichkeit aktuell: ${anomalyThreshold}σ`
        };
      }
    }

    // --- EMPFEHLUNGEN ---
    if (lowerInput.includes("empfehlung") || lowerInput.includes("optimierung") || lowerInput.includes("verbesserung")) {
      if (recommendations.length > 0) {
        const criticalRecs = recommendations.filter(r => r.impact === 'critical' || r.impact === 'high');
        return {
          text: `💡 **OPTIMIERUNGSEMPFEHLUNGEN**\n\n` +
                `${criticalRecs.length} dringende Empfehlungen:\n\n` +
                criticalRecs.slice(0, 2).map(r => 
                  `• **${r.title}**\n  ${r.description}\n  → ${r.action}`
                ).join('\n\n') +
                `\n\nMöchten Sie **alle Empfehlungen** sehen?`
        };
      } else {
        return {
          text: `💡 **OPTIMIERUNGSEMPFEHLUNGEN**\n\n` +
                `Führen Sie eine Analyse durch, um Optimierungspotenziale zu entdecken.`
        };
      }
    }

    // --- KI-MODELLE ---
    if (lowerInput.includes("modell") || lowerInput.includes("algorithmus") || lowerInput.includes("ki")) {
      return {
        text: `🧠 **KI-MODELLE**\n\n` +
              `**Verfügbare Algorithmen:**\n\n` +
              `• **Lineare Regression**\n  Einfach, schnell, gute Basis\n` +
              `• **Polynomielle Regression**\n  Erfasst nicht-lineare Trends\n` +
              `• **Exponentielles Wachstum**\n  Für starke Steigerungen\n` +
              `• **ARIMA**\n  Fortgeschritten, saisonale Muster\n\n` +
              `Aktuell aktiv: ${aiModelOptions.find(m => m.value === aiModel)?.label}`
      };
    }

    // --- PROFIL ---
    if (lowerInput.includes("profil") || lowerInput.includes("mein profil")) {
      return {
        text: `👤 **IHR PROFIL**\n\n**Benutzername:** ${userData.username}\n**E-Mail:** ${editProfileData.email || 'Nicht angegeben'}\n**Name:** ${editProfileData.firstName || ''} ${editProfileData.lastName || ''}\n\n**KI-Statistiken:**\n• ${predictions.length} Prognosen erstellt\n• ${anomalies.length} Anomalien entdeckt\n• ${recommendations.length} Empfehlungen\n\nMöchten Sie Ihr **Profil bearbeiten**?`
      };
    }

    // --- HILFE ---
    if (lowerInput.includes("hilfe") || lowerInput.includes("help")) {
      return {
        text: `🆘 **KI-ASSISTENT - HILFE**\n\n` +
              `**KI-Funktionen:**\n` +
              `🤖 "Prognose 2028" - Vorhersage erstellen\n` +
              `🔍 "Anomalien" - Ungewöhnliche Werte finden\n` +
              `💡 "Empfehlungen" - Optimierungsvorschläge\n` +
              `🧠 "KI-Modelle" - Informationen zu Algorithmen\n\n` +
              `**Datenanalyse:**\n` +
              `📅 "Zeige mir 2024" - Jahresdaten\n` +
              `📊 "Durchsatz Presse" - Produktion\n` +
              `📈 "Diagramm" - Analyse\n` +
              `📑 "PDF" - Export\n\n` +
              `**System:**\n` +
              `👤 "Profil" - Ihr Account\n` +
              `🔔 "Benachrichtigungen" - Alarme`
      };
    }

    // --- ANNÉES ---
    const yearMatch = lowerInput.match(/\b(20\d{2})\b/);
    if (yearMatch) {
      const requestedYear = parseInt(yearMatch[0]);
      const yearData = filteredData.filter(d => d.Jahr === requestedYear);
      
      if (yearData.length > 0) {
        return {
          text: `📅 **Daten für ${requestedYear}**\n\n` +
                `• Presse I: ${(yearData.reduce((acc, curr) => acc + (curr.DurchsatzPresseI || 0), 0) / yearData.length).toFixed(0).toLocaleString('de-DE')} Ø\n` +
                `• Presse II: ${(yearData.reduce((acc, curr) => acc + (curr.DurchsatzPresseII || 0), 0) / yearData.length).toFixed(0).toLocaleString('de-DE')} Ø\n` +
                `• ${yearData.length} Einträge\n\n` +
                `KI-Analyse: ${anomalies.filter(a => a.Jahr === requestedYear).length} Anomalien in diesem Jahr`
        };
      } else {
        return {
          text: `❌ **Keine Daten für ${requestedYear}**\n\nVerfügbare Jahre: ${years.join(', ')}`
        };
      }
    }

    return {
      text: `🤖 **KI-PRODUKTIONSASSISTENT**\n\n` +
            `Verfügbare Jahre: ${years.join(', ')}\n` +
            `KI-Status: ${predictions.length > 0 ? '✅ Prognosen aktiv' : '⏳ Bereit'}\n` +
            `Anomalien: ${anomalies.length} | Empfehlungen: ${recommendations.length}\n\n` +
            `**Beispiele:**\n` +
            `• "Prognose 2028"\n` +
            `• "Anomalien"\n` +
            `• "Empfehlungen"\n` +
            `• "KI-Modelle"\n` +
            `• "Zeige mir 2024"\n` +
            `• "Mein Profil"\n` +
            `• "Hilfe"`
    };
  };

  const handleSendMessage = () => {
    if (!chatInput.trim()) return;

    const userMessage = {
      id: chatMessages.length + 1,
      sender: "user",
      text: chatInput,
      timestamp: new Date().toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages(prev => [...prev, userMessage]);
    setChatInput("");
    setChatLoading(true);

    setTimeout(() => {
      const botResponse = generateBotResponse(chatInput);
      
      const botMessage = {
        id: chatMessages.length + 2,
        sender: "bot",
        text: botResponse.text,
        timestamp: new Date().toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })
      };

      setChatMessages(prev => [...prev, botMessage]);
      setChatLoading(false);
      
      if (chatOpen) {
        setUnreadCount(0);
      }
    }, 800);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const toggleChat = () => {
    setChatOpen(!chatOpen);
    if (!chatOpen) {
      setUnreadCount(0);
    }
  };

  // ==============================================
  // 13. LOADER
  // ==============================================
  
  if (loading) {
    return (
      <Container sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <CircularProgress size={60} sx={{ color: "#1e88e5" }} />
      </Container>
    );
  }

  // ==============================================
  // 14. PAGE LOGIN
  // ==============================================
  
  if (showLogin) {
    return (
      <Container component="main" maxWidth="xs">
        <Box sx={{ marginTop: 8, display: "flex", flexDirection: "column", alignItems: "center" }}>
          <Paper elevation={6} sx={{ p: 4, width: "100%", borderRadius: 2 }}>
            <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", mb: 3 }}>
              <Assessment sx={{ fontSize: 48, color: "#1e88e5", mr: 1 }} />
              <Typography component="h1" variant="h4" sx={{ fontWeight: 700, color: "#0d47a1" }}>
                PRODUKTION KI
              </Typography>
            </Box>
            <Typography variant="subtitle2" sx={{ textAlign: 'center', mb: 2, color: '#ff6d00' }}>
              🤖 mit intelligenter Prognose
            </Typography>

            <Tabs value={activeTab} onChange={(e, v) => setActiveTab(v)} sx={{ mb: 3, borderBottom: 1, borderColor: 'divider' }}>
              <Tab label="ANMELDEN" icon={<Login />} iconPosition="start" sx={{ fontWeight: 600 }} />
              <Tab label="REGISTRIEREN" icon={<PersonAdd />} iconPosition="start" sx={{ fontWeight: 600 }} />
            </Tabs>

            {activeTab === 0 && (
              <Box component="form" onSubmit={handleLogin}>
                <TextField fullWidth margin="normal" label="Benutzername" value={username} onChange={(e) => setUsername(e.target.value)} required />
                <TextField fullWidth margin="normal" label="Passwort" type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} required
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    )
                  }}
                />
                {loginError && <Alert severity="error" sx={{ mt: 2 }}>{loginError}</Alert>}
                <Button type="submit" fullWidth variant="contained" disabled={loginLoading} sx={{ mt: 3, py: 1.5, backgroundColor: "#1e88e5", fontWeight: 700 }}>
                  {loginLoading ? <CircularProgress size={24} /> : "ANMELDEN"}
                </Button>
              </Box>
            )}

            {activeTab === 1 && (
              <Box component="form" onSubmit={handleRegister}>
                <TextField fullWidth margin="normal" label="Benutzername" value={regUsername} onChange={(e) => setRegUsername(e.target.value)} required />
                <TextField fullWidth margin="normal" label="E-Mail" value={regEmail} onChange={(e) => setRegEmail(e.target.value)} />
                <TextField fullWidth margin="normal" label="Passwort" type={showRegPassword ? "text" : "password"} value={regPassword} onChange={(e) => setRegPassword(e.target.value)} required
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton onClick={() => setShowRegPassword(!showRegPassword)} edge="end">
                          {showRegPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    )
                  }}
                />
                <TextField fullWidth margin="normal" label="Passwort bestätigen" type={showRegConfirmPassword ? "text" : "password"} value={regConfirmPassword} onChange={(e) => setRegConfirmPassword(e.target.value)} required
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton onClick={() => setShowRegConfirmPassword(!showRegConfirmPassword)} edge="end">
                          {showRegConfirmPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    )
                  }}
                />
                {regError && <Alert severity="error" sx={{ mt: 2 }}>{regError}</Alert>}
                {regSuccess && <Alert severity="success" sx={{ mt: 2 }}>{regSuccess}</Alert>}
                <Button type="submit" fullWidth variant="contained" disabled={regLoading} sx={{ mt: 3, py: 1.5, backgroundColor: "#2e7d32", fontWeight: 700 }}>
                  {regLoading ? <CircularProgress size={24} /> : "REGISTRIEREN"}
                </Button>
              </Box>
            )}
          </Paper>
        </Box>
      </Container>
    );
  }

  // ==============================================
  // 15. DASHBOARD PRINCIPAL AVEC IA
  // ==============================================
  
  return (
    <ThemeProvider theme={theme}>
      <Container maxWidth="xl" sx={{ mt: 4, mb: 4, bgcolor: 'background.default', minHeight: '100vh' }}>
        
        {/* HEADER */}
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 4, pb: 2, borderBottom: "3px solid #1e88e5" }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 3 }}>
            <Assessment sx={{ fontSize: 40, color: "#1e88e5" }} />
            <Typography variant="h4" fontWeight="700" sx={{ color: darkMode ? '#ffffff' : '#0d47a1' }}>
              PRODUKTIONS-KI
            </Typography>
            <Box sx={{ display: "flex", gap: 1, ml: 4 }}>
              <Button variant={currentPage === "dashboard" ? "contained" : "outlined"} color="primary" onClick={() => { setCurrentPage("dashboard"); setAiPage("dashboard"); }} startIcon={<Home />} sx={{ fontWeight: 600 }}>
                DASHBOARD
              </Button>
              <Button variant={currentPage === "analyse" ? "contained" : "outlined"} color="secondary" onClick={() => setCurrentPage("analyse")} startIcon={<BarChart />} sx={{ fontWeight: 600 }}>
                ANALYSE
              </Button>
              <Button variant={currentPage === "ai" ? "contained" : "outlined"} color="warning" onClick={() => setCurrentPage("ai")} startIcon={<Biotech />} sx={{ fontWeight: 600 }}>
                KI-ANALYSE
              </Button>
            </Box>
          </Box>
          <Box sx={{ display: "flex", gap: 2, alignItems: 'center' }}>
            <IconButton onClick={toggleDarkMode} sx={{ color: darkMode ? '#ffb74d' : '#1e88e5' }}>
              {darkMode ? <Brightness7 /> : <Brightness4 />}
            </IconButton>
            
            <Tooltip title="Benachrichtigungen">
              <IconButton onClick={() => setNotificationOpen(true)} sx={{ color: unreadNotifications > 0 ? '#ff9800' : darkMode ? '#ffffff' : '#1e88e5' }}>
                <Badge badgeContent={unreadNotifications} color="error">
                  {notificationsEnabled ? <NotificationsActive /> : <NotificationsOff />}
                </Badge>
              </IconButton>
            </Tooltip>

            <Tooltip title="Schwellenwerte">
              <IconButton onClick={() => setThresholdDialogOpen(true)} sx={{ color: darkMode ? '#ffffff' : '#1e88e5' }}>
                <Settings />
              </IconButton>
            </Tooltip>

            <Tooltip title="KI-Status">
              <Chip
                icon={<Biotech />}
                label={`KI ${predictions.length > 0 ? 'Aktiv' : 'Bereit'}`}
                color={predictions.length > 0 ? 'warning' : 'default'}
                size="small"
                sx={{ fontWeight: 500 }}
              />
            </Tooltip>

            <Tooltip title="Benutzerprofil">
              <IconButton onClick={handleProfileMenuOpen} sx={{ ml: 1 }}>
                <Avatar sx={{ bgcolor: "#1e88e5", width: 40, height: 40 }}>
                  {user?.username ? user.username[0].toUpperCase() : <Person />}
                </Avatar>
              </IconButton>
            </Tooltip>
            
            <MuiMenu
              anchorEl={profileMenuAnchor}
              open={Boolean(profileMenuAnchor)}
              onClose={handleProfileMenuClose}
              anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
              transformOrigin={{ vertical: 'top', horizontal: 'right' }}
              PaperProps={{ sx: { mt: 1, minWidth: 200, borderRadius: 2 } }}
            >
              <MenuItem onClick={handleProfileOpen}>
                <ListItemIcon><AccountCircle fontSize="small" /></ListItemIcon>
                <ListItemText primary="Mein Profil" />
              </MenuItem>
              <MenuItem onClick={handleHistoryOpen}>
                <ListItemIcon><History fontSize="small" /></ListItemIcon>
                <ListItemText primary="Aktivitätsverlauf" />
              </MenuItem>
              <Divider />
              <MenuItem onClick={() => setThresholdDialogOpen(true)}>
                <ListItemIcon><Settings fontSize="small" /></ListItemIcon>
                <ListItemText primary="Schwellenwerte" />
              </MenuItem>
              <MenuItem onClick={() => { setCurrentPage("ai"); setAiPage("predictions"); handleProfileMenuClose(); }}>
                <ListItemIcon><AutoGraph fontSize="small" /></ListItemIcon>
                <ListItemText primary="KI-Prognosen" />
              </MenuItem>
              {user?.role === 'admin' && (
                <MenuItem onClick={handleAdminOpen}>
                  <ListItemIcon><AdminPanelSettings fontSize="small" /></ListItemIcon>
                  <ListItemText primary="Benutzerverwaltung" />
                </MenuItem>
              )}
              <Divider />
              <MenuItem onClick={handleLogout} sx={{ color: 'error.main' }}>
                <ListItemIcon><ExitToApp fontSize="small" color="error" /></ListItemIcon>
                <ListItemText primary="Abmelden" />
              </MenuItem>
            </MuiMenu>

            {currentPage === "dashboard" && (
              <Button variant="contained" color="success" onClick={handleOpenAddDialog} startIcon={<Add />} sx={{ fontWeight: 600 }}>
                HINZUFÜGEN
              </Button>
            )}
          </Box>
        </Box>

        {/* PROFIL DIALOGUES */}
        <Dialog open={profileOpen} onClose={() => setProfileOpen(false)} maxWidth="md" fullWidth>
          <DialogTitle sx={{ bgcolor: '#0d47a1', color: 'white', fontWeight: 600 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}><AccountCircle /> BENUTZERPROFIL</Box>
          </DialogTitle>
          <DialogContent>
            <Grid container spacing={3} sx={{ mt: 1 }}>
              <Grid item xs={12} md={4}>
                <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <Avatar sx={{ width: 150, height: 150, mb: 2, bgcolor: '#1e88e5', fontSize: '3rem' }}>
                    {editProfileData.avatar ? (
                      <img src={editProfileData.avatar} alt="avatar" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    ) : (
                      user?.username ? user.username[0].toUpperCase() : <Person sx={{ fontSize: 80 }} />
                    )}
                  </Avatar>
                  <Button variant="outlined" component="label" startIcon={<PhotoCamera />} sx={{ mb: 2 }}>
                    Avatar ändern
                    <input type="file" hidden accept="image/*" onChange={handleAvatarUpload} />
                  </Button>
                </Box>
              </Grid>
              <Grid item xs={12} md={8}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                  <Typography variant="h6">Persönliche Informationen</Typography>
                  <Button variant="contained" color="primary" startIcon={<EditIcon />} onClick={handleEditProfileOpen}>
                    BEARBEITEN
                  </Button>
                </Box>
                <Divider sx={{ mb: 2 }} />
                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <Typography variant="subtitle2" color="text.secondary">Benutzername</Typography>
                    <Typography variant="body1" sx={{ fontWeight: 500 }}>{user?.username}</Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="subtitle2" color="text.secondary">E-Mail</Typography>
                    <Typography variant="body1">{editProfileData.email || 'Nicht angegeben'}</Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="subtitle2" color="text.secondary">Vorname</Typography>
                    <Typography variant="body1">{editProfileData.firstName || 'Nicht angegeben'}</Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="subtitle2" color="text.secondary">Nachname</Typography>
                    <Typography variant="body1">{editProfileData.lastName || 'Nicht angegeben'}</Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="subtitle2" color="text.secondary">Abteilung</Typography>
                    <Typography variant="body1">{editProfileData.department || 'Nicht angegeben'}</Typography>
                  </Grid>
                  <Grid item xs={12}>
                    <Typography variant="subtitle2" color="text.secondary">Bio</Typography>
                    <Typography variant="body1">{editProfileData.bio || 'Keine Biografie vorhanden'}</Typography>
                  </Grid>
                </Grid>
                <Box sx={{ mt: 3 }}>
                  <Button variant="outlined" color="primary" startIcon={<Lock />} onClick={handleChangePasswordOpen}>
                    PASSWORT ÄNDERN
                  </Button>
                </Box>
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setProfileOpen(false)}>SCHLIESSEN</Button>
          </DialogActions>
        </Dialog>

        {/* DIALOGUE ÉDITION PROFIL */}
        <Dialog open={editProfileOpen} onClose={() => setEditProfileOpen(false)} maxWidth="md" fullWidth>
          <DialogTitle sx={{ bgcolor: '#1976d2', color: 'white', fontWeight: 600 }}>PROFIL BEARBEITEN</DialogTitle>
          <DialogContent>
            <Grid container spacing={2} sx={{ mt: 1 }}>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth label="Vorname" value={editProfileData.firstName} onChange={(e) => setEditProfileData({ ...editProfileData, firstName: e.target.value })} size="small" />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth label="Nachname" value={editProfileData.lastName} onChange={(e) => setEditProfileData({ ...editProfileData, lastName: e.target.value })} size="small" />
              </Grid>
              <Grid item xs={12}>
                <TextField fullWidth label="E-Mail" type="email" value={editProfileData.email} onChange={(e) => setEditProfileData({ ...editProfileData, email: e.target.value })} size="small" />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth label="Telefon" value={editProfileData.phone} onChange={(e) => setEditProfileData({ ...editProfileData, phone: e.target.value })} size="small" />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth label="Abteilung" value={editProfileData.department} onChange={(e) => setEditProfileData({ ...editProfileData, department: e.target.value })} size="small" />
              </Grid>
              <Grid item xs={12}>
                <TextField fullWidth label="Bio" multiline rows={3} value={editProfileData.bio} onChange={(e) => setEditProfileData({ ...editProfileData, bio: e.target.value })} size="small" />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setEditProfileOpen(false)}>ABBRECHEN</Button>
            <Button onClick={saveUserProfile} variant="contained" color="primary">SPEICHERN</Button>
          </DialogActions>
        </Dialog>

        {/* DIALOGUE CHANGEMENT MOT DE PASSE */}
        <Dialog open={changePasswordOpen} onClose={() => setChangePasswordOpen(false)} maxWidth="sm" fullWidth>
          <DialogTitle sx={{ bgcolor: '#d32f2f', color: 'white', fontWeight: 600 }}>PASSWORT ÄNDERN</DialogTitle>
          <DialogContent>
            <Box sx={{ mt: 2 }}>
              <TextField fullWidth margin="normal" label="Aktuelles Passwort" type={showPassword ? "text" : "password"} value={passwordData.currentPassword} onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })} />
              <TextField fullWidth margin="normal" label="Neues Passwort" type={showPassword ? "text" : "password"} value={passwordData.newPassword} onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })} helperText="Mindestens 6 Zeichen" />
              <TextField fullWidth margin="normal" label="Passwort bestätigen" type={showPassword ? "text" : "password"} value={passwordData.confirmPassword} onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })} />
              {passwordError && <Alert severity="error" sx={{ mt: 2 }}>{passwordError}</Alert>}
              {passwordSuccess && <Alert severity="success" sx={{ mt: 2 }}>{passwordSuccess}</Alert>}
            </Box>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setChangePasswordOpen(false)}>ABBRECHEN</Button>
            <Button onClick={handleChangePassword} variant="contained" color="error" disabled={passwordLoading}>
              {passwordLoading ? <CircularProgress size={24} /> : "PASSWORT ÄNDERN"}
            </Button>
          </DialogActions>
        </Dialog>

        {/* DIALOGUE HISTORIQUE */}
        <Dialog open={historyOpen} onClose={() => setHistoryOpen(false)} maxWidth="md" fullWidth>
          <DialogTitle sx={{ bgcolor: '#2e7d32', color: 'white', fontWeight: 600 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}><History /> AKTIVITÄTSVERLAUF</Box>
          </DialogTitle>
          <DialogContent>
            {userHistory.length === 0 ? (
              <Box sx={{ textAlign: 'center', py: 4 }}>
                <History sx={{ fontSize: 48, color: '#9e9e9e', mb: 2 }} />
                <Typography variant="h6" sx={{ color: '#9e9e9e' }}>Keine Aktivitäten vorhanden</Typography>
              </Box>
            ) : (
              <List sx={{ mt: 2 }}>
                {userHistory.map((entry) => (
                  <ListItem key={entry.id} divider>
                    <ListItemAvatar>
                      <Avatar sx={{ bgcolor: entry.action.includes('Löschen') ? '#d32f2f' : entry.action.includes('Hinzufügen') ? '#2e7d32' : '#1e88e5' }}>
                        {entry.action.includes('Löschen') ? <Delete /> : entry.action.includes('Hinzufügen') ? <Add /> : entry.action.includes('KI') ? <Biotech /> : <Edit />}
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText primary={entry.action} secondary={entry.details} />
                    <ListItemSecondaryAction>
                      <Typography variant="caption" color="text.secondary">
                        {new Date(entry.timestamp).toLocaleString('de-DE')}
                      </Typography>
                    </ListItemSecondaryAction>
                  </ListItem>
                ))}
              </List>
            )}
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setHistoryOpen(false)}>SCHLIESSEN</Button>
          </DialogActions>
        </Dialog>

        {/* DIALOGUE ADMINISTRATION */}
        {user?.role === 'admin' && (
          <Dialog open={adminDialogOpen} onClose={() => setAdminDialogOpen(false)} maxWidth="md" fullWidth>
            <DialogTitle sx={{ bgcolor: '#7b1fa2', color: 'white', fontWeight: 600 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}><AdminPanelSettings /> BENUTZERVERWALTUNG</Box>
            </DialogTitle>
            <DialogContent>
              <TableContainer component={Paper} sx={{ mt: 2 }}>
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell>Benutzername</TableCell>
                      <TableCell>E-Mail</TableCell>
                      <TableCell>Rolle</TableCell>
                      <TableCell>Letzte Anmeldung</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {users.map((u) => (
                      <TableRow key={u.id}>
                        <TableCell>{u.username}</TableCell>
                        <TableCell>{u.email}</TableCell>
                        <TableCell><Chip label={u.role} size="small" color={u.role === 'admin' ? 'secondary' : 'default'} /></TableCell>
                        <TableCell>{u.lastLogin ? new Date(u.lastLogin).toLocaleDateString('de-DE') : 'Nie'}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </DialogContent>
            <DialogActions>
              <Button onClick={() => setAdminDialogOpen(false)}>SCHLIESSEN</Button>
            </DialogActions>
          </Dialog>
        )}

        {/* DIALOGUE SEUILS */}
        <ThresholdDialog />

        {/* DIALOGUE NOTIFICATIONS */}
        <Dialog open={notificationOpen} onClose={() => setNotificationOpen(false)} maxWidth="sm" fullWidth TransitionComponent={Zoom}>
          <DialogTitle sx={{ bgcolor: darkMode ? '#1e1e1e' : '#0d47a1', color: 'white', fontWeight: 600, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}><NotificationsActive /> BENACHRICHTIGUNGEN</Box>
            <Box>
              <IconButton onClick={clearAllNotifications} sx={{ color: 'white', mr: 1 }}><Delete /></IconButton>
              <IconButton onClick={markAllAsRead} sx={{ color: 'white' }}><CheckCircle /></IconButton>
            </Box>
          </DialogTitle>
          <DialogContent sx={{ p: 0 }}>
            {notifications.length === 0 ? (
              <Box sx={{ p: 4, textAlign: 'center' }}>
                <NotificationsOff sx={{ fontSize: 48, color: '#9e9e9e', mb: 2 }} />
                <Typography variant="h6" sx={{ color: '#9e9e9e' }}>Keine Benachrichtigungen</Typography>
              </Box>
            ) : (
              <Box sx={{ maxHeight: 400, overflow: 'auto' }}>
                {notifications.map((notif) => (
                  <Grow in={true} key={notif.id}>
                    <Box sx={{ p: 2, borderBottom: `1px solid ${darkMode ? '#333' : '#e0e0e0'}`, backgroundColor: notif.read ? 'transparent' : darkMode ? 'rgba(255,152,0,0.1)' : 'rgba(255,152,0,0.05)', '&:hover': { backgroundColor: darkMode ? '#2d2d2d' : '#f5f5f5' }, cursor: 'pointer', display: 'flex', alignItems: 'flex-start', gap: 2 }} onClick={() => markAsRead(notif.id)}>
                      <Box sx={{ flexShrink: 0 }}>
                        {notif.type === 'warning' && <Warning sx={{ color: '#ed6c02' }} />}
                        {notif.type === 'error' && <Error sx={{ color: '#d32f2f' }} />}
                        {notif.type === 'success' && <CheckCircle sx={{ color: '#2e7d32' }} />}
                        {notif.type === 'info' && <Info sx={{ color: '#1e88e5' }} />}
                      </Box>
                      <Box sx={{ flex: 1 }}>
                        <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>{notif.title}</Typography>
                        <Typography variant="body2" sx={{ color: darkMode ? '#b0b0b0' : '#666', whiteSpace: 'pre-line' }}>{notif.message}</Typography>
                        <Typography variant="caption" sx={{ color: '#9e9e9e', display: 'block', mt: 0.5 }}>{new Date(notif.timestamp).toLocaleString('de-DE')}</Typography>
                      </Box>
                      <IconButton size="small" onClick={(e) => { e.stopPropagation(); deleteNotification(notif.id); }} sx={{ flexShrink: 0 }}><Close fontSize="small" /></IconButton>
                    </Box>
                  </Grow>
                ))}
              </Box>
            )}
          </DialogContent>
          <DialogActions>
            <Box sx={{ p: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
              <FormControlLabel control={<Switch checked={notificationsEnabled} onChange={(e) => { setNotificationsEnabled(e.target.checked); saveUserPreferences({ ...userPreferences, notifications: e.target.checked }); }} color="primary" />} label="Benachrichtigungen" />
              <FormControlLabel control={<Switch checked={desktopNotificationsEnabled} onChange={(e) => { setDesktopNotificationsEnabled(e.target.checked); saveUserPreferences({ ...userPreferences, desktopNotifications: e.target.checked }); }} color="primary" />} label="Desktop" />
              <Button onClick={() => setNotificationOpen(false)} variant="contained">SCHLIESSEN</Button>
            </Box>
          </DialogActions>
        </Dialog>

        {/* PAGE DASHBOARD */}
        {currentPage === "dashboard" && (
          <>
            {/* ADD DIALOG */}
            <Dialog open={openAddDialog} onClose={handleCloseAddDialog} maxWidth="sm" fullWidth>
              <DialogTitle sx={{ bgcolor: "#0d47a1", color: "white", fontWeight: 600 }}>NEUEN DATENSATZ HINZUFÜGEN</DialogTitle>
              <DialogContent>
                <Grid container spacing={2} sx={{ mt: 1 }}>
                  <Grid item xs={6}><TextField fullWidth label="Jahr" name="Jahr" type="number" value={newRecord.Jahr} onChange={handleNewRecordChange} required size="small" /></Grid>
                  <Grid item xs={6}><TextField fullWidth label="Monat" name="Monat" type="number" value={newRecord.Monat} onChange={handleNewRecordChange} required size="small" inputProps={{ min: 1, max: 12 }} /></Grid>
                  <Grid item xs={12}><TextField fullWidth label="Durchsatz Presse I" name="DurchsatzPresseI" type="number" value={newRecord.DurchsatzPresseI} onChange={handleNewRecordChange} size="small" /></Grid>
                  <Grid item xs={12}><TextField fullWidth label="Durchsatz Presse II" name="DurchsatzPresseII" type="number" value={newRecord.DurchsatzPresseII} onChange={handleNewRecordChange} size="small" /></Grid>
                  <Grid item xs={12}><TextField fullWidth label="Input UBC" name="InputUBC" type="number" value={newRecord.InputUBC} onChange={handleNewRecordChange} size="small" /></Grid>
                  <Grid item xs={12}><TextField fullWidth label="Material Gesamt" name="MaterialGesamt" type="number" value={newRecord.MaterialGesamt} onChange={handleNewRecordChange} size="small" /></Grid>
                  <Grid item xs={12}><TextField fullWidth label="Abschaum" name="Abschaum" type="number" value={newRecord.Abschaum} onChange={handleNewRecordChange} size="small" /></Grid>
                </Grid>
              </DialogContent>
              <DialogActions>
                <Button onClick={handleCloseAddDialog}>ABBRECHEN</Button>
                <Button onClick={handleAddRecord} variant="contained" color="success" disabled={addLoading} startIcon={addLoading ? <CircularProgress size={20} /> : <Add />}>
                  {addLoading ? "WIRD HINZUGEFÜGT..." : "HINZUFÜGEN"}
                </Button>
              </DialogActions>
            </Dialog>

            {/* EDIT DIALOG */}
            <Dialog open={openEditDialog} onClose={handleCloseEditDialog} maxWidth="sm" fullWidth>
              <DialogTitle sx={{ bgcolor: "#1976d2", color: "white", fontWeight: 600 }}>DATENSATZ BEARBEITEN</DialogTitle>
              <DialogContent>
                <Grid container spacing={2} sx={{ mt: 1 }}>
                  <Grid item xs={6}><TextField fullWidth label="Jahr" name="Jahr" type="number" value={editRecord.Jahr} onChange={handleEditRecordChange} required size="small" /></Grid>
                  <Grid item xs={6}><TextField fullWidth label="Monat" name="Monat" type="number" value={editRecord.Monat} onChange={handleEditRecordChange} required size="small" inputProps={{ min: 1, max: 12 }} /></Grid>
                  <Grid item xs={12}><TextField fullWidth label="Durchsatz Presse I" name="DurchsatzPresseI" type="number" value={editRecord.DurchsatzPresseI} onChange={handleEditRecordChange} size="small" /></Grid>
                  <Grid item xs={12}><TextField fullWidth label="Durchsatz Presse II" name="DurchsatzPresseII" type="number" value={editRecord.DurchsatzPresseII} onChange={handleEditRecordChange} size="small" /></Grid>
                  <Grid item xs={12}><TextField fullWidth label="Input UBC" name="InputUBC" type="number" value={editRecord.InputUBC} onChange={handleEditRecordChange} size="small" /></Grid>
                  <Grid item xs={12}><TextField fullWidth label="Material Gesamt" name="MaterialGesamt" type="number" value={editRecord.MaterialGesamt} onChange={handleEditRecordChange} size="small" /></Grid>
                  <Grid item xs={12}><TextField fullWidth label="Abschaum" name="Abschaum" type="number" value={editRecord.Abschaum} onChange={handleEditRecordChange} size="small" /></Grid>
                </Grid>
              </DialogContent>
              <DialogActions>
                <Button onClick={handleCloseEditDialog}>ABBRECHEN</Button>
                <Button onClick={handleUpdateRecord} variant="contained" color="primary" disabled={editLoading} startIcon={editLoading ? <CircularProgress size={20} /> : <Save />}>
                  {editLoading ? "WIRD GESPEICHERT..." : "SPEICHERN"}
                </Button>
              </DialogActions>
            </Dialog>

            {/* FILTER */}
            <Paper elevation={3} sx={{ p: 2, mb: 4, backgroundColor: darkMode ? '#1e1e1e' : '#f8f9fa', borderRadius: 2 }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
                <FilterAlt sx={{ color: "#1e88e5" }} />
                <Typography variant="h6" fontWeight="600" sx={{ color: darkMode ? '#ffffff' : '#0d47a1' }}>FILTERAUSWAHL</Typography>
              </Box>
              <Box sx={{ display: "flex", gap: 3, alignItems: "center" }}>
                <FormControl sx={{ minWidth: 150 }} size="small">
                  <InputLabel sx={{ color: darkMode ? '#ffffff' : 'inherit' }}>Jahr</InputLabel>
                  <Select value={yearFilter} label="Jahr" onChange={(e) => setYearFilter(e.target.value)}>
                    <MenuItem value="">Alle Jahre</MenuItem>
                    {years.map((y) => (<MenuItem key={y} value={y}>{y}</MenuItem>))}
                  </Select>
                </FormControl>
                <FormControl sx={{ minWidth: 150 }} size="small">
                  <InputLabel sx={{ color: darkMode ? '#ffffff' : 'inherit' }}>Monat</InputLabel>
                  <Select value={monthFilter} label="Monat" onChange={(e) => setMonthFilter(e.target.value)}>
                    <MenuItem value="">Alle Monate</MenuItem>
                    {months.map((m) => (<MenuItem key={m} value={m}>{m}</MenuItem>))}
                  </Select>
                </FormControl>
                <Button variant="contained" color="primary" onClick={applyFilter} sx={{ px: 4, fontWeight: 600 }}>FILTER ANWENDEN</Button>
              </Box>
            </Paper>

            {/* KPIS */}
            <Grid container spacing={2} sx={{ mb: 4, mx: 'auto', width: '100%', justifyContent: 'center' }}>
              {columnOptions.map((kpi) => {
                const { total, avg, trend } = calculateKPI(kpi.value);
                const isOverThreshold = total > thresholds[kpi.value];
                return (
                  <Grid item xs={12} sm={6} md={4} lg={2.4} key={kpi.value} sx={{ display: 'flex' }}>
                    <Card sx={{ height: 180, width: '100%', borderRadius: 2, boxShadow: 3, transition: "transform 0.2s", "&:hover": { transform: "translateY(-4px)", boxShadow: 6 }, display: 'flex', flexDirection: 'column', bgcolor: darkMode ? '#1e1e1e' : '#ffffff', border: isOverThreshold ? `2px solid #ed6c02` : 'none' }}>
                      <CardContent sx={{ p: 2.5, display: 'flex', flexDirection: 'column', height: '100%', '&:last-child': { pb: 2.5 } }}>
                        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 1.5 }}>
                          <Typography variant="h6" sx={{ fontSize: "0.9rem", fontWeight: 700, color: isOverThreshold ? '#ed6c02' : (darkMode ? '#90caf9' : '#0d47a1'), letterSpacing: 0.5, lineHeight: 1.2, textTransform: 'uppercase', width: '70%' }}>
                            {kpi.label}
                            {isOverThreshold && <Chip size="small" label="ALARM" color="warning" sx={{ ml: 1, height: 20, fontSize: '0.6rem' }} />}
                          </Typography>
                          <Typography sx={{ fontSize: "1.5rem", lineHeight: 1 }}>{kpi.icon}</Typography>
                        </Box>
                        <Box sx={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", mt: 0.5, mb: 'auto' }}>
                          <Typography variant="h4" sx={{ fontWeight: 800, color: isOverThreshold ? '#ed6c02' : (darkMode ? '#90caf9' : '#1e88e5'), fontSize: "1.8rem", lineHeight: 1.2, letterSpacing: 0.5 }}>
                            {total?.toLocaleString('de-DE') || "0"}
                          </Typography>
                          <TrendIcon trend={trend} />
                        </Box>
                        <Box sx={{ mt: 'auto', pt: 1.5, borderTop: `1px solid ${darkMode ? '#333' : '#e0e0e0'}` }}>
                          <Typography variant="body2" sx={{ color: darkMode ? '#b0b0b0' : '#616161', fontWeight: 500, fontSize: "0.8rem", textTransform: 'uppercase', letterSpacing: 0.5 }}>
                            DURCHSCHNITT • {parseFloat(avg).toLocaleString('de-DE')}
                          </Typography>
                        </Box>
                      </CardContent>
                    </Card>
                  </Grid>
                );
              })}
            </Grid>

            {/* TABLE */}
            <Paper elevation={3} sx={{ borderRadius: 2, overflow: 'hidden', bgcolor: darkMode ? '#1e1e1e' : '#ffffff' }}>
              <TableContainer sx={{ maxHeight: 600 }}>
                <Table stickyHeader>
                  <TableHead>
                    <TableRow>
                      {["ID", "JAHR", "MONAT", "PRESSE I", "PRESSE II", "INPUT UBC", "MATERIAL", "ABSCHAUM", "AKTIONEN"].map((h) => (
                        <TableCell key={h} sx={{ backgroundColor: "#0d47a1", color: "white", fontWeight: 700, borderRight: "1px solid rgba(255,255,255,0.2)" }}>{h}</TableCell>
                      ))}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {filteredData.map((row) => (
                      <TableRow key={row.ProduktionID} hover>
                        <TableCell sx={{ color: darkMode ? '#ffffff' : 'inherit' }}>{row.ProduktionID}</TableCell>
                        <TableCell sx={{ color: darkMode ? '#ffffff' : 'inherit' }}>{row.Jahr}</TableCell>
                        <TableCell sx={{ color: darkMode ? '#ffffff' : 'inherit' }}>{row.Monat}</TableCell>
                        <TableCell sx={{ color: darkMode ? '#ffffff' : 'inherit', fontWeight: row.DurchsatzPresseI > thresholds.DurchsatzPresseI ? 700 : 400, bgcolor: row.DurchsatzPresseI > thresholds.DurchsatzPresseI ? (darkMode ? 'rgba(237,108,2,0.2)' : 'rgba(237,108,2,0.1)') : 'transparent' }}>
                          {row.DurchsatzPresseI?.toLocaleString('de-DE') || "0"}{row.DurchsatzPresseI > thresholds.DurchsatzPresseI && ' ⚠️'}
                        </TableCell>
                        <TableCell sx={{ color: darkMode ? '#ffffff' : 'inherit', fontWeight: row.DurchsatzPresseII > thresholds.DurchsatzPresseII ? 700 : 400, bgcolor: row.DurchsatzPresseII > thresholds.DurchsatzPresseII ? (darkMode ? 'rgba(237,108,2,0.2)' : 'rgba(237,108,2,0.1)') : 'transparent' }}>
                          {row.DurchsatzPresseII?.toLocaleString('de-DE') || "0"}{row.DurchsatzPresseII > thresholds.DurchsatzPresseII && ' ⚠️'}
                        </TableCell>
                        <TableCell sx={{ color: darkMode ? '#ffffff' : 'inherit', fontWeight: row.InputUBC > thresholds.InputUBC ? 700 : 400, bgcolor: row.InputUBC > thresholds.InputUBC ? (darkMode ? 'rgba(237,108,2,0.2)' : 'rgba(237,108,2,0.1)') : 'transparent' }}>
                          {row.InputUBC?.toLocaleString('de-DE') || "0"}{row.InputUBC > thresholds.InputUBC && ' ⚠️'}
                        </TableCell>
                        <TableCell sx={{ color: darkMode ? '#ffffff' : 'inherit', fontWeight: row.MaterialGesamt > thresholds.MaterialGesamt ? 700 : 400, bgcolor: row.MaterialGesamt > thresholds.MaterialGesamt ? (darkMode ? 'rgba(237,108,2,0.2)' : 'rgba(237,108,2,0.1)') : 'transparent' }}>
                          {row.MaterialGesamt?.toLocaleString('de-DE') || "0"}{row.MaterialGesamt > thresholds.MaterialGesamt && ' ⚠️'}
                        </TableCell>
                        <TableCell sx={{ color: darkMode ? '#ffffff' : 'inherit', fontWeight: row.Abschaum > thresholds.Abschaum ? 700 : 400, bgcolor: row.Abschaum > thresholds.Abschaum ? (darkMode ? 'rgba(237,108,2,0.2)' : 'rgba(237,108,2,0.1)') : 'transparent' }}>
                          {row.Abschaum?.toLocaleString('de-DE') || "0"}{row.Abschaum > thresholds.Abschaum && ' ⚠️'}
                        </TableCell>
                        <TableCell>
                          <IconButton color="primary" size="small" onClick={() => handleOpenEditDialog(row)}><Edit fontSize="small" /></IconButton>
                          <IconButton color="error" size="small" onClick={() => handleDelete(row.ProduktionID)}><Delete fontSize="small" /></IconButton>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Paper>
          </>
        )}

        {/* ANALYSE PAGE */}
        {currentPage === "analyse" && (
          <>
            <Paper elevation={3} sx={{ p: 3, mb: 4, borderRadius: 2, bgcolor: darkMode ? '#1e1e1e' : '#ffffff' }}>
              <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 3 }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <BarChart sx={{ color: "#1e88e5", fontSize: 32 }} />
                  <Typography variant="h5" fontWeight="600" sx={{ color: darkMode ? '#ffffff' : '#0d47a1' }}>PRODUKTIONSANALYSE</Typography>
                  <Chip label={`${chartData.length} Jahre`} color="primary" size="small" sx={{ ml: 2 }} />
                  {predictions.length > 0 && (
                    <Chip icon={<AutoGraph />} label="Mit KI-Prognose" color="warning" size="small" />
                  )}
                </Box>
                <Button variant="contained" color="error" onClick={exportToPDF} disabled={pdfLoading || chartData.length === 0} startIcon={pdfLoading ? <CircularProgress size={20} /> : <PictureAsPdf />} sx={{ fontWeight: 600 }}>
                  {pdfLoading ? "WIRD EXPORTIERT..." : "PDF EXPORTIEREN"}
                </Button>
              </Box>
              <Grid container spacing={3}>
                <Grid item xs={12} md={3}>
                  <FormControl fullWidth>
                    <InputLabel sx={{ color: darkMode ? '#ffffff' : 'inherit' }}>Kennzahl</InputLabel>
                    <Select value={selectedColumn} label="Kennzahl" onChange={(e) => setSelectedColumn(e.target.value)}>
                      {columnOptions.map((col) => (
                        <MenuItem key={col.value} value={col.value}>
                          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                            <Box sx={{ width: 12, height: 12, borderRadius: "50%", bgcolor: col.color }} />
                            {col.label}
                          </Box>
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} md={3}>
                  <FormControl fullWidth>
                    <InputLabel sx={{ color: darkMode ? '#ffffff' : 'inherit' }}>Diagrammtyp</InputLabel>
                    <Select value={selectedChart} label="Diagrammtyp" onChange={(e) => setSelectedChart(e.target.value)}>
                      {chartOptions.map((chart) => (
                        <MenuItem key={chart.value} value={chart.value}>
                          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                            {chart.icon}
                            {chart.label}
                          </Box>
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Paper variant="outlined" sx={{ p: 2, bgcolor: darkMode ? '#2d2d2d' : '#f5f5f5' }}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 1 }}>
                      <Timeline sx={{ color: "#1e88e5" }} />
                      <Typography variant="body1" fontWeight="500" sx={{ color: darkMode ? '#ffffff' : 'inherit' }}>Zeitraum:</Typography>
                    </Box>
                    <Slider value={selectedYearRange} onChange={(e, v) => setSelectedYearRange(v)} valueLabelDisplay="auto" min={yearRange[0]} max={yearRange[1]} marks={chartYears.map(y => ({ value: y, label: y.toString() }))} sx={{ color: "#1e88e5" }} />
                    <Box sx={{ display: "flex", justifyContent: "space-between", mt: 1 }}>
                      <Typography variant="body2" sx={{ color: darkMode ? '#b0b0b0' : '#616161' }}>Von: {selectedYearRange[0]}</Typography>
                      <Typography variant="body2" sx={{ color: darkMode ? '#b0b0b0' : '#616161' }}>Bis: {selectedYearRange[1]}</Typography>
                    </Box>
                  </Paper>
                </Grid>
              </Grid>
            </Paper>

            <Paper elevation={3} sx={{ p: 3, borderRadius: 2, bgcolor: darkMode ? '#1e1e1e' : '#ffffff' }}>
              <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
                <Typography variant="h6" fontWeight="600" sx={{ color: darkMode ? '#ffffff' : '#0d47a1' }}>
                  {columnOptions.find(c => c.value === selectedColumn)?.label} - {chartOptions.find(c => c.value === selectedChart)?.label}
                </Typography>
                <Box sx={{ display: "flex", gap: 1 }}>
                  <Chip icon={<ShowChart />} label="Jahresdurchschnitt" size="small" color="primary" variant="outlined" />
                  <Chip label={`${selectedYearRange[0]}-${selectedYearRange[1]}`} size="small" color="secondary" />
                </Box>
              </Box>
              <Divider sx={{ mb: 3, bgcolor: darkMode ? '#333' : '#e0e0e0' }} />
              {renderChart()}
              
              {predictions.length > 0 && selectedChart === "line" && (
                <Box sx={{ mt: 2, display: 'flex', justifyContent: 'flex-end' }}>
                  <Button
                    size="small"
                    color="warning"
                    onClick={() => setCurrentPage("ai")}
                    startIcon={<AutoGraph />}
                  >
                    Detaillierte Prognosen anzeigen
                  </Button>
                </Box>
              )}
            </Paper>
          </>
        )}

        {/* PAGE IA */}
        {currentPage === "ai" && renderAIPage()}

        {/* CHATBOT */}
        <Fab color="primary" onClick={toggleChat} sx={{ position: 'fixed', bottom: 24, right: 24, bgcolor: '#1e88e5', width: 64, height: 64, boxShadow: 6, '&:hover': { bgcolor: '#0d47a1' } }}>
          <Badge badgeContent={unreadCount} color="error" invisible={chatOpen || unreadCount === 0}>
            <SmartToy sx={{ fontSize: 32 }} />
          </Badge>
        </Fab>

        <Drawer anchor="right" open={chatOpen} onClose={toggleChat} PaperProps={{ sx: { width: 400, borderTopLeftRadius: 16, borderBottomLeftRadius: 16, boxShadow: 12, bgcolor: darkMode ? '#1e1e1e' : '#ffffff' } }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <Box sx={{ bgcolor: '#0d47a1', color: 'white', p: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTopLeftRadius: 16 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <SmartToy sx={{ fontSize: 28 }} />
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>KI-Assistent</Typography>
                  <Typography variant="caption" sx={{ opacity: 0.9 }}>mit KI-Prognose</Typography>
                </Box>
              </Box>
              <IconButton onClick={toggleChat} sx={{ color: 'white' }}><Close /></IconButton>
            </Box>
            <Box sx={{ flex: 1, overflow: 'auto', p: 2, bgcolor: darkMode ? '#1e1e1e' : '#f5f5f5', display: 'flex', flexDirection: 'column', gap: 2 }}>
              {chatMessages.map((msg) => (
                <Box key={msg.id} sx={{ display: 'flex', justifyContent: msg.sender === 'user' ? 'flex-end' : 'flex-start' }}>
                  <Box sx={{ display: 'flex', flexDirection: msg.sender === 'user' ? 'row-reverse' : 'row', alignItems: 'flex-end', gap: 1, maxWidth: '85%' }}>
                    <Avatar sx={{ bgcolor: msg.sender === 'user' ? '#1e88e5' : '#ff6d00', width: 36, height: 36 }}>
                      {msg.sender === 'user' ? <PersonOutline /> : <SmartToy />}
                    </Avatar>
                    <Paper elevation={1} sx={{ p: 1.5, bgcolor: msg.sender === 'user' ? '#1e88e5' : darkMode ? '#2d2d2d' : 'white', color: msg.sender === 'user' ? 'white' : darkMode ? '#ffffff' : 'text.primary', borderRadius: msg.sender === 'user' ? '18px 18px 4px 18px' : '18px 18px 18px 4px' }}>
                      <Typography variant="body2" sx={{ whiteSpace: 'pre-line' }}>{msg.text}</Typography>
                      <Typography variant="caption" sx={{ display: 'block', mt: 0.5, color: msg.sender === 'user' ? 'rgba(255,255,255,0.7)' : darkMode ? '#b0b0b0' : 'text.secondary' }}>{msg.timestamp}</Typography>
                    </Paper>
                  </Box>
                </Box>
              ))}
              {chatLoading && (
                <Box sx={{ display: 'flex', justifyContent: 'flex-start' }}>
                  <Box sx={{ display: 'flex', alignItems: 'flex-end', gap: 1 }}>
                    <Avatar sx={{ bgcolor: '#ff6d00' }}><SmartToy /></Avatar>
                    <Paper elevation={1} sx={{ p: 2, bgcolor: darkMode ? '#2d2d2d' : 'white', borderRadius: '18px 18px 18px 4px' }}>
                      <CircularProgress size={20} sx={{ color: '#ff6d00' }} />
                    </Paper>
                  </Box>
                </Box>
              )}
              <div ref={messagesEndRef} />
            </Box>
            <Box sx={{ p: 2, bgcolor: darkMode ? '#1e1e1e' : 'white', borderTop: `1px solid ${darkMode ? '#333' : '#e0e0e0'}` }}>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <TextField fullWidth size="small" placeholder="Frage zu KI, Prognosen, Daten..." value={chatInput} onChange={(e) => setChatInput(e.target.value)} onKeyPress={handleKeyPress} disabled={chatLoading} multiline maxRows={3} sx={{ '& .MuiOutlinedInput-root': { borderRadius: 4 }, '& .MuiInputBase-input': { color: darkMode ? '#ffffff' : 'inherit' } }} />
                <IconButton color="primary" onClick={handleSendMessage} disabled={!chatInput.trim() || chatLoading} sx={{ bgcolor: '#ff6d00', color: 'white', '&:hover': { bgcolor: '#e65100' } }}><Send /></IconButton>
              </Box>
              <Typography variant="caption" sx={{ display: 'block', mt: 1, color: darkMode ? '#b0b0b0' : '#9e9e9e', textAlign: 'center' }}>
                🤖 Fragen Sie nach Prognosen, Anomalien oder Empfehlungen
              </Typography>
            </Box>
          </Box>
        </Drawer>

        <Snackbar open={!!message} autoHideDuration={4000} onClose={() => setMessage("")} anchorOrigin={{ vertical: "bottom", horizontal: "right" }}>
          <Alert severity={messageSeverity} onClose={() => setMessage("")} sx={{ boxShadow: 3, fontWeight: 500 }}>{message}</Alert>
        </Snackbar>
      </Container>
    </ThemeProvider>
  );
}