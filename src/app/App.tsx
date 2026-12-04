/**
 * LAYER    app
 * ROLE     Providers, outermost first: ErrorBoundary -> QueryClientProvider -> RouterProvider.
 * TRACKING Read this file (with routes/router.tsx) to see the whole app wiring - every provider and
 *          every screen meet here; no need to open the features.
 */
import { QueryClientProvider } from '@tanstack/react-query';
import type { ReactElement } from 'react';
import { RouterProvider } from 'react-router-dom';
import { ErrorBoundary } from './ErrorBoundary';
import { router } from '@/routes/router';
import { showHomeGame } from '../home-game';
import { Toaster } from '@/shared/components/Toaster/Toaster';
import { createQueryClient } from '@/shared/lib/queryClient';

const queryClient = createQueryClient();

showHomeGame(router.state.location.pathname);
router.subscribe(({ location }) => showHomeGame(location.pathname));

export function App(): ReactElement {
  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
        <Toaster />
      </QueryClientProvider>
    </ErrorBoundary>
  );
}
