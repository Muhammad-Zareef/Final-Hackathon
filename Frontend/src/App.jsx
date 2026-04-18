
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Explore from './pages/Explore';
import AICenter from './pages/AICenter';
import Auth from './pages/Auth';
import Messages from './pages/Messages';
import Profile from './pages/Profile';
import Leaderboard from './pages/Leaderboard';
import Notifications from './pages/Notifications';
import CreateRequest from './pages/CreateRequest';
import RequestDetail from './pages/RequestDetail';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="explore" element={<Explore />} />
          <Route path="ai-center" element={<AICenter />} />
          <Route path="auth" element={<Auth />} />
          <Route path="messages" element={<Messages />} />
          <Route path="profile" element={<Profile />} />
          <Route path="leaderboard" element={<Leaderboard />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="create-request" element={<CreateRequest />} />
          <Route path="request/:id" element={<RequestDetail />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}


// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
// import './globals.css'
// import Home from './pages/Home'
// import Authentication from './pages/Authentication'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div className="min-h-screen bg-linear-to-b from-[#F5F3F0] to-[#F5F3F0]">
//         <Home />
//         {/* <Authentication /> */}
//       </div>
//     </>
//   )
// }

// export default App
