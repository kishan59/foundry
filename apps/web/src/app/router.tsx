import { createBrowserRouter, Navigate } from 'react-router'
import { ExplorePage } from '../features/explore'
import { AppShell } from './AppShell'
import { PlaceholderPage } from './PlaceholderPage'

export const router = createBrowserRouter([
  {
    path: '/',
    Component: AppShell,
    children: [
      {
        index: true,
        element: <Navigate to="/explore" replace />,
      },
      {
        path: 'explore',
        Component: ExplorePage,
      },
      {
        path: 'labs',
        element: (
          <PlaceholderPage
            title="Engineering Labs"
            description="Hands-on investigation workspaces starting with the Phase 1 SQLite query-performance lab."
            phaseLabel="Phase 1"
          />
        ),
      },
      {
        path: 'playground',
        element: (
          <PlaceholderPage
            title="Interactive Playground"
            description="Focused mechanism visualizations and controlled simulations across Foundry domains."
            phaseLabel="Phase 3"
          />
        ),
      },
      {
        path: 'projects',
        element: (
          <PlaceholderPage
            title="Engineering Projects"
            description="Multi-step real-world systems and challenges built in learner-owned environments."
            phaseLabel="Phase 5"
          />
        ),
      },
      {
        path: 'portfolio',
        element: (
          <PlaceholderPage
            title="Engineering Portfolio"
            description="Evidence records, artifact references, and capability summaries owned by the learner."
            phaseLabel="Phase 6"
          />
        ),
      },
      {
        path: '*',
        element: (
          <PlaceholderPage
            title="Page not found"
            description="That route does not exist yet. Use the top navigation bar to jump back into Foundry."
            phaseLabel="404"
          />
        ),
      },
    ],
  },
])