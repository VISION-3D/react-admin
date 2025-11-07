import './App.css';
import { useMemo } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { Home } from './pages';

function App() {

const routers = useMemo(() => createBrowserRouter([
{path: "/",
element: <Home />,
errorElement: <div>page non trouver</div>
}
]), []);
return (
<div className="App">
<RouterProvider routers={routers} />
</div>
);
}

export default App;