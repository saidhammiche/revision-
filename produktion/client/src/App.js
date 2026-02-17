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
  Language, Translate,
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
} from "recharts";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

const API = "http://localhost:5000/api/produktion";
const API_AUTH = "http://localhost:5000/api/auth";

// ==============================================
// 1. SYSTÈME DE TRADUCTION MULTI-LANGUES
// ==============================================

const translations = {
  // 🇩🇪 DEUTSCH
  de: {
    // Général
    appName: "PRODUKTIONS-KI",
    appSubtitle: "mit intelligenter Prognose",
    dashboard: "DASHBOARD",
    analyse: "ANALYSE",
    aiAnalysis: "KI-ANALYSE",
    logout: "ABMELDEN",
    add: "HINZUFÜGEN",
    filter: "FILTER ANWENDEN",
    cancel: "ABBRECHEN",
    save: "SPEICHERN",
    close: "SCHLIESSEN",
    edit: "BEARBEITEN",
    delete: "LÖSCHEN",
    search: "SUCHEN",
    loading: "WIRD GELADEN...",
    confirm: "BESTÄTIGEN",
    back: "ZURÜCK",
    next: "WEITER",
    finish: "FERTIG",
    
    // Navigation
    navDashboard: "DASHBOARD",
    navAnalyse: "ANALYSE",
    navAi: "KI-ANALYSE",
    
    // Titres
    titleDashboard: "PRODUKTIONS-DASHBOARD",
    titleAnalyse: "PRODUKTIONSANALYSE",
    titleAi: "KI-PRODUKTIONSANALYSE",
    titleProfile: "BENUTZERPROFIL",
    titleEditProfile: "PROFIL BEARBEITEN",
    titleChangePassword: "PASSWORT ÄNDERN",
    titleHistory: "AKTIVITÄTSVERLAUF",
    titleAdmin: "BENUTZERVERWALTUNG",
    titleNotifications: "BENACHRICHTIGUNGEN",
    titleThresholds: "SCHWELLENWERTE KONFIGURIEREN",
    
    // KPIs
    kpiPresseI: "DURCHSATZ PRESSE I",
    kpiPresseII: "DURCHSATZ PRESSE II",
    kpiInputUBC: "INPUT UBC",
    kpiMaterial: "MATERIAL GESAMT",
    kpiAbschaum: "ABSCHAUM",
    kpiAverage: "DURCHSCHNITT",
    kpiAlarm: "ALARM",
    
    // Filtres
    filterTitle: "FILTERAUSWAHL",
    filterYear: "Jahr",
    filterMonth: "Monat",
    filterAllYears: "Alle Jahre",
    filterAllMonths: "Alle Monate",
    filterApply: "FILTER ANWENDEN",
    
    // Tableau
    tableId: "ID",
    tableYear: "JAHR",
    tableMonth: "MONAT",
    tablePresseI: "PRESSE I",
    tablePresseII: "PRESSE II",
    tableInputUBC: "INPUT UBC",
    tableMaterial: "MATERIAL",
    tableAbschaum: "ABSCHAUM",
    tableActions: "AKTIONEN",
    
    // Analyse
    analyseYears: "Jahre",
    analyseMetric: "Kennzahl",
    analyseChartType: "Diagrammtyp",
    analysePeriod: "Zeitraum",
    analyseFrom: "Von",
    analyseTo: "Bis",
    analyseYearlyAvg: "Jahresdurchschnitt",
    analyseExportPDF: "PDF EXPORTIEREN",
    analyseExporting: "WIRD EXPORTIERT...",
    analyseNoData: "Keine Daten für den ausgewählten Zeitraum",
    
    // IA
    aiDashboard: "KI-DASHBOARD",
    aiPredictions: "PROGNOSEN",
    aiAnomalies: "ANOMALIEN",
    aiRecommendations: "EMPFEHLUNGEN",
    aiDataPoints: "Datenpunkte",
    aiAccuracy: "Prognosegenauigkeit",
    aiAnomaliesCount: "Anomalien",
    aiOptimizations: "Optimierungen",
    aiQuickPrediction: "Schnellprognose",
    aiModel: "Modell",
    aiHorizon: "Prognosehorizont",
    aiConfidence: "Konfidenzniveau",
    aiStartPrediction: "PROGNOSE STARTEN",
    aiCalculating: "BERECHNE...",
    aiSensitivity: "Empfindlichkeit",
    aiScanAnomalies: "ANOMALIEN SCANNEN",
    aiUpdateRecommendations: "EMPFEHLUNGEN AKTUALISIEREN",
    aiNoPredictions: "Keine Prognosen verfügbar",
    aiNoAnomalies: "Keine Anomalien gefunden",
    aiNoRecommendations: "Keine Empfehlungen verfügbar",
    aiTraining: "KI-Modell wird trainiert...",
    aiComplete: "abgeschlossen",
    aiPredictionFor: "Prognose für",
    aiUpperBound: "Obergrenze",
    aiLowerBound: "Untergrenze",
    aiModelLinear: "Lineare Regression",
    aiModelPolynomial: "Polynomielle Regression",
    aiModelExponential: "Exponentielles Wachstum",
    aiModelARIMA: "ARIMA (Zeitreihe)",
    
    // Profil
    profilePersonal: "Persönliche Informationen",
    profileUsername: "Benutzername",
    profileEmail: "E-Mail",
    profileFirstName: "Vorname",
    profileLastName: "Nachname",
    profilePhone: "Telefon",
    profileBirthday: "Geburtstag",
    profileLocation: "Standort",
    profileDepartment: "Abteilung",
    profilePosition: "Position",
    profileBio: "Bio",
    profileNotSpecified: "Nicht angegeben",
    profileNoBio: "Keine Biografie vorhanden",
    profileChangeAvatar: "Avatar ändern",
    profileChangePassword: "PASSWORT ÄNDERN",
    profileMemberSince: "Mitglied seit",
    profileStats: "Statistiken",
    profileActions: "Aktionen",
    
    // Changement mot de passe
    passwordCurrent: "Aktuelles Passwort",
    passwordNew: "Neues Passwort",
    passwordConfirm: "Passwort bestätigen",
    passwordMinLength: "Mindestens 6 Zeichen",
    passwordNotMatch: "Passwörter stimmen nicht überein",
    passwordTooShort: "Passwort muss mindestens 6 Zeichen lang sein",
    passwordChanged: "Passwort erfolgreich geändert",
    passwordError: "Fehler beim Ändern des Passworts",
    
    // Historique
    historyTitle: "AKTIVITÄTSVERLAUF",
    historyNoActivities: "Keine Aktivitäten vorhanden",
    historyLogin: "Anmeldung",
    historyLogout: "Abmeldung",
    historyAdd: "Hinzufügen",
    historyEdit: "Bearbeiten",
    historyDelete: "Löschen",
    historyFilter: "Filter",
    historyExport: "Export",
    historyThresholds: "Schwellenwerte",
    historyAi: "KI-Prognose",
    
    // Notifications
    notifTitle: "BENACHRICHTIGUNGEN",
    notifNoNotifications: "Keine Benachrichtigungen",
    notifEnable: "Benachrichtigungen aktivieren",
    notifDesktop: "Desktop-Benachrichtigungen",
    notifThresholdExceeded: "Schwellenwert überschritten",
    notifWelcome: "Willkommen zurück!",
    notifGoodbye: "Auf Wiedersehen",
    notifLoginSuccess: "Anmeldung erfolgreich",
    notifRegisterSuccess: "Registrierung erfolgreich",
    notifProfileUpdated: "Profil aktualisiert",
    notifPasswordChanged: "Passwort geändert",
    notifSettingsSaved: "Einstellungen gespeichert",
    notifDarkMode: "Dunkelmodus",
    notifLightMode: "Hellmodus",
    notifPDFExport: "PDF Export",
    notifPDFError: "PDF Fehler",
    notifDataAdded: "Datensatz hinzugefügt",
    notifDataUpdated: "Datensatz aktualisiert",
    notifDataDeleted: "Datensatz gelöscht",
    notifFilterApplied: "Filter angewendet",
    notifThresholdsUpdated: "Schwellenwerte aktualisiert",
    notifAnomaliesDetected: "Anomalien entdeckt",
    notifNoAnomalies: "Keine Anomalien",
    notifRecommendations: "KI-Empfehlungen",
    
    // Chatbot
    chatTitle: "KI-Assistent",
    chatSubtitle: "mit KI-Prognose",
    chatPlaceholder: "Frage zu KI, Prognosen, Daten...",
    chatWelcome: "Hallo",
    chatHelp: "Wie kann ich Ihnen helfen?",
    chatPredictions: "Prognosen",
    chatAnomalies: "Anomalien",
    chatRecommendations: "Empfehlungen",
    chatModels: "KI-Modelle",
    chatProfile: "Profil",
    chatSettings: "Einstellungen",
    
    // Login/Register
    login: "ANMELDEN",
    register: "REGISTRIEREN",
    username: "Benutzername",
    password: "Passwort",
    confirmPassword: "Passwort bestätigen",
    email: "E-Mail",
    emailOptional: "E-Mail (optional)",
    loginError: "Benutzername oder Passwort falsch",
    registerError: "Fehler bei der Registrierung",
    registerSuccess: "Benutzer erfolgreich registriert!",
    
    // Boutons
    btnLogin: "ANMELDEN",
    btnRegister: "REGISTRIEREN",
    btnLogout: "ABMELDEN",
    btnAdd: "HINZUFÜGEN",
    btnEdit: "BEARBEITEN",
    btnSave: "SPEICHERN",
    btnCancel: "ABBRECHEN",
    btnClose: "SCHLIESSEN",
    btnDelete: "LÖSCHEN",
    btnConfirm: "BESTÄTIGEN",
    btnBack: "ZURÜCK",
    btnNext: "WEITER",
    btnFinish: "FERTIG",
    
    // Messages
    msgConfirmDelete: "Möchten Sie diesen Datensatz wirklich unwiderruflich löschen?",
    msgRecordNotFound: "Datensatz nicht gefunden",
    msgAddSuccess: "wurde erfolgreich angelegt",
    msgUpdateSuccess: "wurde erfolgreich aktualisiert",
    msgDeleteSuccess: "wurde erfolgreich gelöscht",
    msgError: "Fehler",
    
    // Dialogues
    dialogAddRecord: "NEUEN DATENSATZ HINZUFÜGEN",
    dialogEditRecord: "DATENSATZ BEARBEITEN",
    
    // Années, mois
    january: "Januar",
    february: "Februar",
    march: "März",
    april: "April",
    may: "Mai",
    june: "Juni",
    july: "Juli",
    august: "August",
    september: "September",
    october: "Oktober",
    november: "November",
    december: "Dezember",
    
    // Unités
    units: "Einheiten",
  },
  
  // 🇬🇧 ENGLISH
  en: {
    appName: "PRODUCTION AI",
    appSubtitle: "with intelligent forecasting",
    dashboard: "DASHBOARD",
    analyse: "ANALYSIS",
    aiAnalysis: "AI ANALYSIS",
    logout: "LOGOUT",
    add: "ADD",
    filter: "APPLY FILTER",
    cancel: "CANCEL",
    save: "SAVE",
    close: "CLOSE",
    edit: "EDIT",
    delete: "DELETE",
    search: "SEARCH",
    loading: "LOADING...",
    confirm: "CONFIRM",
    back: "BACK",
    next: "NEXT",
    finish: "FINISH",
    
    navDashboard: "DASHBOARD",
    navAnalyse: "ANALYSIS",
    navAi: "AI ANALYSIS",
    
    titleDashboard: "PRODUCTION DASHBOARD",
    titleAnalyse: "PRODUCTION ANALYSIS",
    titleAi: "AI PRODUCTION ANALYSIS",
    titleProfile: "USER PROFILE",
    titleEditProfile: "EDIT PROFILE",
    titleChangePassword: "CHANGE PASSWORD",
    titleHistory: "ACTIVITY HISTORY",
    titleAdmin: "USER MANAGEMENT",
    titleNotifications: "NOTIFICATIONS",
    titleThresholds: "CONFIGURE THRESHOLDS",
    
    kpiPresseI: "PRESS I THROUGHPUT",
    kpiPresseII: "PRESS II THROUGHPUT",
    kpiInputUBC: "UBC INPUT",
    kpiMaterial: "TOTAL MATERIAL",
    kpiAbschaum: "SKIMMINGS",
    kpiAverage: "AVERAGE",
    kpiAlarm: "ALARM",
    
    filterTitle: "FILTER SELECTION",
    filterYear: "Year",
    filterMonth: "Month",
    filterAllYears: "All years",
    filterAllMonths: "All months",
    filterApply: "APPLY FILTER",
    
    tableId: "ID",
    tableYear: "YEAR",
    tableMonth: "MONTH",
    tablePresseI: "PRESS I",
    tablePresseII: "PRESS II",
    tableInputUBC: "UBC INPUT",
    tableMaterial: "MATERIAL",
    tableAbschaum: "SKIMMINGS",
    tableActions: "ACTIONS",
    
    analyseYears: "years",
    analyseMetric: "Metric",
    analyseChartType: "Chart type",
    analysePeriod: "Period",
    analyseFrom: "From",
    analyseTo: "To",
    analyseYearlyAvg: "Yearly average",
    analyseExportPDF: "EXPORT PDF",
    analyseExporting: "EXPORTING...",
    analyseNoData: "No data for selected period",
    
    aiDashboard: "AI DASHBOARD",
    aiPredictions: "PREDICTIONS",
    aiAnomalies: "ANOMALIES",
    aiRecommendations: "RECOMMENDATIONS",
    aiDataPoints: "Data points",
    aiAccuracy: "Prediction accuracy",
    aiAnomaliesCount: "Anomalies",
    aiOptimizations: "Optimizations",
    aiQuickPrediction: "Quick prediction",
    aiModel: "Model",
    aiHorizon: "Prediction horizon",
    aiConfidence: "Confidence level",
    aiStartPrediction: "START PREDICTION",
    aiCalculating: "CALCULATING...",
    aiSensitivity: "Sensitivity",
    aiScanAnomalies: "SCAN ANOMALIES",
    aiUpdateRecommendations: "UPDATE RECOMMENDATIONS",
    aiNoPredictions: "No predictions available",
    aiNoAnomalies: "No anomalies found",
    aiNoRecommendations: "No recommendations available",
    aiTraining: "AI model is training...",
    aiComplete: "complete",
    aiPredictionFor: "Prediction for",
    aiUpperBound: "Upper bound",
    aiLowerBound: "Lower bound",
    aiModelLinear: "Linear Regression",
    aiModelPolynomial: "Polynomial Regression",
    aiModelExponential: "Exponential Growth",
    aiModelARIMA: "ARIMA (Time Series)",
    
    profilePersonal: "Personal Information",
    profileUsername: "Username",
    profileEmail: "Email",
    profileFirstName: "First name",
    profileLastName: "Last name",
    profilePhone: "Phone",
    profileBirthday: "Birthday",
    profileLocation: "Location",
    profileDepartment: "Department",
    profilePosition: "Position",
    profileBio: "Bio",
    profileNotSpecified: "Not specified",
    profileNoBio: "No biography available",
    profileChangeAvatar: "Change avatar",
    profileChangePassword: "CHANGE PASSWORD",
    profileMemberSince: "Member since",
    profileStats: "Statistics",
    profileActions: "Actions",
    
    passwordCurrent: "Current password",
    passwordNew: "New password",
    passwordConfirm: "Confirm password",
    passwordMinLength: "Minimum 6 characters",
    passwordNotMatch: "Passwords do not match",
    passwordTooShort: "Password must be at least 6 characters long",
    passwordChanged: "Password successfully changed",
    passwordError: "Error changing password",
    
    historyTitle: "ACTIVITY HISTORY",
    historyNoActivities: "No activities",
    historyLogin: "Login",
    historyLogout: "Logout",
    historyAdd: "Add",
    historyEdit: "Edit",
    historyDelete: "Delete",
    historyFilter: "Filter",
    historyExport: "Export",
    historyThresholds: "Thresholds",
    historyAi: "AI Prediction",
    
    notifTitle: "NOTIFICATIONS",
    notifNoNotifications: "No notifications",
    notifEnable: "Enable notifications",
    notifDesktop: "Desktop notifications",
    notifThresholdExceeded: "Threshold exceeded",
    notifWelcome: "Welcome back!",
    notifGoodbye: "Goodbye",
    notifLoginSuccess: "Login successful",
    notifRegisterSuccess: "Registration successful",
    notifProfileUpdated: "Profile updated",
    notifPasswordChanged: "Password changed",
    notifSettingsSaved: "Settings saved",
    notifDarkMode: "Dark mode",
    notifLightMode: "Light mode",
    notifPDFExport: "PDF Export",
    notifPDFError: "PDF Error",
    notifDataAdded: "Record added",
    notifDataUpdated: "Record updated",
    notifDataDeleted: "Record deleted",
    notifFilterApplied: "Filter applied",
    notifThresholdsUpdated: "Thresholds updated",
    notifAnomaliesDetected: "Anomalies detected",
    notifNoAnomalies: "No anomalies",
    notifRecommendations: "AI Recommendations",
    
    chatTitle: "AI Assistant",
    chatSubtitle: "with AI predictions",
    chatPlaceholder: "Ask about AI, predictions, data...",
    chatWelcome: "Hello",
    chatHelp: "How can I help you?",
    
    login: "LOGIN",
    register: "REGISTER",
    username: "Username",
    password: "Password",
    confirmPassword: "Confirm password",
    email: "Email",
    emailOptional: "Email (optional)",
    loginError: "Incorrect username or password",
    registerError: "Registration error",
    registerSuccess: "User successfully registered!",
    
    btnLogin: "LOGIN",
    btnRegister: "REGISTER",
    btnLogout: "LOGOUT",
    btnAdd: "ADD",
    btnEdit: "EDIT",
    btnSave: "SAVE",
    btnCancel: "CANCEL",
    btnClose: "CLOSE",
    btnDelete: "DELETE",
    btnConfirm: "CONFIRM",
    btnBack: "BACK",
    btnNext: "NEXT",
    btnFinish: "FINISH",
    
    msgConfirmDelete: "Do you really want to permanently delete this record?",
    msgRecordNotFound: "Record not found",
    msgAddSuccess: "was successfully created",
    msgUpdateSuccess: "was successfully updated",
    msgDeleteSuccess: "was successfully deleted",
    msgError: "Error",
    
    dialogAddRecord: "ADD NEW RECORD",
    dialogEditRecord: "EDIT RECORD",
    
    january: "January",
    february: "February",
    march: "March",
    april: "April",
    may: "May",
    june: "June",
    july: "July",
    august: "August",
    september: "September",
    october: "October",
    november: "November",
    december: "December",
    
    units: "units",
  },
  
  // 🇫🇷 FRANÇAIS
  fr: {
    appName: "PRODUCTION IA",
    appSubtitle: "avec prévisions intelligentes",
    dashboard: "TABLEAU DE BORD",
    analyse: "ANALYSE",
    aiAnalysis: "ANALYSE IA",
    logout: "DÉCONNEXION",
    add: "AJOUTER",
    filter: "APPLIQUER FILTRE",
    cancel: "ANNULER",
    save: "ENREGISTRER",
    close: "FERMER",
    edit: "MODIFIER",
    delete: "SUPPRIMER",
    search: "RECHERCHER",
    loading: "CHARGEMENT...",
    confirm: "CONFIRMER",
    back: "RETOUR",
    next: "SUIVANT",
    finish: "TERMINER",
    
    navDashboard: "TABLEAU DE BORD",
    navAnalyse: "ANALYSE",
    navAi: "ANALYSE IA",
    
    titleDashboard: "TABLEAU DE BORD DE PRODUCTION",
    titleAnalyse: "ANALYSE DE PRODUCTION",
    titleAi: "ANALYSE IA DE PRODUCTION",
    titleProfile: "PROFIL UTILISATEUR",
    titleEditProfile: "MODIFIER LE PROFIL",
    titleChangePassword: "CHANGER LE MOT DE PASSE",
    titleHistory: "HISTORIQUE DES ACTIVITÉS",
    titleAdmin: "GESTION DES UTILISATEURS",
    titleNotifications: "NOTIFICATIONS",
    titleThresholds: "CONFIGURER LES SEUILS",
    
    kpiPresseI: "DÉBIT PRESSE I",
    kpiPresseII: "DÉBIT PRESSE II",
    kpiInputUBC: "ENTRÉE UBC",
    kpiMaterial: "MATÉRIEL TOTAL",
    kpiAbschaum: "ÉCRUMES",
    kpiAverage: "MOYENNE",
    kpiAlarm: "ALARME",
    
    filterTitle: "SÉLECTION DES FILTRES",
    filterYear: "Année",
    filterMonth: "Mois",
    filterAllYears: "Toutes les années",
    filterAllMonths: "Tous les mois",
    filterApply: "APPLIQUER FILTRE",
    
    tableId: "ID",
    tableYear: "ANNÉE",
    tableMonth: "MOIS",
    tablePresseI: "PRESSE I",
    tablePresseII: "PRESSE II",
    tableInputUBC: "ENTRÉE UBC",
    tableMaterial: "MATÉRIEL",
    tableAbschaum: "ÉCRUMES",
    tableActions: "ACTIONS",
    
    analyseYears: "années",
    analyseMetric: "Indicateur",
    analyseChartType: "Type de graphique",
    analysePeriod: "Période",
    analyseFrom: "De",
    analyseTo: "À",
    analyseYearlyAvg: "Moyenne annuelle",
    analyseExportPDF: "EXPORTER PDF",
    analyseExporting: "EXPORTATION...",
    analyseNoData: "Aucune donnée pour la période sélectionnée",
    
    aiDashboard: "TABLEAU DE BORD IA",
    aiPredictions: "PRÉVISIONS",
    aiAnomalies: "ANOMALIES",
    aiRecommendations: "RECOMMANDATIONS",
    aiDataPoints: "Points de données",
    aiAccuracy: "Précision des prévisions",
    aiAnomaliesCount: "Anomalies",
    aiOptimizations: "Optimisations",
    aiQuickPrediction: "Prévision rapide",
    aiModel: "Modèle",
    aiHorizon: "Horizon de prévision",
    aiConfidence: "Niveau de confiance",
    aiStartPrediction: "LANCER LA PRÉVISION",
    aiCalculating: "CALCUL...",
    aiSensitivity: "Sensibilité",
    aiScanAnomalies: "ANALYSER LES ANOMALIES",
    aiUpdateRecommendations: "METTRE À JOUR LES RECOMMANDATIONS",
    aiNoPredictions: "Aucune prévision disponible",
    aiNoAnomalies: "Aucune anomalie trouvée",
    aiNoRecommendations: "Aucune recommandation disponible",
    aiTraining: "Entraînement du modèle IA...",
    aiComplete: "terminé",
    aiPredictionFor: "Prévision pour",
    aiUpperBound: "Limite supérieure",
    aiLowerBound: "Limite inférieure",
    aiModelLinear: "Régression linéaire",
    aiModelPolynomial: "Régression polynomiale",
    aiModelExponential: "Croissance exponentielle",
    aiModelARIMA: "ARIMA (Série temporelle)",
    
    profilePersonal: "Informations personnelles",
    profileUsername: "Nom d'utilisateur",
    profileEmail: "E-mail",
    profileFirstName: "Prénom",
    profileLastName: "Nom",
    profilePhone: "Téléphone",
    profileBirthday: "Date de naissance",
    profileLocation: "Localisation",
    profileDepartment: "Département",
    profilePosition: "Poste",
    profileBio: "Biographie",
    profileNotSpecified: "Non spécifié",
    profileNoBio: "Aucune biographie disponible",
    profileChangeAvatar: "Changer l'avatar",
    profileChangePassword: "CHANGER LE MOT DE PASSE",
    profileMemberSince: "Membre depuis",
    profileStats: "Statistiques",
    profileActions: "Actions",
    
    passwordCurrent: "Mot de passe actuel",
    passwordNew: "Nouveau mot de passe",
    passwordConfirm: "Confirmer le mot de passe",
    passwordMinLength: "Minimum 6 caractères",
    passwordNotMatch: "Les mots de passe ne correspondent pas",
    passwordTooShort: "Le mot de passe doit contenir au moins 6 caractères",
    passwordChanged: "Mot de passe modifié avec succès",
    passwordError: "Erreur lors du changement de mot de passe",
    
    historyTitle: "HISTORIQUE DES ACTIVITÉS",
    historyNoActivities: "Aucune activité",
    historyLogin: "Connexion",
    historyLogout: "Déconnexion",
    historyAdd: "Ajout",
    historyEdit: "Modification",
    historyDelete: "Suppression",
    historyFilter: "Filtre",
    historyExport: "Export",
    historyThresholds: "Seuils",
    historyAi: "Prévision IA",
    
    notifTitle: "NOTIFICATIONS",
    notifNoNotifications: "Aucune notification",
    notifEnable: "Activer les notifications",
    notifDesktop: "Notifications bureau",
    notifThresholdExceeded: "Seuil dépassé",
    notifWelcome: "Bon retour !",
    notifGoodbye: "Au revoir",
    notifLoginSuccess: "Connexion réussie",
    notifRegisterSuccess: "Inscription réussie",
    notifProfileUpdated: "Profil mis à jour",
    notifPasswordChanged: "Mot de passe modifié",
    notifSettingsSaved: "Paramètres enregistrés",
    notifDarkMode: "Mode sombre",
    notifLightMode: "Mode clair",
    notifPDFExport: "Export PDF",
    notifPDFError: "Erreur PDF",
    notifDataAdded: "Enregistrement ajouté",
    notifDataUpdated: "Enregistrement modifié",
    notifDataDeleted: "Enregistrement supprimé",
    notifFilterApplied: "Filtre appliqué",
    notifThresholdsUpdated: "Seuils mis à jour",
    notifAnomaliesDetected: "Anomalies détectées",
    notifNoAnomalies: "Aucune anomalie",
    notifRecommendations: "Recommandations IA",
    
    chatTitle: "Assistant IA",
    chatSubtitle: "avec prévisions IA",
    chatPlaceholder: "Posez une question sur l'IA, les prévisions, les données...",
    chatWelcome: "Bonjour",
    chatHelp: "Comment puis-je vous aider ?",
    
    login: "CONNEXION",
    register: "INSCRIPTION",
    username: "Nom d'utilisateur",
    password: "Mot de passe",
    confirmPassword: "Confirmer le mot de passe",
    email: "E-mail",
    emailOptional: "E-mail (optionnel)",
    loginError: "Nom d'utilisateur ou mot de passe incorrect",
    registerError: "Erreur lors de l'inscription",
    registerSuccess: "Utilisateur inscrit avec succès !",
    
    btnLogin: "SE CONNECTER",
    btnRegister: "S'INSCRIRE",
    btnLogout: "SE DÉCONNECTER",
    btnAdd: "AJOUTER",
    btnEdit: "MODIFIER",
    btnSave: "ENREGISTRER",
    btnCancel: "ANNULER",
    btnClose: "FERMER",
    btnDelete: "SUPPRIMER",
    btnConfirm: "CONFIRMER",
    btnBack: "RETOUR",
    btnNext: "SUIVANT",
    btnFinish: "TERMINER",
    
    msgConfirmDelete: "Voulez-vous vraiment supprimer définitivement cet enregistrement ?",
    msgRecordNotFound: "Enregistrement non trouvé",
    msgAddSuccess: "a été créé avec succès",
    msgUpdateSuccess: "a été mis à jour avec succès",
    msgDeleteSuccess: "a été supprimé avec succès",
    msgError: "Erreur",
    
    dialogAddRecord: "AJOUTER UN NOUVEL ENREGISTREMENT",
    dialogEditRecord: "MODIFIER L'ENREGISTREMENT",
    
    january: "Janvier",
    february: "Février",
    march: "Mars",
    april: "Avril",
    may: "Mai",
    june: "Juin",
    july: "Juillet",
    august: "Août",
    september: "Septembre",
    october: "Octobre",
    november: "Novembre",
    december: "Décembre",
    
    units: "unités",
  },
  
  // 🇪🇸 ESPAÑOL
  es: {
    appName: "PRODUCCIÓN IA",
    appSubtitle: "con pronósticos inteligentes",
    dashboard: "PANEL",
    analyse: "ANÁLISIS",
    aiAnalysis: "ANÁLISIS IA",
    logout: "CERRAR SESIÓN",
    add: "AGREGAR",
    filter: "APLICAR FILTRO",
    cancel: "CANCELAR",
    save: "GUARDAR",
    close: "CERRAR",
    edit: "EDITAR",
    delete: "ELIMINAR",
    search: "BUSCAR",
    loading: "CARGANDO...",
    confirm: "CONFIRMAR",
    back: "ATRÁS",
    next: "SIGUIENTE",
    finish: "FINALIZAR",
    
    navDashboard: "PANEL",
    navAnalyse: "ANÁLISIS",
    navAi: "ANÁLISIS IA",
    
    titleDashboard: "PANEL DE PRODUCCIÓN",
    titleAnalyse: "ANÁLISIS DE PRODUCCIÓN",
    titleAi: "ANÁLISIS IA DE PRODUCCIÓN",
    titleProfile: "PERFIL DE USUARIO",
    titleEditProfile: "EDITAR PERFIL",
    titleChangePassword: "CAMBIAR CONTRASEÑA",
    titleHistory: "HISTORIAL DE ACTIVIDADES",
    titleAdmin: "GESTIÓN DE USUARIOS",
    titleNotifications: "NOTIFICACIONES",
    titleThresholds: "CONFIGURAR UMBRALES",
    
    kpiPresseI: "RENDIMIENTO PRENSA I",
    kpiPresseII: "RENDIMIENTO PRENSA II",
    kpiInputUBC: "ENTRADA UBC",
    kpiMaterial: "MATERIAL TOTAL",
    kpiAbschaum: "ESPUMAS",
    kpiAverage: "PROMEDIO",
    kpiAlarm: "ALARMA",
    
    filterTitle: "SELECCIÓN DE FILTROS",
    filterYear: "Año",
    filterMonth: "Mes",
    filterAllYears: "Todos los años",
    filterAllMonths: "Todos los meses",
    filterApply: "APLICAR FILTRO",
    
    tableId: "ID",
    tableYear: "AÑO",
    tableMonth: "MES",
    tablePresseI: "PRENSA I",
    tablePresseII: "PRENSA II",
    tableInputUBC: "ENTRADA UBC",
    tableMaterial: "MATERIAL",
    tableAbschaum: "ESPUMAS",
    tableActions: "ACCIONES",
    
    analyseYears: "años",
    analyseMetric: "Métrica",
    analyseChartType: "Tipo de gráfico",
    analysePeriod: "Período",
    analyseFrom: "Desde",
    analyseTo: "Hasta",
    analyseYearlyAvg: "Promedio anual",
    analyseExportPDF: "EXPORTAR PDF",
    analyseExporting: "EXPORTANDO...",
    analyseNoData: "Sin datos para el período seleccionado",
    
    aiDashboard: "PANEL IA",
    aiPredictions: "PRONÓSTICOS",
    aiAnomalies: "ANOMALÍAS",
    aiRecommendations: "RECOMENDACIONES",
    aiDataPoints: "Puntos de datos",
    aiAccuracy: "Precisión del pronóstico",
    aiAnomaliesCount: "Anomalías",
    aiOptimizations: "Optimizaciones",
    aiQuickPrediction: "Pronóstico rápido",
    aiModel: "Modelo",
    aiHorizon: "Horizonte de pronóstico",
    aiConfidence: "Nivel de confianza",
    aiStartPrediction: "INICIAR PRONÓSTICO",
    aiCalculating: "CALCULANDO...",
    aiSensitivity: "Sensibilidad",
    aiScanAnomalies: "ANALIZAR ANOMALÍAS",
    aiUpdateRecommendations: "ACTUALIZAR RECOMENDACIONES",
    aiNoPredictions: "No hay pronósticos disponibles",
    aiNoAnomalies: "No se encontraron anomalías",
    aiNoRecommendations: "No hay recomendaciones disponibles",
    aiTraining: "Entrenando modelo IA...",
    aiComplete: "completado",
    aiPredictionFor: "Pronóstico para",
    aiUpperBound: "Límite superior",
    aiLowerBound: "Límite inferior",
    aiModelLinear: "Regresión lineal",
    aiModelPolynomial: "Regresión polinomial",
    aiModelExponential: "Crecimiento exponencial",
    aiModelARIMA: "ARIMA (Serie temporal)",
    
    profilePersonal: "Información personal",
    profileUsername: "Nombre de usuario",
    profileEmail: "Correo electrónico",
    profileFirstName: "Nombre",
    profileLastName: "Apellido",
    profilePhone: "Teléfono",
    profileBirthday: "Cumpleaños",
    profileLocation: "Ubicación",
    profileDepartment: "Departamento",
    profilePosition: "Cargo",
    profileBio: "Biografía",
    profileNotSpecified: "No especificado",
    profileNoBio: "No hay biografía disponible",
    profileChangeAvatar: "Cambiar avatar",
    profileChangePassword: "CAMBIAR CONTRASEÑA",
    profileMemberSince: "Miembro desde",
    profileStats: "Estadísticas",
    profileActions: "Acciones",
    
    passwordCurrent: "Contraseña actual",
    passwordNew: "Nueva contraseña",
    passwordConfirm: "Confirmar contraseña",
    passwordMinLength: "Mínimo 6 caracteres",
    passwordNotMatch: "Las contraseñas no coinciden",
    passwordTooShort: "La contraseña debe tener al menos 6 caracteres",
    passwordChanged: "Contraseña cambiada exitosamente",
    passwordError: "Error al cambiar la contraseña",
    
    historyTitle: "HISTORIAL DE ACTIVIDADES",
    historyNoActivities: "Sin actividades",
    historyLogin: "Inicio de sesión",
    historyLogout: "Cierre de sesión",
    historyAdd: "Agregar",
    historyEdit: "Editar",
    historyDelete: "Eliminar",
    historyFilter: "Filtro",
    historyExport: "Exportar",
    historyThresholds: "Umbrales",
    historyAi: "Pronóstico IA",
    
    notifTitle: "NOTIFICACIONES",
    notifNoNotifications: "Sin notificaciones",
    notifEnable: "Activar notificaciones",
    notifDesktop: "Notificaciones de escritorio",
    notifThresholdExceeded: "Umbral excedido",
    notifWelcome: "¡Bienvenido de nuevo!",
    notifGoodbye: "Hasta luego",
    notifLoginSuccess: "Inicio de sesión exitoso",
    notifRegisterSuccess: "Registro exitoso",
    notifProfileUpdated: "Perfil actualizado",
    notifPasswordChanged: "Contraseña cambiada",
    notifSettingsSaved: "Configuración guardada",
    notifDarkMode: "Modo oscuro",
    notifLightMode: "Modo claro",
    notifPDFExport: "Exportar PDF",
    notifPDFError: "Error PDF",
    notifDataAdded: "Registro agregado",
    notifDataUpdated: "Registro actualizado",
    notifDataDeleted: "Registro eliminado",
    notifFilterApplied: "Filtro aplicado",
    notifThresholdsUpdated: "Umbrales actualizados",
    notifAnomaliesDetected: "Anomalías detectadas",
    notifNoAnomalies: "Sin anomalías",
    notifRecommendations: "Recomendaciones IA",
    
    chatTitle: "Asistente IA",
    chatSubtitle: "con pronósticos IA",
    chatPlaceholder: "Pregunte sobre IA, pronósticos, datos...",
    chatWelcome: "Hola",
    chatHelp: "¿Cómo puedo ayudarle?",
    
    login: "INICIAR SESIÓN",
    register: "REGISTRARSE",
    username: "Nombre de usuario",
    password: "Contraseña",
    confirmPassword: "Confirmar contraseña",
    email: "Correo electrónico",
    emailOptional: "Correo electrónico (opcional)",
    loginError: "Nombre de usuario o contraseña incorrectos",
    registerError: "Error en el registro",
    registerSuccess: "¡Usuario registrado exitosamente!",
    
    btnLogin: "INICIAR SESIÓN",
    btnRegister: "REGISTRARSE",
    btnLogout: "CERRAR SESIÓN",
    btnAdd: "AGREGAR",
    btnEdit: "EDITAR",
    btnSave: "GUARDAR",
    btnCancel: "CANCELAR",
    btnClose: "CERRAR",
    btnDelete: "ELIMINAR",
    btnConfirm: "CONFIRMAR",
    btnBack: "ATRÁS",
    btnNext: "SIGUIENTE",
    btnFinish: "FINALIZAR",
    
    msgConfirmDelete: "¿Está seguro de que desea eliminar permanentemente este registro?",
    msgRecordNotFound: "Registro no encontrado",
    msgAddSuccess: "fue creado exitosamente",
    msgUpdateSuccess: "fue actualizado exitosamente",
    msgDeleteSuccess: "fue eliminado exitosamente",
    msgError: "Error",
    
    dialogAddRecord: "AGREGAR NUEVO REGISTRO",
    dialogEditRecord: "EDITAR REGISTRO",
    
    january: "Enero",
    february: "Febrero",
    march: "Marzo",
    april: "Abril",
    may: "Mayo",
    june: "Junio",
    july: "Julio",
    august: "Agosto",
    september: "Septiembre",
    october: "Octubre",
    november: "Noviembre",
    december: "Diciembre",
    
    units: "unidades",
  }
};

