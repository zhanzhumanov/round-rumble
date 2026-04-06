import { createHashRouter, RouterProvider } from 'react-router-dom';
import { TournamentProvider } from './context/TournamentContext';
import Layout from './components/layout/Layout';
import Dashboard from './pages/Dashboard';
import Setup from './pages/Setup';
import BracketView from './pages/BracketView';
import HallOfFame from './pages/HallOfFame';
import Rules from './pages/Rules';

const router = createHashRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
      {
        path: 'setup',
        element: <Setup />,
      },
      {
        path: 'bracket/:id',
        element: <BracketView />,
      },
      {
        path: 'hall-of-fame',
        element: <HallOfFame />,
      },
      {
        path: 'rules',
        element: <Rules />,
      },
    ],
  },
]);

function App() {
  return (
    <TournamentProvider>
      <RouterProvider router={router} />
    </TournamentProvider>
  );
}

export default App;
