import { ReactNode } from 'react';
import { Navbar } from './Navbar';
import { Sidebar } from './Sidebar';

interface MainLayoutProps {
  children: ReactNode;
  fullWidth?: boolean;
}

export function MainLayout({ children, fullWidth = false }: MainLayoutProps) {
  return (
    <div className="min-h-screen bg-background overflow-hidden">
      <Navbar />
      <Sidebar />
      <main
        className={fullWidth ? ' pl-16 ' : 'pt-14 pl-16 min-h-screen transition-all duration-300 pb-5 m-5'}
      >
        {children}
      </main>
    </div>
  );
}