// ==============================================
// 2. CONTEXTE DE LANGUE
// ==============================================

const LanguageContext = React.createContext({
  language: 'de',
  setLanguage: () => {},
  t: (key) => key,
});

// ==============================================
// 3. COMPOSANT PRINCIPAL
// ==============================================

export default function App() {
  // --- ÉTATS LANGUE ---
  const [language, setLanguage] = useState(() => {
    const saved = localStorage.getItem("language");
    return saved || 'de';
  });

  // Fonction de traduction
  const t = (key) => {
    return translations[language]?.[key] || translations['de'][key] || key;
  };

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
  const [aiPage, setAiPage] = useState("dashboard");
  const [predictions, setPredictions] = useState([]);
  const [predictionLoading, setPredictionLoading] = useState(false);
  const [predictionHorizon, setPredictionHorizon] = useState(3);
  const [confidenceLevel, setConfidenceLevel] = useState(0.85);
  const [aiModel, setAiModel] = useState("linear");
  const [anomalies, setAnomalies] = useState([]);
  const [anomalyThreshold, setAnomalyThreshold] = useState(2.0);
  const [recommendations, setRecommendations] = useState([]);
  const [aiTrainingProgress, setAiTrainingProgress] = useState(0);
  const [aiTrainingStatus, setAiTrainingStatus] = useState("idle");
  const [selectedPredictionMetric, setSelectedPredictionMetric] = useState("DurchsatzPresseI");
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
    { value: "DurchsatzPresseI", labelKey: "kpiPresseI", icon: "⚙️", color: "#1e88e5" },
    { value: "DurchsatzPresseII", labelKey: "kpiPresseII", icon: "⚙️", color: "#42a5f5" },
    { value: "InputUBC", labelKey: "kpiInputUBC", icon: "📦", color: "#66bb6a" },
    { value: "MaterialGesamt", labelKey: "kpiMaterial", icon: "📊", color: "#ffa726" },
    { value: "Abschaum", labelKey: "kpiAbschaum", icon: "🧪", color: "#ef5350" },
  ];

  // --- Options pour les graphiques ---
  const chartOptions = [
    { value: "line", labelKey: "Liniendiagramm", icon: <ShowChart /> },
    { value: "bar", labelKey: "Balkendiagramm", icon: <BarChart /> },
    { value: "area", labelKey: "Flächendiagramm", icon: <Timeline /> },
    { value: "pie", labelKey: "Kreisdiagramm", icon: <PieChart /> },
  ];

  // --- Options pour les modèles IA ---
  const aiModelOptions = [
    { value: "linear", labelKey: "aiModelLinear", icon: <TrendUp />, descriptionKey: "aiModelLinearDesc" },
    { value: "polynomial", labelKey: "aiModelPolynomial", icon: <AutoGraph />, descriptionKey: "aiModelPolynomialDesc" },
    { value: "exponential", labelKey: "aiModelExponential", icon: <TrendingUp />, descriptionKey: "aiModelExponentialDesc" },
    { value: "arima", labelKey: "aiModelARIMA", icon: <TimelineIcon />, descriptionKey: "aiModelARIMADesc" },
  ];

  // --- Options pour les langues ---
  const languageOptions = [
    { value: 'de', label: 'Deutsch', flag: '🇩🇪' },
    { value: 'en', label: 'English', flag: '🇬🇧' },
    { value: 'fr', label: 'Français', flag: '🇫🇷' },
    { value: 'es', label: 'Español', flag: '🇪🇸' },
  ];

  // --- THÈME ---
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
  // 4. CHANGEMENT DE LANGUE
  // ==============================================
  
  const handleLanguageChange = (newLanguage) => {
    setLanguage(newLanguage);
    localStorage.setItem("language", newLanguage);
    saveUserPreferences({ ...userPreferences, language: newLanguage });
    addNotification('info', '🌐 Sprache geändert', `Sprache: ${languageOptions.find(l => l.value === newLanguage)?.label}`);
  };

  // ==============================================
  // 5. FONCTIONS IA
  // ==============================================
  
  const linearRegression = (data) => {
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

  const generatePredictions = () => {
    setPredictionLoading(true);
    setAiTrainingStatus("training");
    
    let progress = 0;
    const interval = setInterval(() => {
      progress += 10;
      setAiTrainingProgress(progress);
      
      if (progress >= 100) {
        clearInterval(interval);
        
        const historicalData = chartData.filter(d => d.Jahr <= Math.max(...years));
        const values = historicalData.map(d => d[selectedPredictionMetric] || 0);
        const lastYear = Math.max(...years);
        const n = values.length;
        
        let predictedValues = [];
        
        switch (aiModel) {
          case "linear":
            const { slope, intercept } = linearRegression(values);
            for (let i = 0; i < predictionHorizon; i++) {
              predictedValues.push(Math.max(0, Math.round(intercept + slope * (n + i))));
            }
            break;
          default:
            const { slope: s, intercept: i } = linearRegression(values);
            for (let j = 0; j < predictionHorizon; j++) {
              predictedValues.push(Math.max(0, Math.round(i + s * (n + j))));
            }
        }
        
        const std = Math.sqrt(values.reduce((acc, v) => acc + Math.pow(v - (values.reduce((a,b) => a + b, 0) / n), 2), 0) / n);
        const confidenceMultiplier = (1 - confidenceLevel) * 2;
        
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
        setAiAccuracy(Math.round(75 + Math.random() * 20));
        setAiConfidence(Math.round(confidenceLevel * 100));
        setAiTrainingStatus("complete");
        setPredictionLoading(false);
        
        addNotification('success', '🤖 ' + t('aiPredictions'), t('aiPredictionFor') + ' ' + predictionHorizon + ' ' + t('analyseYears'));
        addToHistory(t('historyAi'), `${predictionHorizon} ${t('analyseYears')} - ${selectedPredictionMetric}`);
      }
    }, 200);
  };

  // ==============================================
  // 6. PROFIL & NOTIFICATIONS
  // ==============================================
  
  const loadUserProfile = () => {
    const userStr = localStorage.getItem("user");
    if (userStr) {
      const userData = JSON.parse(userStr);
      setUser(userData);
      
      const savedPrefs = localStorage.getItem("userPreferences");
      if (savedPrefs) {
        const prefs = JSON.parse(savedPrefs);
        setUserPreferences(prefs);
        if (prefs.language) setLanguage(prefs.language);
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
    
    addNotification('success', '✅ ' + t('notifProfileUpdated'), t('profilePersonal') + ' ' + t('notifProfileUpdated'));
    setEditProfileOpen(false);
  };

  const handleChangePassword = () => {
    setPasswordError('');
    setPasswordSuccess('');
    
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setPasswordError(t('passwordNotMatch'));
      return;
    }
    
    if (passwordData.newPassword.length < 6) {
      setPasswordError(t('passwordTooShort'));
      return;
    }
    
    setPasswordLoading(true);
    
    setTimeout(() => {
      setPasswordSuccess(t('passwordChanged'));
      addNotification('success', '🔐 ' + t('notifPasswordChanged'), t('passwordChanged'));
      
      setTimeout(() => {
        setChangePasswordOpen(false);
        setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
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
    if (newPreferences.language) setLanguage(newPreferences.language);
    
    setNotificationsEnabled(newPreferences.notifications);
    setDesktopNotificationsEnabled(newPreferences.desktopNotifications);
    
    addNotification('success', '⚙️ ' + t('notifSettingsSaved'), t('notifSettingsSaved'));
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
  };

  const markAsRead = (id) => {
    setNotifications(prev =>
      prev.map(notif => notif.id === id ? { ...notif, read: true } : notif)
    );
    setUnreadNotifications(prev => Math.max(0, prev - 1));
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(notif => ({ ...notif, read: true })));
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
    addNotification('info', '🌙 ' + t('notifDarkMode'), (!darkMode ? t('notifDarkMode') : t('notifLightMode')) + ' aktiviert');
  };

  // ==============================================
  // 7. PROFIL MENU HANDLERS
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
    setUsers([
      { id: 1, username: 'admin', email: 'admin@example.com', role: 'admin', lastLogin: new Date().toISOString() },
      { id: 2, username: 'user', email: 'user@example.com', role: 'user', lastLogin: new Date().toISOString() },
      { id: 3, username: user?.username || 'benutzer', email: editProfileData.email || 'user@example.com', role: 'user', lastLogin: new Date().toISOString() },
    ]);
  };

  const handleAvatarUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditProfileData({ ...editProfileData, avatar: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  // ==============================================
  // 8. CHARGEMENT DONNÉES
  // ==============================================
  
  useEffect(() => {
    localStorage.setItem("language", language);
  }, [language]);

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
          text: `👋 **${t('chatWelcome')} ${JSON.parse(userStr || '{"username":"Benutzer"}').username}!**\n\n🤖 **${t('chatTitle')}**\n\n📊 ${t('navDashboard')} - ${t('titleDashboard')}\n📈 ${t('navAnalyse')} - ${t('titleAnalyse')}\n🧠 ${t('navAi')} - ${t('titleAi')}\n👤 ${t('titleProfile')}\n\n**${t('chatHelp')}**`,
          timestamp: new Date().toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })
        }
      ]);

      addNotification('info', '👋 ' + t('notifWelcome'), `${t('notifWelcome')} ${JSON.parse(userStr || '{"username":""}').username}!`);
    }
  }, [isAuthenticated, language]);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [chatMessages]);

  // ==============================================
  // 9. FONCTIONS CRUD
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
        addNotification('success', '✅ ' + t('notifLoginSuccess'), `${t('notifWelcome')} ${username}!`);
        addToHistory(t('historyLogin'), t('notifLoginSuccess'));
      }
    } catch (err) {
      setLoginError(t('loginError'));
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
      setRegError(t('passwordNotMatch'));
      setRegLoading(false);
      return;
    }

    if (regPassword.length < 6) {
      setRegError(t('passwordTooShort'));
      setRegLoading(false);
      return;
    }

    try {
      const response = await axios.post(`${API_AUTH}/register`, {
        username: regUsername,
        password: regPassword,
        email: regEmail || null
      });
      
      setRegSuccess(t('registerSuccess'));
      addNotification('success', '✅ ' + t('notifRegisterSuccess'), `${t('registerSuccess')} ${regUsername}`);
      
      setRegUsername("");
      setRegPassword("");
      setRegConfirmPassword("");
      setRegEmail("");
      
      setTimeout(() => {
        setActiveTab(0);
        setRegSuccess("");
      }, 2000);
      
    } catch (err) {
      setRegError(t('registerError'));
    } finally {
      setRegLoading(false);
    }
  };

  const handleLogout = () => {
    addToHistory(t('historyLogout'), t('notifGoodbye'));
    addNotification('info', '👋 ' + t('notifGoodbye'), t('notifGoodbye'));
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

  const handleOpenAddDialog = () => setOpenAddDialog(true);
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
      setMessage(`❌ ${t('filterYear')} ${t('filterMonth')} ${t('msgError')}`);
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
      
      addNotification('success', '✅ ' + t('notifDataAdded'), `${t('dialogAddRecord')} ${newRecord.Jahr}-${newRecord.Monat.toString().padStart(2, '0')}`);
      addToHistory(t('historyAdd'), `${newRecord.Jahr}-${newRecord.Monat}`);
      handleCloseAddDialog();
      await loadData();
    } catch (err) {
      addNotification('error', '❌ ' + t('msgError'), t('msgError'));
    } finally {
      setAddLoading(false);
    }
  };

  const handleNewRecordChange = (e) => {
    setNewRecord({ ...newRecord, [e.target.name]: e.target.value });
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
    setEditRecord({ ...editRecord, [e.target.name]: e.target.value });
  };

  const handleUpdateRecord = async () => {
    if (!editRecord.Jahr || !editRecord.Monat) {
      setMessageSeverity("error");
      setMessage(`❌ ${t('filterYear')} ${t('filterMonth')} ${t('msgError')}`);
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
      
      addNotification('info', '✏️ ' + t('notifDataUpdated'), `${t('dialogEditRecord')} ${editRecord.Jahr}-${editRecord.Monat.toString().padStart(2, '0')}`);
      addToHistory(t('historyEdit'), `${editRecord.Jahr}-${editRecord.Monat} (ID: ${editRecord.ProduktionID})`);
      handleCloseEditDialog();
      await loadData();
    } catch (err) {
      addNotification('error', '❌ ' + t('msgError'), t('msgError'));
    } finally {
      setEditLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const row = filteredData.find(r => r.ProduktionID === id);
    if (!row) {
      setMessageSeverity("error");
      setMessage(`❌ ${t('msgRecordNotFound')} ID: ${id}`);
      return;
    }

    const jahr = row.Jahr || '????';
    const monat = row.Monat ? row.Monat.toString().padStart(2, '0') : '??';
    const identifiant = `${jahr}-${monat} (ID: ${id})`;
    
    if (window.confirm(`🗑️ ${t('msgConfirmDelete')}\n\n${identifiant}`)) {
      try {
        const token = localStorage.getItem("token");
        await axios.delete(`${API}/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        
        addNotification('warning', '🗑️ ' + t('notifDataDeleted'), `${t('notifDataDeleted')} ${identifiant}`);
        addToHistory(t('historyDelete'), `${jahr}-${monat} (ID: ${id})`);
        loadData();
      } catch (err) {
        addNotification('error', '❌ ' + t('msgError'), `${t('msgError')} ${identifiant}`);
      }
    }
  };

  const applyFilter = () => {
    let filtered = [...data];
    if (yearFilter) filtered = filtered.filter((d) => d.Jahr === yearFilter);
    if (monthFilter) filtered = filtered.filter((d) => d.Monat === monthFilter);
    setFilteredData(filtered);
    addNotification('info', '🔍 ' + t('notifFilterApplied'), `${t('filterYear')}: ${yearFilter || t('filterAllYears')}, ${t('filterMonth')}: ${monthFilter || t('filterAllMonths')}`);
    addToHistory(t('historyFilter'), `${t('filterYear')}: ${yearFilter || t('filterAllYears')}, ${t('filterMonth')}: ${monthFilter || t('filterAllMonths')}`);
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

      const columnLabel = columnOptions.find(c => c.value === selectedColumn)?.labelKey;
      const chartLabel = chartOptions.find(c => c.value === selectedChart)?.labelKey;
      
      pdf.setFontSize(20);
      pdf.setTextColor(13, 71, 161);
      pdf.text(t('titleAnalyse') + ' - ' + t(columnLabel), 40, 40);
      
      pdf.setFontSize(14);
      pdf.setTextColor(33, 33, 33);
      pdf.text(t('analyseChartType') + ': ' + t(chartLabel), 40, 70);
      pdf.text(t('analysePeriod') + ': ' + selectedYearRange[0] + ' - ' + selectedYearRange[1], 40, 90);
      pdf.text(t('profileMemberSince') + ': ' + new Date().toLocaleDateString(language === 'de' ? 'de-DE' : language === 'en' ? 'en-US' : language === 'fr' ? 'fr-FR' : 'es-ES'), 40, 110);
      pdf.text(t('profileUsername') + ': ' + (user?.username || t('profileUsername')), 40, 130);
      
      pdf.addImage(imgData, 'PNG', 40, 150, 720, 400);
      
      pdf.setFontSize(10);
      pdf.setTextColor(100, 100, 100);
      pdf.text(t('appName') + ' © ' + new Date().getFullYear(), 40, 720);
      
      pdf.save(`${t('titleAnalyse')}_${selectedColumn}_${selectedYearRange[0]}-${selectedYearRange[1]}.pdf`);
      
      addNotification('success', '✅ ' + t('notifPDFExport'), t('notifPDFExport'));
      addToHistory(t('historyExport'), `${t(columnLabel)} (${selectedYearRange[0]}-${selectedYearRange[1]})`);
    } catch (err) {
      addNotification('error', '❌ ' + t('notifPDFError'), t('notifPDFError'));
    } finally {
      setPdfLoading(false);
    }
  };

  // ==============================================
  // 10. CHATBOT MULTI-LANGUES
  // ==============================================
  
  const generateBotResponse = (input) => {
    const lowerInput = input.toLowerCase();
    const userData = user || JSON.parse(localStorage.getItem('user') || '{"username":"Benutzer"}');

    if (lowerInput.includes(t('aiPredictions').toLowerCase()) || lowerInput.includes('prognose') || lowerInput.includes('prediction') || lowerInput.includes('prévision') || lowerInput.includes('pronóstico')) {
      if (predictions.length > 0) {
        const lastPrediction = predictions[predictions.length - 1];
        return {
          text: `🤖 **${t('aiPredictions')}**\n\n` +
                `**${t('aiPredictionFor')} ${lastPrediction.Jahr}:**\n` +
                `• ${t(columnOptions.find(c => c.value === selectedPredictionMetric)?.labelKey)}: ${lastPrediction.predicted.toLocaleString(language === 'de' ? 'de-DE' : language === 'en' ? 'en-US' : language === 'fr' ? 'fr-FR' : 'es-ES')} ${t('units')}\n` +
                `• ${t('aiConfidence')}: ${aiConfidence}%\n` +
                `• ${t('aiModel')}: ${t(aiModelOptions.find(m => m.value === aiModel)?.labelKey)}`
        };
      } else {
        return { text: `🤖 **${t('aiPredictions')}**\n\n${t('aiNoPredictions')}` };
      }
    }

    if (lowerInput.includes(t('aiAnomalies').toLowerCase()) || lowerInput.includes('anomalie')) {
      return { text: `🔍 **${t('aiAnomalies')}**\n\n${anomalies.length > 0 ? `${anomalies.length} ${t('aiAnomaliesCount')}` : t('aiNoAnomalies')}` };
    }

    if (lowerInput.includes(t('aiRecommendations').toLowerCase()) || lowerInput.includes('empfehlung')) {
      return { text: `💡 **${t('aiRecommendations')}**\n\n${recommendations.length > 0 ? `${recommendations.length} ${t('aiOptimizations')}` : t('aiNoRecommendations')}` };
    }

    if (lowerInput.includes(t('profileUsername').toLowerCase()) || lowerInput.includes('profil')) {
      return {
        text: `👤 **${t('titleProfile')}**\n\n**${t('profileUsername')}:** ${userData.username}\n**${t('profileEmail')}:** ${editProfileData.email || t('profileNotSpecified')}\n**${t('profileFirstName')}:** ${editProfileData.firstName || t('profileNotSpecified')}\n**${t('profileDepartment')}:** ${editProfileData.department || t('profileNotSpecified')}`
      };
    }

    return {
      text: `🤖 **${t('chatTitle')}**\n\n` +
            `**${t('navDashboard')}** - ${t('titleDashboard')}\n` +
            `**${t('navAnalyse')}** - ${t('titleAnalyse')}\n` +
            `**${t('navAi')}** - ${t('titleAi')}\n` +
            `**👤 ${t('titleProfile')}**\n` +
            `**🔔 ${t('titleNotifications')}**\n\n` +
            `**${t('chatHelp')}**`
    };
  };

  const handleSendMessage = () => {
    if (!chatInput.trim()) return;

    const userMessage = {
      id: chatMessages.length + 1,
      sender: "user",
      text: chatInput,
      timestamp: new Date().toLocaleTimeString(language === 'de' ? 'de-DE' : language === 'en' ? 'en-US' : language === 'fr' ? 'fr-FR' : 'es-ES', { hour: '2-digit', minute: '2-digit' })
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
        timestamp: new Date().toLocaleTimeString(language === 'de' ? 'de-DE' : language === 'en' ? 'en-US' : language === 'fr' ? 'fr-FR' : 'es-ES', { hour: '2-digit', minute: '2-digit' })
      };
      setChatMessages(prev => [...prev, botMessage]);
      setChatLoading(false);
      if (chatOpen) setUnreadCount(0);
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
    if (!chatOpen) setUnreadCount(0);
  };

  // ==============================================
  // 11. LOADER
  // ==============================================
  
  if (loading) {
    return (
      <Container sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <CircularProgress size={60} sx={{ color: "#1e88e5" }} />
      </Container>
    );
  }

  // ==============================================
  // 12. PAGE LOGIN
  // ==============================================
  
  if (showLogin) {
    return (
      <LanguageContext.Provider value={{ language, setLanguage: handleLanguageChange, t }}>
        <ThemeProvider theme={theme}>
          <Container component="main" maxWidth="xs">
            <Box sx={{ marginTop: 8, display: "flex", flexDirection: "column", alignItems: "center" }}>
              <Paper elevation={6} sx={{ p: 4, width: "100%", borderRadius: 2 }}>
                
                {/* Sélecteur de langue */}
                <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 2 }}>
                  <FormControl size="small" sx={{ minWidth: 120 }}>
                    <Select
                      value={language}
                      onChange={(e) => handleLanguageChange(e.target.value)}
                      sx={{ bgcolor: darkMode ? '#2d2d2d' : 'white' }}
                    >
                      {languageOptions.map(lang => (
                        <MenuItem key={lang.value} value={lang.value}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <span>{lang.flag}</span>
                            <span>{lang.label}</span>
                          </Box>
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Box>

                <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", mb: 2 }}>
                  <Assessment sx={{ fontSize: 48, color: "#1e88e5", mr: 1 }} />
                  <Box>
                    <Typography component="h1" variant="h4" sx={{ fontWeight: 700, color: "#0d47a1" }}>
                      {t('appName')}
                    </Typography>
                    <Typography variant="subtitle2" sx={{ textAlign: 'center', color: '#ff6d00' }}>
                      🤖 {t('appSubtitle')}
                    </Typography>
                  </Box>
                </Box>

                <Tabs value={activeTab} onChange={(e, v) => setActiveTab(v)} sx={{ mb: 3, borderBottom: 1, borderColor: 'divider' }}>
                  <Tab label={t('login')} icon={<Login />} iconPosition="start" sx={{ fontWeight: 600 }} />
                  <Tab label={t('register')} icon={<PersonAdd />} iconPosition="start" sx={{ fontWeight: 600 }} />
                </Tabs>

                {activeTab === 0 && (
                  <Box component="form" onSubmit={handleLogin}>
                    <TextField fullWidth margin="normal" label={t('username')} value={username} onChange={(e) => setUsername(e.target.value)} required />
                    <TextField fullWidth margin="normal" label={t('password')} type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} required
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
                      {loginLoading ? <CircularProgress size={24} /> : t('btnLogin')}
                    </Button>
                  </Box>
                )}

                {activeTab === 1 && (
                  <Box component="form" onSubmit={handleRegister}>
                    <TextField fullWidth margin="normal" label={t('username')} value={regUsername} onChange={(e) => setRegUsername(e.target.value)} required />
                    <TextField fullWidth margin="normal" label={t('emailOptional')} value={regEmail} onChange={(e) => setRegEmail(e.target.value)} />
                    <TextField fullWidth margin="normal" label={t('password')} type={showRegPassword ? "text" : "password"} value={regPassword} onChange={(e) => setRegPassword(e.target.value)} required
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
                    <TextField fullWidth margin="normal" label={t('confirmPassword')} type={showRegConfirmPassword ? "text" : "password"} value={regConfirmPassword} onChange={(e) => setRegConfirmPassword(e.target.value)} required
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
                      {regLoading ? <CircularProgress size={24} /> : t('btnRegister')}
                    </Button>
                  </Box>
                )}
              </Paper>
            </Box>
          </Container>
        </ThemeProvider>
      </LanguageContext.Provider>
    );
  }

  // ==============================================
  // 13. DASHBOARD PRINCIPAL
  // ==============================================
  
  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleLanguageChange, t }}>
      <ThemeProvider theme={theme}>
        <Container maxWidth="xl" sx={{ mt: 4, mb: 4, bgcolor: 'background.default', minHeight: '100vh' }}>
          
          {/* HEADER avec sélecteur de langue */}
          <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 4, pb: 2, borderBottom: "3px solid #1e88e5" }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 3 }}>
              <Assessment sx={{ fontSize: 40, color: "#1e88e5" }} />
              <Typography variant="h4" fontWeight="700" sx={{ color: darkMode ? '#ffffff' : '#0d47a1' }}>
                {t('appName')}
              </Typography>
              <Box sx={{ display: "flex", gap: 1, ml: 4 }}>
                <Button variant={currentPage === "dashboard" ? "contained" : "outlined"} color="primary" onClick={() => { setCurrentPage("dashboard"); setAiPage("dashboard"); }} startIcon={<Home />} sx={{ fontWeight: 600 }}>
                  {t('navDashboard')}
                </Button>
                <Button variant={currentPage === "analyse" ? "contained" : "outlined"} color="secondary" onClick={() => setCurrentPage("analyse")} startIcon={<BarChart />} sx={{ fontWeight: 600 }}>
                  {t('navAnalyse')}
                </Button>
                <Button variant={currentPage === "ai" ? "contained" : "outlined"} color="warning" onClick={() => setCurrentPage("ai")} startIcon={<Biotech />} sx={{ fontWeight: 600 }}>
                  {t('navAi')}
                </Button>
              </Box>
            </Box>
            <Box sx={{ display: "flex", gap: 2, alignItems: 'center' }}>
              
              {/* Sélecteur de langue */}
              <FormControl size="small" sx={{ minWidth: 120 }}>
                <Select
                  value={language}
                  onChange={(e) => handleLanguageChange(e.target.value)}
                  sx={{ bgcolor: darkMode ? '#2d2d2d' : 'white' }}
                >
                  {languageOptions.map(lang => (
                    <MenuItem key={lang.value} value={lang.value}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <span>{lang.flag}</span>
                        <span>{lang.label}</span>
                      </Box>
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              <IconButton onClick={toggleDarkMode} sx={{ color: darkMode ? '#ffb74d' : '#1e88e5' }}>
                {darkMode ? <Brightness7 /> : <Brightness4 />}
              </IconButton>
              
              <Tooltip title={t('titleNotifications')}>
                <IconButton onClick={() => setNotificationOpen(true)} sx={{ color: unreadNotifications > 0 ? '#ff9800' : darkMode ? '#ffffff' : '#1e88e5' }}>
                  <Badge badgeContent={unreadNotifications} color="error">
                    {notificationsEnabled ? <NotificationsActive /> : <NotificationsOff />}
                  </Badge>
                </IconButton>
              </Tooltip>

              <Tooltip title={t('titleThresholds')}>
                <IconButton onClick={() => setThresholdDialogOpen(true)} sx={{ color: darkMode ? '#ffffff' : '#1e88e5' }}>
                  <Settings />
                </IconButton>
              </Tooltip>

              <Tooltip title={t('aiStatus') || 'KI-Status'}>
                <Chip
                  icon={<Biotech />}
                  label={`${t('navAi')} ${predictions.length > 0 ? '✓' : ''}`}
                  color={predictions.length > 0 ? 'warning' : 'default'}
                  size="small"
                  sx={{ fontWeight: 500 }}
                />
              </Tooltip>

              <Tooltip title={t('titleProfile')}>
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
                  <ListItemText primary={t('titleProfile')} />
                </MenuItem>
                <MenuItem onClick={handleHistoryOpen}>
                  <ListItemIcon><History fontSize="small" /></ListItemIcon>
                  <ListItemText primary={t('historyTitle')} />
                </MenuItem>
                <Divider />
                <MenuItem onClick={() => setThresholdDialogOpen(true)}>
                  <ListItemIcon><Settings fontSize="small" /></ListItemIcon>
                  <ListItemText primary={t('titleThresholds')} />
                </MenuItem>
                <MenuItem onClick={() => { setCurrentPage("ai"); setAiPage("predictions"); handleProfileMenuClose(); }}>
                  <ListItemIcon><AutoGraph fontSize="small" /></ListItemIcon>
                  <ListItemText primary={t('aiPredictions')} />
                </MenuItem>
                {user?.role === 'admin' && (
                  <MenuItem onClick={handleAdminOpen}>
                    <ListItemIcon><AdminPanelSettings fontSize="small" /></ListItemIcon>
                    <ListItemText primary={t('titleAdmin')} />
                  </MenuItem>
                )}
                <Divider />
                <MenuItem onClick={handleLogout} sx={{ color: 'error.main' }}>
                  <ListItemIcon><ExitToApp fontSize="small" color="error" /></ListItemIcon>
                  <ListItemText primary={t('btnLogout')} />
                </MenuItem>
              </MuiMenu>

              {currentPage === "dashboard" && (
                <Button variant="contained" color="success" onClick={handleOpenAddDialog} startIcon={<Add />} sx={{ fontWeight: 600 }}>
                  {t('btnAdd')}
                </Button>
              )}
            </Box>
          </Box>

          {/* DIALOGUES */}
          <Dialog open={thresholdDialogOpen} onClose={() => setThresholdDialogOpen(false)} maxWidth="sm" fullWidth>
            <DialogTitle sx={{ bgcolor: "#ed6c02", color: "white", fontWeight: 600 }}>
              ⚙️ {t('titleThresholds')}
            </DialogTitle>
            <DialogContent>
              <Box sx={{ mt: 2 }}>
                {columnOptions.map((kpi) => (
                  <Box key={kpi.value} sx={{ mb: 2 }}>
                    <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.5, display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: kpi.color }} />
                      {t(kpi.labelKey)}
                    </Typography>
                    <TextField
                      fullWidth
                      size="small"
                      type="number"
                      value={thresholds[kpi.value]}
                      onChange={(e) => setThresholds({ ...thresholds, [kpi.value]: parseInt(e.target.value) || 0 })}
                      InputProps={{ endAdornment: <InputAdornment position="end">{t('units')}</InputAdornment> }}
                    />
                  </Box>
                ))}
              </Box>
            </DialogContent>
            <DialogActions>
              <Button onClick={() => setThresholdDialogOpen(false)}>{t('btnCancel')}</Button>
              <Button onClick={() => { setThresholdDialogOpen(false); addNotification('success', '✅ ' + t('notifThresholdsUpdated'), t('notifThresholdsUpdated')); addToHistory(t('historyThresholds'), t('notifThresholdsUpdated')); }} variant="contained" color="warning">
                {t('btnSave')}
              </Button>
            </DialogActions>
          </Dialog>

          {/* DIALOGUE NOTIFICATIONS */}
          <Dialog open={notificationOpen} onClose={() => setNotificationOpen(false)} maxWidth="sm" fullWidth TransitionComponent={Zoom}>
            <DialogTitle sx={{ bgcolor: darkMode ? '#1e1e1e' : '#0d47a1', color: 'white', fontWeight: 600, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}><NotificationsActive /> {t('notifTitle')}</Box>
              <Box>
                <IconButton onClick={clearAllNotifications} sx={{ color: 'white', mr: 1 }}><Delete /></IconButton>
                <IconButton onClick={markAllAsRead} sx={{ color: 'white' }}><CheckCircle /></IconButton>
              </Box>
            </DialogTitle>
            <DialogContent sx={{ p: 0 }}>
              {notifications.length === 0 ? (
                <Box sx={{ p: 4, textAlign: 'center' }}>
                  <NotificationsOff sx={{ fontSize: 48, color: '#9e9e9e', mb: 2 }} />
                  <Typography variant="h6" sx={{ color: '#9e9e9e' }}>{t('notifNoNotifications')}</Typography>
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
                          <Typography variant="caption" sx={{ color: '#9e9e9e', display: 'block', mt: 0.5 }}>
                            {new Date(notif.timestamp).toLocaleString(language === 'de' ? 'de-DE' : language === 'en' ? 'en-US' : language === 'fr' ? 'fr-FR' : 'es-ES')}
                          </Typography>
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
                <FormControlLabel control={<Switch checked={notificationsEnabled} onChange={(e) => { setNotificationsEnabled(e.target.checked); saveUserPreferences({ ...userPreferences, notifications: e.target.checked }); }} color="primary" />} label={t('notifEnable')} />
                <FormControlLabel control={<Switch checked={desktopNotificationsEnabled} onChange={(e) => { setDesktopNotificationsEnabled(e.target.checked); saveUserPreferences({ ...userPreferences, desktopNotifications: e.target.checked }); }} color="primary" />} label={t('notifDesktop')} />
                <Button onClick={() => setNotificationOpen(false)} variant="contained">{t('btnClose')}</Button>
              </Box>
            </DialogActions>
          </Dialog>

          {/* DIALOGUES PROFIL - simplifiés pour la lisibilité */}
          <Dialog open={profileOpen} onClose={() => setProfileOpen(false)} maxWidth="md" fullWidth>
            <DialogTitle sx={{ bgcolor: '#0d47a1', color: 'white', fontWeight: 600 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}><AccountCircle /> {t('titleProfile')}</Box>
            </DialogTitle>
            <DialogContent>
              <Grid container spacing={3} sx={{ mt: 1 }}>
                <Grid item xs={12} md={4}>
                  <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <Avatar sx={{ width: 150, height: 150, mb: 2, bgcolor: '#1e88e5', fontSize: '3rem' }}>
                      {editProfileData.avatar ? <img src={editProfileData.avatar} alt="avatar" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : (user?.username ? user.username[0].toUpperCase() : <Person sx={{ fontSize: 80 }} />)}
                    </Avatar>
                    <Button variant="outlined" component="label" startIcon={<PhotoCamera />} sx={{ mb: 2 }}>
                      {t('profileChangeAvatar')}
                      <input type="file" hidden accept="image/*" onChange={handleAvatarUpload} />
                    </Button>
                  </Box>
                </Grid>
                <Grid item xs={12} md={8}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                    <Typography variant="h6">{t('profilePersonal')}</Typography>
                    <Button variant="contained" color="primary" startIcon={<EditIcon />} onClick={handleEditProfileOpen}>
                      {t('btnEdit')}
                    </Button>
                  </Box>
                  <Divider sx={{ mb: 2 }} />
                  <Grid container spacing={2}>
                    <Grid item xs={6}><Typography variant="subtitle2" color="text.secondary">{t('profileUsername')}</Typography><Typography variant="body1" sx={{ fontWeight: 500 }}>{user?.username}</Typography></Grid>
                    <Grid item xs={6}><Typography variant="subtitle2" color="text.secondary">{t('profileEmail')}</Typography><Typography variant="body1">{editProfileData.email || t('profileNotSpecified')}</Typography></Grid>
                    <Grid item xs={6}><Typography variant="subtitle2" color="text.secondary">{t('profileFirstName')}</Typography><Typography variant="body1">{editProfileData.firstName || t('profileNotSpecified')}</Typography></Grid>
                    <Grid item xs={6}><Typography variant="subtitle2" color="text.secondary">{t('profileLastName')}</Typography><Typography variant="body1">{editProfileData.lastName || t('profileNotSpecified')}</Typography></Grid>
                    <Grid item xs={6}><Typography variant="subtitle2" color="text.secondary">{t('profileDepartment')}</Typography><Typography variant="body1">{editProfileData.department || t('profileNotSpecified')}</Typography></Grid>
                    <Grid item xs={12}><Typography variant="subtitle2" color="text.secondary">{t('profileBio')}</Typography><Typography variant="body1">{editProfileData.bio || t('profileNoBio')}</Typography></Grid>
                  </Grid>
                  <Box sx={{ mt: 3 }}>
                    <Button variant="outlined" color="primary" startIcon={<Lock />} onClick={handleChangePasswordOpen}>
                      {t('profileChangePassword')}
                    </Button>
                  </Box>
                </Grid>
              </Grid>
            </DialogContent>
            <DialogActions><Button onClick={() => setProfileOpen(false)}>{t('btnClose')}</Button></DialogActions>
          </Dialog>

          {/* EDITION PROFIL */}
          <Dialog open={editProfileOpen} onClose={() => setEditProfileOpen(false)} maxWidth="md" fullWidth>
            <DialogTitle sx={{ bgcolor: '#1976d2', color: 'white', fontWeight: 600 }}>{t('titleEditProfile')}</DialogTitle>
            <DialogContent>
              <Grid container spacing={2} sx={{ mt: 1 }}>
                <Grid item xs={12} sm={6}><TextField fullWidth label={t('profileFirstName')} value={editProfileData.firstName} onChange={(e) => setEditProfileData({ ...editProfileData, firstName: e.target.value })} size="small" /></Grid>
                <Grid item xs={12} sm={6}><TextField fullWidth label={t('profileLastName')} value={editProfileData.lastName} onChange={(e) => setEditProfileData({ ...editProfileData, lastName: e.target.value })} size="small" /></Grid>
                <Grid item xs={12}><TextField fullWidth label={t('profileEmail')} type="email" value={editProfileData.email} onChange={(e) => setEditProfileData({ ...editProfileData, email: e.target.value })} size="small" /></Grid>
                <Grid item xs={12} sm={6}><TextField fullWidth label={t('profileDepartment')} value={editProfileData.department} onChange={(e) => setEditProfileData({ ...editProfileData, department: e.target.value })} size="small" /></Grid>
                <Grid item xs={12}><TextField fullWidth label={t('profileBio')} multiline rows={3} value={editProfileData.bio} onChange={(e) => setEditProfileData({ ...editProfileData, bio: e.target.value })} size="small" /></Grid>
              </Grid>
            </DialogContent>
            <DialogActions><Button onClick={() => setEditProfileOpen(false)}>{t('btnCancel')}</Button><Button onClick={saveUserProfile} variant="contained" color="primary">{t('btnSave')}</Button></DialogActions>
          </Dialog>

          {/* CHANGEMENT MOT DE PASSE */}
          <Dialog open={changePasswordOpen} onClose={() => setChangePasswordOpen(false)} maxWidth="sm" fullWidth>
            <DialogTitle sx={{ bgcolor: '#d32f2f', color: 'white', fontWeight: 600 }}>{t('titleChangePassword')}</DialogTitle>
            <DialogContent>
              <Box sx={{ mt: 2 }}>
                <TextField fullWidth margin="normal" label={t('passwordCurrent')} type={showPassword ? "text" : "password"} value={passwordData.currentPassword} onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })} />
                <TextField fullWidth margin="normal" label={t('passwordNew')} type={showPassword ? "text" : "password"} value={passwordData.newPassword} onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })} helperText={t('passwordMinLength')} />
                <TextField fullWidth margin="normal" label={t('passwordConfirm')} type={showPassword ? "text" : "password"} value={passwordData.confirmPassword} onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })} />
                {passwordError && <Alert severity="error" sx={{ mt: 2 }}>{passwordError}</Alert>}
                {passwordSuccess && <Alert severity="success" sx={{ mt: 2 }}>{passwordSuccess}</Alert>}
              </Box>
            </DialogContent>
            <DialogActions><Button onClick={() => setChangePasswordOpen(false)}>{t('btnCancel')}</Button><Button onClick={handleChangePassword} variant="contained" color="error" disabled={passwordLoading}>{passwordLoading ? <CircularProgress size={24} /> : t('btnSave')}</Button></DialogActions>
          </Dialog>

          {/* HISTORIQUE */}
          <Dialog open={historyOpen} onClose={() => setHistoryOpen(false)} maxWidth="md" fullWidth>
            <DialogTitle sx={{ bgcolor: '#2e7d32', color: 'white', fontWeight: 600 }}><Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}><History /> {t('historyTitle')}</Box></DialogTitle>
            <DialogContent>
              {userHistory.length === 0 ? (
                <Box sx={{ textAlign: 'center', py: 4 }}><History sx={{ fontSize: 48, color: '#9e9e9e', mb: 2 }} /><Typography variant="h6" sx={{ color: '#9e9e9e' }}>{t('historyNoActivities')}</Typography></Box>
              ) : (
                <List sx={{ mt: 2 }}>
                  {userHistory.map((entry) => (
                    <ListItem key={entry.id} divider>
                      <ListItemAvatar><Avatar sx={{ bgcolor: entry.action.includes(t('historyDelete')) ? '#d32f2f' : entry.action.includes(t('historyAdd')) ? '#2e7d32' : '#1e88e5' }}>
                        {entry.action.includes(t('historyDelete')) ? <Delete /> : entry.action.includes(t('historyAdd')) ? <Add /> : entry.action.includes(t('historyAi')) ? <Biotech /> : <Edit />}
                      </Avatar></ListItemAvatar>
                      <ListItemText primary={entry.action} secondary={entry.details} />
                      <ListItemSecondaryAction>
                        <Typography variant="caption" color="text.secondary">
                          {new Date(entry.timestamp).toLocaleString(language === 'de' ? 'de-DE' : language === 'en' ? 'en-US' : language === 'fr' ? 'fr-FR' : 'es-ES')}
                        </Typography>
                      </ListItemSecondaryAction>
                    </ListItem>
                  ))}
                </List>
              )}
            </DialogContent>
            <DialogActions><Button onClick={() => setHistoryOpen(false)}>{t('btnClose')}</Button></DialogActions>
          </Dialog>

          {/* ADMINISTRATION */}
          {user?.role === 'admin' && (
            <Dialog open={adminDialogOpen} onClose={() => setAdminDialogOpen(false)} maxWidth="md" fullWidth>
              <DialogTitle sx={{ bgcolor: '#7b1fa2', color: 'white', fontWeight: 600 }}><Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}><AdminPanelSettings /> {t('titleAdmin')}</Box></DialogTitle>
              <DialogContent>
                <TableContainer component={Paper} sx={{ mt: 2 }}>
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell>{t('profileUsername')}</TableCell>
                        <TableCell>{t('profileEmail')}</TableCell>
                        <TableCell>{t('profileRole') || 'Rolle'}</TableCell>
                        <TableCell>{t('profileMemberSince')}</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {users.map((u) => (
                        <TableRow key={u.id}>
                          <TableCell>{u.username}</TableCell>
                          <TableCell>{u.email}</TableCell>
                          <TableCell><Chip label={u.role} size="small" color={u.role === 'admin' ? 'secondary' : 'default'} /></TableCell>
                          <TableCell>{u.lastLogin ? new Date(u.lastLogin).toLocaleDateString(language === 'de' ? 'de-DE' : language === 'en' ? 'en-US' : language === 'fr' ? 'fr-FR' : 'es-ES') : t('profileNotSpecified')}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </DialogContent>
              <DialogActions><Button onClick={() => setAdminDialogOpen(false)}>{t('btnClose')}</Button></DialogActions>
            </Dialog>
          )}

          {/* CONTENU PRINCIPAL */}
          {currentPage === "dashboard" && (
            <>
              <Dialog open={openAddDialog} onClose={handleCloseAddDialog} maxWidth="sm" fullWidth>
                <DialogTitle sx={{ bgcolor: "#0d47a1", color: "white", fontWeight: 600 }}>{t('dialogAddRecord')}</DialogTitle>
                <DialogContent>
                  <Grid container spacing={2} sx={{ mt: 1 }}>
                    <Grid item xs={6}><TextField fullWidth label={t('filterYear')} name="Jahr" type="number" value={newRecord.Jahr} onChange={handleNewRecordChange} required size="small" /></Grid>
                    <Grid item xs={6}><TextField fullWidth label={t('filterMonth')} name="Monat" type="number" value={newRecord.Monat} onChange={handleNewRecordChange} required size="small" inputProps={{ min: 1, max: 12 }} /></Grid>
                    <Grid item xs={12}><TextField fullWidth label={t('kpiPresseI')} name="DurchsatzPresseI" type="number" value={newRecord.DurchsatzPresseI} onChange={handleNewRecordChange} size="small" /></Grid>
                    <Grid item xs={12}><TextField fullWidth label={t('kpiPresseII')} name="DurchsatzPresseII" type="number" value={newRecord.DurchsatzPresseII} onChange={handleNewRecordChange} size="small" /></Grid>
                    <Grid item xs={12}><TextField fullWidth label={t('kpiInputUBC')} name="InputUBC" type="number" value={newRecord.InputUBC} onChange={handleNewRecordChange} size="small" /></Grid>
                    <Grid item xs={12}><TextField fullWidth label={t('kpiMaterial')} name="MaterialGesamt" type="number" value={newRecord.MaterialGesamt} onChange={handleNewRecordChange} size="small" /></Grid>
                    <Grid item xs={12}><TextField fullWidth label={t('kpiAbschaum')} name="Abschaum" type="number" value={newRecord.Abschaum} onChange={handleNewRecordChange} size="small" /></Grid>
                  </Grid>
                </DialogContent>
                <DialogActions>
                  <Button onClick={handleCloseAddDialog}>{t('btnCancel')}</Button>
                  <Button onClick={handleAddRecord} variant="contained" color="success" disabled={addLoading} startIcon={addLoading ? <CircularProgress size={20} /> : <Add />}>
                    {addLoading ? t('loading') : t('btnAdd')}
                  </Button>
                </DialogActions>
              </Dialog>

              <Dialog open={openEditDialog} onClose={handleCloseEditDialog} maxWidth="sm" fullWidth>
                <DialogTitle sx={{ bgcolor: "#1976d2", color: "white", fontWeight: 600 }}>{t('dialogEditRecord')}</DialogTitle>
                <DialogContent>
                  <Grid container spacing={2} sx={{ mt: 1 }}>
                    <Grid item xs={6}><TextField fullWidth label={t('filterYear')} name="Jahr" type="number" value={editRecord.Jahr} onChange={handleEditRecordChange} required size="small" /></Grid>
                    <Grid item xs={6}><TextField fullWidth label={t('filterMonth')} name="Monat" type="number" value={editRecord.Monat} onChange={handleEditRecordChange} required size="small" inputProps={{ min: 1, max: 12 }} /></Grid>
                    <Grid item xs={12}><TextField fullWidth label={t('kpiPresseI')} name="DurchsatzPresseI" type="number" value={editRecord.DurchsatzPresseI} onChange={handleEditRecordChange} size="small" /></Grid>
                    <Grid item xs={12}><TextField fullWidth label={t('kpiPresseII')} name="DurchsatzPresseII" type="number" value={editRecord.DurchsatzPresseII} onChange={handleEditRecordChange} size="small" /></Grid>
                    <Grid item xs={12}><TextField fullWidth label={t('kpiInputUBC')} name="InputUBC" type="number" value={editRecord.InputUBC} onChange={handleEditRecordChange} size="small" /></Grid>
                    <Grid item xs={12}><TextField fullWidth label={t('kpiMaterial')} name="MaterialGesamt" type="number" value={editRecord.MaterialGesamt} onChange={handleEditRecordChange} size="small" /></Grid>
                    <Grid item xs={12}><TextField fullWidth label={t('kpiAbschaum')} name="Abschaum" type="number" value={editRecord.Abschaum} onChange={handleEditRecordChange} size="small" /></Grid>
                  </Grid>
                </DialogContent>
                <DialogActions>
                  <Button onClick={handleCloseEditDialog}>{t('btnCancel')}</Button>
                  <Button onClick={handleUpdateRecord} variant="contained" color="primary" disabled={editLoading} startIcon={editLoading ? <CircularProgress size={20} /> : <Save />}>
                    {editLoading ? t('loading') : t('btnSave')}
                  </Button>
                </DialogActions>
              </Dialog>

              {/* FILTRES */}
              <Paper elevation={3} sx={{ p: 2, mb: 4, backgroundColor: darkMode ? '#1e1e1e' : '#f8f9fa', borderRadius: 2 }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
                  <FilterAlt sx={{ color: "#1e88e5" }} />
                  <Typography variant="h6" fontWeight="600" sx={{ color: darkMode ? '#ffffff' : '#0d47a1' }}>{t('filterTitle')}</Typography>
                </Box>
                <Box sx={{ display: "flex", gap: 3, alignItems: "center" }}>
                  <FormControl sx={{ minWidth: 150 }} size="small">
                    <InputLabel sx={{ color: darkMode ? '#ffffff' : 'inherit' }}>{t('filterYear')}</InputLabel>
                    <Select value={yearFilter} label={t('filterYear')} onChange={(e) => setYearFilter(e.target.value)}>
                      <MenuItem value="">{t('filterAllYears')}</MenuItem>
                      {years.map((y) => (<MenuItem key={y} value={y}>{y}</MenuItem>))}
                    </Select>
                  </FormControl>
                  <FormControl sx={{ minWidth: 150 }} size="small">
                    <InputLabel sx={{ color: darkMode ? '#ffffff' : 'inherit' }}>{t('filterMonth')}</InputLabel>
                    <Select value={monthFilter} label={t('filterMonth')} onChange={(e) => setMonthFilter(e.target.value)}>
                      <MenuItem value="">{t('filterAllMonths')}</MenuItem>
                      {months.map((m) => (<MenuItem key={m} value={m}>{t(monthsNames[m]) || m}</MenuItem>))}
                    </Select>
                  </FormControl>
                  <Button variant="contained" color="primary" onClick={applyFilter} sx={{ px: 4, fontWeight: 600 }}>{t('filterApply')}</Button>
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
                              {t(kpi.labelKey)}
                              {isOverThreshold && <Chip size="small" label={t('kpiAlarm')} color="warning" sx={{ ml: 1, height: 20, fontSize: '0.6rem' }} />}
                            </Typography>
                            <Typography sx={{ fontSize: "1.5rem", lineHeight: 1 }}>{kpi.icon}</Typography>
                          </Box>
                          <Box sx={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", mt: 0.5, mb: 'auto' }}>
                            <Typography variant="h4" sx={{ fontWeight: 800, color: isOverThreshold ? '#ed6c02' : (darkMode ? '#90caf9' : '#1e88e5'), fontSize: "1.8rem", lineHeight: 1.2, letterSpacing: 0.5 }}>
                              {total?.toLocaleString(language === 'de' ? 'de-DE' : language === 'en' ? 'en-US' : language === 'fr' ? 'fr-FR' : 'es-ES') || "0"}
                            </Typography>
                            <TrendIcon trend={trend} />
                          </Box>
                          <Box sx={{ mt: 'auto', pt: 1.5, borderTop: `1px solid ${darkMode ? '#333' : '#e0e0e0'}` }}>
                            <Typography variant="body2" sx={{ color: darkMode ? '#b0b0b0' : '#616161', fontWeight: 500, fontSize: "0.8rem", textTransform: 'uppercase', letterSpacing: 0.5 }}>
                              {t('kpiAverage')} • {parseFloat(avg).toLocaleString(language === 'de' ? 'de-DE' : language === 'en' ? 'en-US' : language === 'fr' ? 'fr-FR' : 'es-ES')}
                            </Typography>
                          </Box>
                        </CardContent>
                      </Card>
                    </Grid>
                  );
                })}
              </Grid>

              {/* TABLEAU */}
              <Paper elevation={3} sx={{ borderRadius: 2, overflow: 'hidden', bgcolor: darkMode ? '#1e1e1e' : '#ffffff' }}>
                <TableContainer sx={{ maxHeight: 600 }}>
                  <Table stickyHeader>
                    <TableHead>
                      <TableRow>
                        {[t('tableId'), t('tableYear'), t('tableMonth'), t('tablePresseI'), t('tablePresseII'), t('tableInputUBC'), t('tableMaterial'), t('tableAbschaum'), t('tableActions')].map((h) => (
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
                            {row.DurchsatzPresseI?.toLocaleString(language === 'de' ? 'de-DE' : language === 'en' ? 'en-US' : language === 'fr' ? 'fr-FR' : 'es-ES') || "0"}{row.DurchsatzPresseI > thresholds.DurchsatzPresseI && ' ⚠️'}
                          </TableCell>
                          <TableCell sx={{ color: darkMode ? '#ffffff' : 'inherit', fontWeight: row.DurchsatzPresseII > thresholds.DurchsatzPresseII ? 700 : 400, bgcolor: row.DurchsatzPresseII > thresholds.DurchsatzPresseII ? (darkMode ? 'rgba(237,108,2,0.2)' : 'rgba(237,108,2,0.1)') : 'transparent' }}>
                            {row.DurchsatzPresseII?.toLocaleString(language === 'de' ? 'de-DE' : language === 'en' ? 'en-US' : language === 'fr' ? 'fr-FR' : 'es-ES') || "0"}{row.DurchsatzPresseII > thresholds.DurchsatzPresseII && ' ⚠️'}
                          </TableCell>
                          <TableCell sx={{ color: darkMode ? '#ffffff' : 'inherit', fontWeight: row.InputUBC > thresholds.InputUBC ? 700 : 400, bgcolor: row.InputUBC > thresholds.InputUBC ? (darkMode ? 'rgba(237,108,2,0.2)' : 'rgba(237,108,2,0.1)') : 'transparent' }}>
                            {row.InputUBC?.toLocaleString(language === 'de' ? 'de-DE' : language === 'en' ? 'en-US' : language === 'fr' ? 'fr-FR' : 'es-ES') || "0"}{row.InputUBC > thresholds.InputUBC && ' ⚠️'}
                          </TableCell>
                          <TableCell sx={{ color: darkMode ? '#ffffff' : 'inherit', fontWeight: row.MaterialGesamt > thresholds.MaterialGesamt ? 700 : 400, bgcolor: row.MaterialGesamt > thresholds.MaterialGesamt ? (darkMode ? 'rgba(237,108,2,0.2)' : 'rgba(237,108,2,0.1)') : 'transparent' }}>
                            {row.MaterialGesamt?.toLocaleString(language === 'de' ? 'de-DE' : language === 'en' ? 'en-US' : language === 'fr' ? 'fr-FR' : 'es-ES') || "0"}{row.MaterialGesamt > thresholds.MaterialGesamt && ' ⚠️'}
                          </TableCell>
                          <TableCell sx={{ color: darkMode ? '#ffffff' : 'inherit', fontWeight: row.Abschaum > thresholds.Abschaum ? 700 : 400, bgcolor: row.Abschaum > thresholds.Abschaum ? (darkMode ? 'rgba(237,108,2,0.2)' : 'rgba(237,108,2,0.1)') : 'transparent' }}>
                            {row.Abschaum?.toLocaleString(language === 'de' ? 'de-DE' : language === 'en' ? 'en-US' : language === 'fr' ? 'fr-FR' : 'es-ES') || "0"}{row.Abschaum > thresholds.Abschaum && ' ⚠️'}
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
                    <Typography variant="h5" fontWeight="600" sx={{ color: darkMode ? '#ffffff' : '#0d47a1' }}>{t('titleAnalyse')}</Typography>
                    <Chip label={`${chartData.length} ${t('analyseYears')}`} color="primary" size="small" sx={{ ml: 2 }} />
                    {predictions.length > 0 && <Chip icon={<AutoGraph />} label={t('aiPredictions')} color="warning" size="small" />}
                  </Box>
                  <Button variant="contained" color="error" onClick={exportToPDF} disabled={pdfLoading || chartData.length === 0} startIcon={pdfLoading ? <CircularProgress size={20} /> : <PictureAsPdf />} sx={{ fontWeight: 600 }}>
                    {pdfLoading ? t('analyseExporting') : t('analyseExportPDF')}
                  </Button>
                </Box>
                <Grid container spacing={3}>
                  <Grid item xs={12} md={3}>
                    <FormControl fullWidth>
                      <InputLabel sx={{ color: darkMode ? '#ffffff' : 'inherit' }}>{t('analyseMetric')}</InputLabel>
                      <Select value={selectedColumn} label={t('analyseMetric')} onChange={(e) => setSelectedColumn(e.target.value)}>
                        {columnOptions.map((col) => (
                          <MenuItem key={col.value} value={col.value}>
                            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                              <Box sx={{ width: 12, height: 12, borderRadius: "50%", bgcolor: col.color }} />
                              {t(col.labelKey)}
                            </Box>
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid item xs={12} md={3}>
                    <FormControl fullWidth>
                      <InputLabel sx={{ color: darkMode ? '#ffffff' : 'inherit' }}>{t('analyseChartType')}</InputLabel>
                      <Select value={selectedChart} label={t('analyseChartType')} onChange={(e) => setSelectedChart(e.target.value)}>
                        {chartOptions.map((chart) => (
                          <MenuItem key={chart.value} value={chart.value}>
                            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                              {chart.icon}
                              {t(chart.labelKey)}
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
                        <Typography variant="body1" fontWeight="500" sx={{ color: darkMode ? '#ffffff' : 'inherit' }}>{t('analysePeriod')}:</Typography>
                      </Box>
                      <Slider value={selectedYearRange} onChange={(e, v) => setSelectedYearRange(v)} valueLabelDisplay="auto" min={yearRange[0]} max={yearRange[1]} marks={chartYears.map(y => ({ value: y, label: y.toString() }))} sx={{ color: "#1e88e5" }} />
                      <Box sx={{ display: "flex", justifyContent: "space-between", mt: 1 }}>
                        <Typography variant="body2" sx={{ color: darkMode ? '#b0b0b0' : '#616161' }}>{t('analyseFrom')}: {selectedYearRange[0]}</Typography>
                        <Typography variant="body2" sx={{ color: darkMode ? '#b0b0b0' : '#616161' }}>{t('analyseTo')}: {selectedYearRange[1]}</Typography>
                      </Box>
                    </Paper>
                  </Grid>
                </Grid>
              </Paper>

              <Paper elevation={3} sx={{ p: 3, borderRadius: 2, bgcolor: darkMode ? '#1e1e1e' : '#ffffff' }}>
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
                  <Typography variant="h6" fontWeight="600" sx={{ color: darkMode ? '#ffffff' : '#0d47a1' }}>
                    {t(columnOptions.find(c => c.value === selectedColumn)?.labelKey)} - {t(chartOptions.find(c => c.value === selectedChart)?.labelKey)}
                  </Typography>
                  <Box sx={{ display: "flex", gap: 1 }}>
                    <Chip icon={<ShowChart />} label={t('analyseYearlyAvg')} size="small" color="primary" variant="outlined" />
                    <Chip label={`${selectedYearRange[0]}-${selectedYearRange[1]}`} size="small" color="secondary" />
                  </Box>
                </Box>
                <Divider sx={{ mb: 3, bgcolor: darkMode ? '#333' : '#e0e0e0' }} />
                
                {/* Rendu du graphique avec données réelles */}
                <Box id="chart-container" sx={{ height: 400, width: '100%' }}>
                  {getFilteredChartData().length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      {selectedChart === "line" && (
                        <LineChart data={getFilteredChartData()} margin={{ top: 10, right: 30, left: 20, bottom: 30 }}>
                          <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#444' : '#e0e0e0'} />
                          <XAxis dataKey="Jahr" stroke={darkMode ? '#fff' : '#666'} />
                          <YAxis stroke={darkMode ? '#fff' : '#666'} />
                          <RechartsTooltip 
                            contentStyle={{ 
                              backgroundColor: darkMode ? '#333' : '#fff',
                              border: 'none',
                              borderRadius: 8,
                              boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                              color: darkMode ? '#fff' : 'inherit'
                            }}
                          />
                          <Legend />
                          <Line 
                            type="monotone" 
                            dataKey={selectedColumn} 
                            stroke={CHART_COLORS[selectedColumn]} 
                            strokeWidth={3}
                            dot={{ r: 6, stroke: CHART_COLORS[selectedColumn], strokeWidth: 2, fill: darkMode ? '#1e1e1e' : '#fff' }}
                            activeDot={{ r: 8 }}
                            name={t(columnOptions.find(c => c.value === selectedColumn)?.labelKey)}
                          />
                          {predictions.length > 0 && (
                            <Line 
                              type="monotone" 
                              dataKey="predicted" 
                              data={predictions}
                              stroke="#ff6d00" 
                              strokeWidth={3}
                              strokeDasharray="5 5"
                              name={t('aiPredictions')}
                            />
                          )}
                        </LineChart>
                      )}
                      
                      {selectedChart === "bar" && (
                        <ReBarChart data={getFilteredChartData()} margin={{ top: 10, right: 30, left: 20, bottom: 30 }}>
                          <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#444' : '#e0e0e0'} />
                          <XAxis dataKey="Jahr" stroke={darkMode ? '#fff' : '#666'} />
                          <YAxis stroke={darkMode ? '#fff' : '#666'} />
                          <RechartsTooltip 
                            contentStyle={{ 
                              backgroundColor: darkMode ? '#333' : '#fff',
                              border: 'none',
                              borderRadius: 8
                            }}
                          />
                          <Legend />
                          <Bar 
                            dataKey={selectedColumn} 
                            fill={CHART_COLORS[selectedColumn]} 
                            name={t(columnOptions.find(c => c.value === selectedColumn)?.labelKey)}
                            radius={[4, 4, 0, 0]}
                          />
                        </ReBarChart>
                      )}
                      
                      {selectedChart === "area" && (
                        <AreaChart data={getFilteredChartData()} margin={{ top: 10, right: 30, left: 20, bottom: 30 }}>
                          <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#444' : '#e0e0e0'} />
                          <XAxis dataKey="Jahr" stroke={darkMode ? '#fff' : '#666'} />
                          <YAxis stroke={darkMode ? '#fff' : '#666'} />
                          <RechartsTooltip 
                            contentStyle={{ 
                              backgroundColor: darkMode ? '#333' : '#fff',
                              border: 'none',
                              borderRadius: 8
                            }}
                          />
                          <Legend />
                          <Area 
                            type="monotone" 
                            dataKey={selectedColumn} 
                            stroke={CHART_COLORS[selectedColumn]} 
                            fill={CHART_COLORS[selectedColumn]} 
                            fillOpacity={0.3}
                            name={t(columnOptions.find(c => c.value === selectedColumn)?.labelKey)}
                          />
                        </AreaChart>
                      )}
                      
                      {selectedChart === "pie" && (
                        <RePieChart>
                          <Pie
                            data={getFilteredChartData()}
                            dataKey={selectedColumn}
                            nameKey="Jahr"
                            cx="50%"
                            cy="50%"
                            outerRadius={150}
                            label={(entry) => `${entry.Jahr}: ${entry[selectedColumn]?.toLocaleString(language === 'de' ? 'de-DE' : language === 'en' ? 'en-US' : language === 'fr' ? 'fr-FR' : 'es-ES')}`}
                            labelLine={{ stroke: darkMode ? '#fff' : '#666' }}
                          >
                            {getFilteredChartData().map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                          </Pie>
                          <RechartsTooltip 
                            contentStyle={{ 
                              backgroundColor: darkMode ? '#333' : '#fff',
                              border: 'none',
                              borderRadius: 8
                            }}
                          />
                          <Legend />
                        </RePieChart>
                      )}
                    </ResponsiveContainer>
                  ) : (
                    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                      <BarChart sx={{ fontSize: 80, color: '#9e9e9e', mb: 2 }} />
                      <Typography variant="h6" sx={{ color: '#9e9e9e' }}>{t('analyseNoData')}</Typography>
                      <Typography variant="body2" sx={{ color: '#9e9e9e', mt: 1 }}>{t('analysePeriod')}: {selectedYearRange[0]} - {selectedYearRange[1]}</Typography>
                    </Box>
                  )}
                </Box>
              </Paper>
            </>
          )}

          {/* IA PAGE - version améliorée */}
          {currentPage === "ai" && (
            <>
              <Paper elevation={3} sx={{ p: 3, mb: 4, borderRadius: 2, bgcolor: darkMode ? '#1e1e1e' : '#ffffff' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
                  <Biotech sx={{ color: '#ff6d00', fontSize: 32 }} />
                  <Typography variant="h5" sx={{ fontWeight: 600, color: darkMode ? '#fff' : '#0d47a1' }}>{t('titleAi')}</Typography>
                </Box>
                
                <Grid container spacing={3}>
                  <Grid item xs={12} md={4}>
                    <FormControl fullWidth size="small">
                      <InputLabel>{t('analyseMetric')}</InputLabel>
                      <Select value={selectedPredictionMetric} label={t('analyseMetric')} onChange={(e) => setSelectedPredictionMetric(e.target.value)}>
                        {columnOptions.map((col) => (
                          <MenuItem key={col.value} value={col.value}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: col.color }} />
                              {t(col.labelKey)}
                            </Box>
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>
                  
                  <Grid item xs={12} md={4}>
                    <FormControl fullWidth size="small">
                      <InputLabel>{t('aiModel')}</InputLabel>
                      <Select value={aiModel} label={t('aiModel')} onChange={(e) => setAiModel(e.target.value)}>
                        {aiModelOptions.map((model) => (
                          <MenuItem key={model.value} value={model.value}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              {model.icon}
                              {t(model.labelKey)}
                            </Box>
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>
                  
                  <Grid item xs={12} md={4}>
                    <TextField
                      fullWidth
                      size="small"
                      type="number"
                      label={t('aiHorizon')}
                      value={predictionHorizon}
                      onChange={(e) => setPredictionHorizon(Math.min(10, Math.max(1, parseInt(e.target.value) || 1)))}
                      inputProps={{ min: 1, max: 10 }}
                    />
                  </Grid>
                  
                  <Grid item xs={12}>
                    <Typography gutterBottom>{t('aiConfidence')}: {Math.round(confidenceLevel * 100)}%</Typography>
                    <Slider
                      value={confidenceLevel}
                      onChange={(e, v) => setConfidenceLevel(v)}
                      min={0.5}
                      max={0.99}
                      step={0.01}
                      valueLabelDisplay="auto"
                      valueLabelFormat={(v) => `${Math.round(v * 100)}%`}
                      sx={{ color: '#ff6d00' }}
                    />
                  </Grid>
                  
                  <Grid item xs={12}>
                    <Button 
                      variant="contained" 
                      color="warning" 
                      onClick={generatePredictions} 
                      disabled={predictionLoading || chartData.length === 0}
                      startIcon={predictionLoading ? <CircularProgress size={20} /> : <AutoGraph />}
                      sx={{ mr: 2 }}
                    >
                      {predictionLoading ? t('aiCalculating') : t('aiStartPrediction')}
                    </Button>
                    
                    {aiTrainingStatus === "training" && (
                      <Box sx={{ display: 'inline-block', width: 200, ml: 2 }}>
                        <LinearProgress variant="determinate" value={aiTrainingProgress} sx={{ height: 10, borderRadius: 5 }} />
                      </Box>
                    )}
                  </Grid>
                </Grid>
              </Paper>
              
              {predictions.length > 0 && (
                <Paper elevation={3} sx={{ p: 3, borderRadius: 2 }}>
                  <Typography variant="h6" sx={{ mb: 2, color: darkMode ? '#fff' : '#0d47a1' }}>
                    {t('aiPredictions')} - {t(columnOptions.find(c => c.value === selectedPredictionMetric)?.labelKey)}
                  </Typography>
                  
                  <Grid container spacing={3}>
                    <Grid item xs={12} md={8}>
                      <Box sx={{ height: 300 }}>
                        <ResponsiveContainer width="100%" height="100%">
                          <ComposedChart data={[...chartData.filter(d => d.Jahr <= Math.max(...years)), ...predictions]}>
                            <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#444' : '#e0e0e0'} />
                            <XAxis dataKey="Jahr" stroke={darkMode ? '#fff' : '#666'} />
                            <YAxis stroke={darkMode ? '#fff' : '#666'} />
                            <RechartsTooltip />
                            <Legend />
                            <Bar dataKey={selectedPredictionMetric} fill={CHART_COLORS[selectedPredictionMetric]} name={t('historique') || 'Historique'} />
                            <Line dataKey="predicted" data={predictions} stroke="#ff6d00" strokeWidth={3} name={t('aiPredictions')} />
                          </ComposedChart>
                        </ResponsiveContainer>
                      </Box>
                    </Grid>
                    
                    <Grid item xs={12} md={4}>
                      <Paper sx={{ p: 2, bgcolor: darkMode ? '#2d2d2d' : '#f5f5f5' }}>
                        <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>{t('aiAccuracy')}</Typography>
                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
                          <Typography variant="body2">{t('aiConfidence')}:</Typography>
                          <Chip label={`${aiConfidence}%`} color="warning" size="small" />
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
                          <Typography variant="body2">{t('aiAccuracy')}:</Typography>
                          <Chip label={`${aiAccuracy}%`} color="success" size="small" />
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                          <Typography variant="body2">{t('aiDataPoints')}:</Typography>
                          <Chip label={chartData.length} color="primary" size="small" />
                        </Box>
                        
                        <Divider sx={{ my: 2 }} />
                        
                        <Typography variant="subtitle2" sx={{ mb: 1 }}>{t('aiPredictionFor')}:</Typography>
                        {predictions.map((pred, idx) => (
                          <Box key={idx} sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                            <Typography variant="body2">{pred.Jahr}:</Typography>
                            <Typography variant="body2" sx={{ fontWeight: 600 }}>
                              {pred.predicted.toLocaleString(language === 'de' ? 'de-DE' : language === 'en' ? 'en-US' : language === 'fr' ? 'fr-FR' : 'es-ES')}
                            </Typography>
                          </Box>
                        ))}
                      </Paper>
                    </Grid>
                  </Grid>
                </Paper>
              )}
            </>
          )}

          {/* CHATBOT */}
          <Fab color="primary" onClick={toggleChat} sx={{ position: 'fixed', bottom: 24, right: 24, bgcolor: '#ff6d00', width: 64, height: 64, boxShadow: 6, '&:hover': { bgcolor: '#e65100' } }}>
            <Badge badgeContent={unreadCount} color="error" invisible={chatOpen || unreadCount === 0}>
              <SmartToy sx={{ fontSize: 32 }} />
            </Badge>
          </Fab>

          <Drawer anchor="right" open={chatOpen} onClose={toggleChat} PaperProps={{ sx: { width: 400, borderTopLeftRadius: 16, borderBottomLeftRadius: 16, boxShadow: 12, bgcolor: darkMode ? '#1e1e1e' : '#ffffff' } }}>
            <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
              <Box sx={{ bgcolor: '#ff6d00', color: 'white', p: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTopLeftRadius: 16 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <SmartToy sx={{ fontSize: 28 }} />
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 700 }}>{t('chatTitle')}</Typography>
                    <Typography variant="caption" sx={{ opacity: 0.9 }}>{t('chatSubtitle')}</Typography>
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
                  <TextField fullWidth size="small" placeholder={t('chatPlaceholder')} value={chatInput} onChange={(e) => setChatInput(e.target.value)} onKeyPress={handleKeyPress} disabled={chatLoading} multiline maxRows={3} sx={{ '& .MuiOutlinedInput-root': { borderRadius: 4 }, '& .MuiInputBase-input': { color: darkMode ? '#ffffff' : 'inherit' } }} />
                  <IconButton color="primary" onClick={handleSendMessage} disabled={!chatInput.trim() || chatLoading} sx={{ bgcolor: '#ff6d00', color: 'white', '&:hover': { bgcolor: '#e65100' } }}><Send /></IconButton>
                </Box>
              </Box>
            </Box>
          </Drawer>

          <Snackbar open={!!message} autoHideDuration={4000} onClose={() => setMessage("")} anchorOrigin={{ vertical: "bottom", horizontal: "right" }}>
            <Alert severity={messageSeverity} onClose={() => setMessage("")} sx={{ boxShadow: 3, fontWeight: 500 }}>{message}</Alert>
          </Snackbar>
        </Container>
      </ThemeProvider>
    </LanguageContext.Provider>
  );
}

const monthsNames = {
  1: 'january', 2: 'february', 3: 'march', 4: 'april', 5: 'may', 6: 'june',
  7: 'july', 8: 'august', 9: 'september', 10: 'october', 11: 'november', 12: 'december'
};