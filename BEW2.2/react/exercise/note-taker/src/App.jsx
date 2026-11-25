import { BrowserRouter, Routes, Route, Link, NavLink } from "react-router"
import Navigation from "./components/Navigation"
import Home from "./pages/Home"
import Edit from "./pages/Edit"
import Categories from "./pages/Categories"
import "./App.css"

// 1.BrowserRouter: We're renaming it to Router for simplicity. It uses the HTML5 history API to keep your UI in sync with the URL.
// 2. Routes: This is a component that allows us to define multiple routes.
// 3. Route: This component is used to define a single route.


const App = () => {
  return <BrowserRouter>
  <Navigation />
  <Routes>
    <Route path="/" element={<Home/>} />
    <Route path="/edit" element={<Edit/>} />
    <Route path="/categories" element={<Categories/>} />
    </Routes>
    </BrowserRouter>
}
export default App