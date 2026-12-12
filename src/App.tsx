import { RouterProvider } from 'react-router-dom';
import { router } from '@/router';
import { ThemeSync } from '@/components/ThemeSync';

export default function App() {
  return (
    <>
      <ThemeSync />
      <RouterProvider router={router} />
    </>
  );
}
