import { createBrowserRouter } from "react-router";
import { SplashScreen } from "./components/SplashScreen";
import { OnboardingStep1 } from "./components/OnboardingStep1";
import { OnboardingStep2 } from "./components/OnboardingStep2";
import { OnboardingStep3 } from "./components/OnboardingStep3";
import { LoginScreen } from "./components/LoginScreen";
import { SignUpScreen } from "./components/SignUpScreen";
import { DashboardScreen } from "./components/DashboardScreen";
import { MapScreen } from "./components/MapScreen";
import { VehiclesScreen } from "./components/VehiclesScreen";
import { VehicleDetailsScreen } from "./components/VehicleDetailsScreen";
import { VehicleSearchScreen } from "./components/VehicleSearchScreen";
import { ShipmentsScreen } from "./components/ShipmentsScreen";
import { ShipmentSearchScreen } from "./components/ShipmentSearchScreen";
import { ShipmentDetailsScreen } from "./components/ShipmentDetailsScreen";
import { AlertsScreen } from "./components/AlertsScreen";
import { AlertDetailsScreen } from "./components/AlertDetailsScreen";
import { MoreScreen } from "./components/MoreScreen";
import { ProfileScreen } from "./components/ProfileScreen";
import { ChangePasswordScreen } from "./components/ChangePasswordScreen";
import { ReportsScreen } from "./components/ReportsScreen";
import { ReportDetailScreen } from "./components/ReportDetailScreen";
import { DocumentsScreen } from "./components/DocumentsScreen";
import { DocumentViewerScreen } from "./components/DocumentViewerScreen";
import { SettingsScreen } from "./components/SettingsScreen";
import { AlertPreferencesScreen } from "./components/AlertPreferencesScreen";
import { HelpScreen } from "./components/HelpScreen";
import { SupportTicketScreen } from "./components/SupportTicketScreen";
import { TermsScreen } from "./components/TermsScreen";
import { AboutScreen } from "./components/AboutScreen";
import { PlaybackScreen } from "./components/PlaybackScreen";
import { ErrorBoundary } from "./components/ErrorBoundary";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: SplashScreen,
    ErrorBoundary,
  },
  {
    path: "/onboarding/1",
    Component: OnboardingStep1,
    ErrorBoundary,
  },
  {
    path: "/onboarding/2",
    Component: OnboardingStep2,
    ErrorBoundary,
  },
  {
    path: "/onboarding/3",
    Component: OnboardingStep3,
    ErrorBoundary,
  },
  {
    path: "/login",
    Component: LoginScreen,
    ErrorBoundary,
  },
  {
    path: "/signup",
    Component: SignUpScreen,
    ErrorBoundary,
  },
  {
    path: "/dashboard",
    Component: DashboardScreen,
    ErrorBoundary,
  },
  {
    path: "/map",
    Component: MapScreen,
    ErrorBoundary,
  },
  {
    path: "/vehicles",
    Component: VehiclesScreen,
    ErrorBoundary,
  },
  {
    path: "/vehicle/:id",
    Component: VehicleDetailsScreen,
    ErrorBoundary,
  },
  {
    path: "/vehicle-search",
    Component: VehicleSearchScreen,
    ErrorBoundary,
  },
  {
    path: "/shipments",
    Component: ShipmentsScreen,
    ErrorBoundary,
  },
  {
    path: "/shipment-search",
    Component: ShipmentSearchScreen,
    ErrorBoundary,
  },
  {
    path: "/shipment/:id",
    Component: ShipmentDetailsScreen,
    ErrorBoundary,
  },
  {
    path: "/alerts",
    Component: AlertsScreen,
    ErrorBoundary,
  },
  {
    path: "/alert/:id",
    Component: AlertDetailsScreen,
    ErrorBoundary,
  },
  {
    path: "/more",
    Component: MoreScreen,
    ErrorBoundary,
  },
  {
    path: "/profile",
    Component: ProfileScreen,
    ErrorBoundary,
  },
  {
    path: "/change-password",
    Component: ChangePasswordScreen,
    ErrorBoundary,
  },
  {
    path: "/reports",
    Component: ReportsScreen,
    ErrorBoundary,
  },
  {
    path: "/report/:id",
    Component: ReportDetailScreen,
    ErrorBoundary,
  },
  {
    path: "/documents",
    Component: DocumentsScreen,
    ErrorBoundary,
  },
  {
    path: "/document/:id",
    Component: DocumentViewerScreen,
    ErrorBoundary,
  },
  {
    path: "/settings",
    Component: SettingsScreen,
    ErrorBoundary,
  },
  {
    path: "/alert-preferences",
    Component: AlertPreferencesScreen,
    ErrorBoundary,
  },
  {
    path: "/help",
    Component: HelpScreen,
    ErrorBoundary,
  },
  {
    path: "/support-ticket",
    Component: SupportTicketScreen,
    ErrorBoundary,
  },
  {
    path: "/terms",
    Component: TermsScreen,
    ErrorBoundary,
  },
  {
    path: "/about",
    Component: AboutScreen,
    ErrorBoundary,
  },
  {
    path: "/playback/:id",
    Component: PlaybackScreen,
    ErrorBoundary,
  },
]);