import { Outlet, useLocation } from 'react-router-dom';
import { ShopAuthProvider } from '../../contexts/ShopAuthContext';
import AnnouncementBar from './AnnouncementBar';

export default function ShopLayout() {
  const location = useLocation();
  
  // Hide announcements on login/register pages
  const hideAnnouncements = location.pathname === '/shop/login' || 
                           location.pathname === '/shop/register' ||
                           location.pathname === '/shop/signup';
  
  return (
    <ShopAuthProvider>
      {!hideAnnouncements && <AnnouncementBar />}
      <Outlet />
    </ShopAuthProvider>
  );
}
