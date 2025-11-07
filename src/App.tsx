import { Outlet, Route, Routes } from "react-router-dom";
import MainLayout from "./_components/MainLayout";
import NewRequestPage from "./features/NewRequest";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<PageWrapper />}>
        <Route path="/" element={<NewRequestPage />} />
      </Route>
    </Routes>
  )
}

function PageWrapper() {
  return (
    <MainLayout>
      <Outlet />
    </MainLayout>
  )
}