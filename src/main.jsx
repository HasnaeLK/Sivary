import React from 'react';

import Dashboard from './pages/Dashboard/Dashboard';
import './index.css';
import { createRoot } from 'react-dom/client';

import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from 'react-router-dom';
import App from './App';
import Reservation from './pages/reservation/reservation';
import Reservationp from './pages/Reservationp/Reservationp';
import Feedback from './pages/Feedback/Feedback';
import Menu from './pages/Menu/Menu';
import Menup from './pages/Menup/Menup';
import Opinion from './pages/Opinion/Opinion';
import Profile from './pages/Profile/Profile';
import Profilep from './pages/Profilep/Profilep';
import Logout from './pages/logout/Logout';
import NotFound from './pages/NotFound/NotFound';
import Changepassword from './pages/Changepassword/Changepassword';
import App1 from './App1';
import Home from './pages1/Home/Home';
import ProfileRestaurant from './pages1/profile/ProfileRestaurant';
import PRofileRestaurant from './pages/PRofileRestaurant.jsx/ProfileRestaurant';

const utilisateur = localStorage.getItem('utilisateur');
const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<App1 />}>
      <Route index element={<Home />} />

      <Route path="home/" element={<App />}>
        <Route index  element={utilisateur === "client" ? <Dashboard /> : <Reservation />} />
        <Route path="home/"  element={<Dashboard />} />
        <Route path="home/reservation" element={<Reservation />} />
        <Route path="home/reservationp" element={<Reservationp />} />
        <Route path="home/feedback" element={<Feedback />} />
        <Route path="home/opinion" element={<Opinion />} />
        <Route path="home/menu" element={<Menu />} />
        <Route path="home/menup" element={<Menup />} />
        <Route path="home/profile" element={<Profile />} />
        <Route path="home/profilep" element={<Profilep />} />
        <Route path="home/logout" element={<Logout />} />
        <Route path="home/changepassword" element={<Changepassword />} />
        <Route path="PRofileRestaurant" element={<PRofileRestaurant/>} />
        <Route path="home/PRofileRestaurant" element={<PRofileRestaurant/>} />
        <Route path="home/menup/PRofileRestaurant" element={<PRofileRestaurant/>} />
        <Route path="*" element={<NotFound />} />
      </Route>
      <Route path="profile" element={<ProfileRestaurant/>} /> {/* Exemple de route vers "test" */}
    </Route>
  )
);

const root = createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
