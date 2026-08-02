import { BrowserRouter, Routes, Route } from "react-router-dom";
import SplashPage from "@/app/splash";
import WelcomePage from "@/app/welcome";
import LoginPage from "@/app/login";
import SignUpPage from "@/app/signup";
import ForgotPasswordPage from "@/app/forgot-password";
import OnboardingPage from "@/app/onboarding";
import OnboardingNamePage from "@/app/onboarding-name";
import OnboardingRemindersPage from "@/app/onboarding-reminders";
import OnboardingCategoriesPage from "@/app/onboarding-categories";
import OnboardingGoalPage from "@/app/onboarding-goal";
import OnboardingThemePage from "@/app/onboarding-theme";
import OnboardingTreePage from "@/app/onboarding-tree";
import OnboardingCompletePage from "@/app/onboarding-complete";
import GardenPage from "@/app/garden";
import GrowthPage from "@/app/growth";
import AnalyticsPage from "@/app/analytics";
import HistoryPage from "@/app/history";
import AchievementsPage from "@/app/achievements";
import NotificationsPage from "@/app/notifications";
import ProfilePage from "@/app/profile";
import SettingsPage from "@/app/settings";
import EmptyStatePage from "@/app/empty-state";
import EmptyStateInsightsPage from "@/app/empty-state-insights";
import LoadingPage from "@/app/loading";
import SystemPage from "@/app/system";
import ErrorPage from "@/app/error";
import FocusPage from "@/app/focus";
import HabitDetailsPage from "@/app/habit-details";
import HabitEditPage from "@/app/habit-edit";
import HabitNewPage from "@/app/habit-new";
import DesignSystem from "@/pages/design-system";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<SplashPage />} />
        <Route path="/welcome" element={<WelcomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/onboarding" element={<OnboardingPage />} />
        <Route path="/onboarding/name" element={<OnboardingNamePage />} />
        <Route path="/onboarding/reminders" element={<OnboardingRemindersPage />} />
        <Route path="/onboarding/categories" element={<OnboardingCategoriesPage />} />
        <Route path="/onboarding/goal" element={<OnboardingGoalPage />} />
        <Route path="/onboarding/theme" element={<OnboardingThemePage />} />
        <Route path="/onboarding/tree" element={<OnboardingTreePage />} />
        <Route path="/onboarding/complete" element={<OnboardingCompletePage />} />
        <Route path="/garden" element={<GardenPage />} />
        <Route path="/growth" element={<GrowthPage />} />
        <Route path="/analytics" element={<AnalyticsPage />} />
        <Route path="/history" element={<HistoryPage />} />
        <Route path="/achievements" element={<AchievementsPage />} />
        <Route path="/notifications" element={<NotificationsPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="/empty-state" element={<EmptyStatePage />} />
        <Route path="/empty-state-insights" element={<EmptyStateInsightsPage />} />
        <Route path="/loading" element={<LoadingPage />} />
        <Route path="/system" element={<SystemPage />} />
        <Route path="/error" element={<ErrorPage />} />
        <Route path="/focus" element={<FocusPage />} />
        <Route path="/habits/new" element={<HabitNewPage />} />
        <Route path="/habits/:habitId/edit" element={<HabitEditPage />} />
        <Route path="/habits/:habitId" element={<HabitDetailsPage />} />
        <Route path="/design-system" element={<DesignSystem />} />
      </Routes>
    </BrowserRouter>
  );
}
