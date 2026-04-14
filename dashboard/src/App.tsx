import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/layout/Layout';
import CommandCenter from './pages/CommandCenter';
import ApprovalQueue from './pages/ApprovalQueue';
import Financial from './pages/Financial';
import DecisionBank from './pages/DecisionBank';
import StoreGate from './pages/StoreGate';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Navigate to="/command-center" replace />} />
        <Route path="/command-center" element={<CommandCenter />} />
        <Route path="/approval-queue" element={<ApprovalQueue />} />
        <Route path="/financial" element={<Financial />} />
        <Route path="/decision-bank" element={<DecisionBank />} />
        <Route path="/store-gate" element={<StoreGate />} />
      </Route>
    </Routes>
  );
}
