import { Outlet } from 'react-router-dom';
import Header from '../../components/layout/Header';
import Footer from '../../components/layout/Footer';

const Layout = () => {
  return (
    <>
      <Header  />
      <div className="mx-auto max-w-6xl px-4 py-8">
        <Outlet />
      </div>
      <Footer />
    </>
  );
};

export default Layout;
