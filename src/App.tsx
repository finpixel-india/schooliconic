import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Academics from './pages/Academics';
import Faculty from './pages/Faculty';
import Admissions from './pages/Admissions';
import Facilities from './pages/Facilities';
import StudentLife from './pages/StudentLife';
import Gallery from './pages/Gallery';
import News from './pages/News';
import Disclosure from './pages/Disclosure';
import Contact from './pages/Contact';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "about", element: <About /> },
      { path: "academics", element: <Academics /> },
      { path: "faculty", element: <Faculty /> },
      { path: "admissions", element: <Admissions /> },
      { path: "facilities", element: <Facilities /> },
      { path: "student-life", element: <StudentLife /> },
      { path: "gallery", element: <Gallery /> },
      { path: "news", element: <News /> },
      { path: "disclosure", element: <Disclosure /> },
      { path: "contact", element: <Contact /> },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
