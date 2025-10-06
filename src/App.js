import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import PetsList from "./pages/PatList";
import PetDetails from "./pages/PetDetails";

const App = () => {
	return (
		<BrowserRouter>
			<Routes>
				<Route path="/" element={<Navigate to="/pets" replace />} />
				<Route path="/pets" element={<PetsList />} />
				<Route path="/pet/:id" element={<PetDetails />} />
			</Routes>
		</BrowserRouter>
	);
};

export default App;
