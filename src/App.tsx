import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <div className="min-h-screen bg-gray-100 flex items-center justify-center">
            <h1 className="text-4xl font-bold text-blue-600">
              BrowserRouter is working!
            </h1>
          </div>
        }
      />
    </Routes>
  );
}

export default App;
