import { useEffect } from "react";

function App() {
  useEffect(() => {
    // Test API connection
    console.log("Testing API connection...");

    // You can test with a simple request when ready
    // authApi.login({ memberNick: 'test', memberPassword: 'test' })
    //   .then(response => console.log('API works:', response))
    //   .catch(error => console.log('API error:', error));
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center">
      <h1 className="text-3xl font-bold text-blue-600 mb-4">
        API Client Setup Complete
      </h1>
      <p className="text-gray-700">Check console for API connection test</p>
    </div>
  );
}

export default App;
