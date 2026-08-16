import { BrowserRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ToastProvider } from '@/shared/components/Toast';
import { useBootstrapSesionViewModel } from '@/viewmodel/useBootstrapSesionViewModel';
import { AppRouter } from '@/router/AppRouter';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
      refetchOnWindowFocus: false,
    },
  },
});

function AppBootstrap() {
  const { listo } = useBootstrapSesionViewModel();

  if (!listo) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <span
          className="h-8 w-8 animate-spin rounded-full border-2 border-primary-600 border-t-transparent"
          aria-hidden="true"
        />
      </div>
    );
  }

  return <AppRouter />;
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ToastProvider>
        <BrowserRouter>
          <AppBootstrap />
        </BrowserRouter>
      </ToastProvider>
    </QueryClientProvider>
  );
}
