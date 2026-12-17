import { useEffect, useState } from 'react';
import {
  normalizeRoute,
  ROUTE_CHANGE_EVENT,
  type PageRoute,
} from '../utils/hubNavigation';

export function useRoute(): PageRoute {
  const [route, setRoute] = useState<PageRoute>(() =>
    typeof window === 'undefined' ? '/' : normalizeRoute(window.location.pathname)
  );

  useEffect(() => {
    const sync = () => setRoute(normalizeRoute(window.location.pathname));
    const onRouteEvent = (e: Event) => {
      const next = (e as CustomEvent<PageRoute>).detail;
      setRoute(next ?? normalizeRoute(window.location.pathname));
    };

    window.addEventListener('popstate', sync);
    window.addEventListener(ROUTE_CHANGE_EVENT, onRouteEvent);
    return () => {
      window.removeEventListener('popstate', sync);
      window.removeEventListener(ROUTE_CHANGE_EVENT, onRouteEvent);
    };
  }, []);

  return route;
}
