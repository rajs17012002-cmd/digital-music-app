import React from "react";
import { Routes, Route } from "react-router-dom";

import Home from "./Pages/Home";
import Songs from "./Components/Songs";
import LatestTamilSongs from "./Components/Songscomponent/Latesttamilsongs";
import TamilSongs from "./Components/Songscomponent/Tamilsongs";
import ComingSoon from "./Components/Comingsoon";
import Jananayagan from "./Components/Songspage/Jananayagan";

import AdminUpload from "./Admin/Adminupload";
import Karuppu from "./Components/Songspage/Karuppu";
import DC from "./Components/Songspage/Dc";
import About from "./Pages/About";
import Preview from "./Pages/Preview";
import Contact from "./Pages/Contact";
import Help from "./Pages/Help";
import Privacy from "./Pages/Privacy";
import ArtistPage from "./Components/Songscomponent/BGM";
import Login from "./Components/Auth/Login";
import Signup from "./Components/Auth/Signup";
import AdminDashboard from "./Admin/Admindahboard";
import AdminRoute from "./Admin/AdminRoute";
import Jailer2 from "./Components/Songspage/Jailer2";
import Kantara from "./Components/Songspage/Kantara";
import IPL from "./Components/Songspage/IPL";
import Parasakthi from "./Components/Songspage/Parasakthi";
import Dude from "./Components/Songspage/Dude";
import Yeno from "./Components/Songspage/yeno";
import Mara from "./Components/Songspage/Mara";
import Kumki2 from "./Components/Songspage/Kumki2";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/songs" element={<Songs />} />
      <Route path="/songs/tamil" element={<LatestTamilSongs />} />
      <Route path="/songs/tamilsongs" element={<TamilSongs />} />
      <Route path="/songs/jananayagan" element={<Jananayagan />} />
      <Route path="/songs/Karuppu" element={<Karuppu />} />
      <Route path="/songs/DC" element={<DC />} />
      <Route path="/songs/jailer2" element={<Jailer2 />} />
      <Route path="songs/kantarachapter1" element={<Kantara />} />
      <Route path="/songs/parasakthi" element={<Parasakthi />} />
      <Route path="/songs/dude" element={<Dude />} />
      <Route path="/songs/indiapenallaw(ipl)" element={<IPL />} />
      <Route path="/songs/yenoindru" element={<Yeno />} />
      <Route path="/songs/maramakka" element={<Mara />} />
      <Route path="/songs/kumki" element={<Kumki2 />} />

      <Route path="/songs/telugu" element={<ComingSoon />} />
      <Route path="/songs/malayalam" element={<ComingSoon />} />
      <Route path="/songs/hindi" element={<ComingSoon />} />
      <Route path="/songs/kannada" element={<ComingSoon />} />
      <Route path="/about" element={<About />} />
      <Route path="/preview" element={<Preview />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/help" element={<Help />} />
      <Route path="/privacy" element={<Privacy />} />


      <Route path="/artist/:id" element={<ArtistPage />} />

     

      <Route path="/admin" element={<AdminDashboard />} />

      <Route path="/song/uploads" element={<AdminUpload />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route
  path="/admin"
  element={
    <AdminRoute>
      <AdminDashboard />
    </AdminRoute>
  }
/>

    </Routes>
  );
}

export default App;
