import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./components/pages/Home/Home";
import AddNew from "./components/pages/AddNew/AddNew";
import SingleCardDetails from "./components/pages/SingleCardDetails/SingleCardDetails";


const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/addNew" element={<AddNew />} />
        <Route path="/singleCardDetails/:id" element={<SingleCardDetails />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;