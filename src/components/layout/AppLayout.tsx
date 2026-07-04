'use client';

import { Box, AppBar, Toolbar, Typography, IconButton, Container, BottomNavigation, BottomNavigationAction, Paper } from '@mui/material';
import { Storefront, AddCircleOutline, History, Logout } from '@mui/icons-material';
import { useRouter, usePathname } from 'next/navigation';
import { ReactNode } from 'react';
import { createClient } from '@/lib/supabase/client';

export default function AppLayout({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const supabase = createClient();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/login');
    router.refresh();
  };

  const currentNavValue = () => {
    if (pathname === '/sales/new') return 1;
    if (pathname === '/sales/history') return 2;
    return 0;
  };

  return (
    <Box sx={{ pb: 7, bgcolor: 'background.default', minHeight: '100vh' }}>
      <AppBar position="static" elevation={0} sx={{ bgcolor: 'white', color: 'text.primary', borderBottom: 1, borderColor: 'divider' }}>
        <Toolbar>
          <Storefront sx={{ mr: 2, color: 'primary.main' }} />
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
            Mis Ventas
          </Typography>
          <IconButton onClick={handleLogout} color="inherit" edge="end">
            <Logout />
          </IconButton>
        </Toolbar>
      </AppBar>

      <Container maxWidth="sm" sx={{ mt: 2, mb: 4 }}>
        {children}
      </Container>

      <Paper sx={{ position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 1000 }} elevation={3}>
        <BottomNavigation
          showLabels
          value={currentNavValue()}
          onChange={(event, newValue) => {
            if (newValue === 0) router.push('/');
            if (newValue === 1) router.push('/sales/new');
            if (newValue === 2) router.push('/sales/history');
          }}
        >
          <BottomNavigationAction label="Panel" icon={<Storefront />} />
          <BottomNavigationAction label="Vender" icon={<AddCircleOutline fontSize="large" color="primary" />} />
          <BottomNavigationAction label="Historial" icon={<History />} />
        </BottomNavigation>
      </Paper>
    </Box>
  );
}
