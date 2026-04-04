import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { DataProvider, useData } from './context/DataContext';
import Login from './pages/Login';
import MainLayout from './layouts/MainLayout';
import Dashboard from './pages/Dashboard';
import LogScanning from './pages/LogScanning';
import CodeAuditor from './pages/CodeAuditor';
import BackendLogs from './pages/BackendLogs';
import Chat from './pages/Chat';

function RequireAuth() {
  const { user } = useData();
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return <Outlet />;
}

function AuthRedirect() {
  const { user } = useData();
  if (user) {
    return <Navigate to="/" replace />;
  }
  return <Login onLogin={() => {}} />;
}

function NotFoundRedirect() {
  const { user } = useData();
  return <Navigate to={user ? '/' : '/login'} replace />;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<AuthRedirect />} />
      <Route element={<RequireAuth />}>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="logs" element={<LogScanning />} />
          <Route path="audit" element={<CodeAuditor />} />
          <Route path="chat" element={<Chat />} />
          <Route path="fetch-logs" element={<BackendLogs />} />
        </Route>
      </Route>
      <Route path="*" element={<NotFoundRedirect />} />
    </Routes>
  );
}

function App() {
  return (
    <DataProvider>
      <Router>
        <AppRoutes />
      </Router>
    </DataProvider>
  );
}

export default App;
