export type PageRoute = '/' | '/meja' | '/menu' | '/ekosistem' | '/info';
export type SpaceHubTab = 'seating' | 'atmosphere' | 'facilities';
export type EcosystemHubTab = 'membership' | 'digital';

export interface HubNavigateDetail {
  route?: PageRoute;
  targetId?: string;
  spaceTab?: SpaceHubTab;
  ecosystemTab?: EcosystemHubTab;
}

export const HUB_NAVIGATE_EVENT = 'digidreams:hub-navigate';
export const ROUTE_CHANGE_EVENT = 'digidreams:route-change';

let pendingSpaceTab: SpaceHubTab | null = null;
let pendingEcosystemTab: EcosystemHubTab | null = null;

export function consumePendingSpaceTab(): SpaceHubTab | null {
  const val = pendingSpaceTab;
  pendingSpaceTab = null;
  return val;
}

export function consumePendingEcosystemTab(): EcosystemHubTab | null {
  const val = pendingEcosystemTab;
  pendingEcosystemTab = null;
  return val;
}

const ROUTE_TITLES: Record<PageRoute, string> = {
  '/': 'Digidreams Cafe and Space - Kopi Sukoharjo & Solo | Coffee Shop, Cafe Nugas & Coworking',
  '/meja': 'Denah Meja Demo 3D/2D & Ruang Kerja — Digidreams Cafe and Space',
  '/menu': 'Menu Lengkap & Racik Minuman — Digidreams Cafe and Space',
  '/ekosistem': 'Membership Digizens & Ekosistem Digital — Digidreams Cafe and Space',
  '/info': 'Ulasan Pengunjung, FAQ & Lokasi — Digidreams Cafe and Space',
};

export function normalizeRoute(pathname: string): PageRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  switch (clean) {
    case '/meja':
    case '/live-tables':
    case '/ruang':
      return '/meja';
    case '/menu':
      return '/menu';
    case '/ekosistem':
    case '/ecosystem':
    case '/membership':
      return '/ekosistem';
    case '/info':
    case '/ulasan':
    case '/faq':
      return '/info';
    default:
      return '/';
  }
}

export function getRouteForTargetId(targetId?: string): PageRoute {
  switch (targetId) {
    case 'space-hub':
    case 'live-seating':
    case 'atmosphere':
    case 'facilities':
    case 'comparison':
      return '/meja';
    case 'menu':
      return '/menu';
    case 'ecosystem-hub':
    case 'membership':
    case 'digital-services':
      return '/ekosistem';
    case 'testimonial':
    case 'faq':
      return '/info';
    default:
      return '/';
  }
}

function scrollToTargetOrTop(targetId?: string) {
  if (!targetId) {
    window.scrollTo({ top: 0, behavior: 'auto' });
    return;
  }

  window.requestAnimationFrame(() => {
    const el = document.getElementById(targetId);
    if (!el) {
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }
    const navOffset = 92;
    const targetY = Math.max(0, el.getBoundingClientRect().top + window.scrollY - navOffset);
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  });
}

export function navigateToRoute(route: PageRoute, targetId?: string) {
  const current = normalizeRoute(window.location.pathname);
  if (current !== route) {
    window.history.pushState(null, '', route);
    document.title = ROUTE_TITLES[route];
    window.dispatchEvent(new CustomEvent<PageRoute>(ROUTE_CHANGE_EVENT, { detail: route }));
  }

  if (targetId && targetId !== 'top') {
    window.setTimeout(() => scrollToTargetOrTop(targetId), 40);
  } else {
    window.scrollTo({ top: 0, behavior: current === route ? 'smooth' : 'auto' });
  }
}

/**
 * Multi-page aware navigation: switches routes seamlessly, activates sub-tabs
 * on Space/Ecosystem hubs when needed, and scrolls cleanly with sticky header clearance.
 */
export function navigateToHub(detail: HubNavigateDetail) {
  const route = detail.route ?? getRouteForTargetId(detail.targetId);
  const current = normalizeRoute(window.location.pathname);

  if (detail.spaceTab) pendingSpaceTab = detail.spaceTab;
  if (detail.ecosystemTab) pendingEcosystemTab = detail.ecosystemTab;

  if (current !== route) {
    window.history.pushState(null, '', route);
    document.title = ROUTE_TITLES[route];
    window.dispatchEvent(new CustomEvent<PageRoute>(ROUTE_CHANGE_EVENT, { detail: route }));
  }

  window.setTimeout(() => {
    window.dispatchEvent(new CustomEvent<HubNavigateDetail>(HUB_NAVIGATE_EVENT, { detail }));
    if (
      detail.targetId === 'menu' ||
      detail.targetId === 'space-hub' ||
      detail.targetId === 'ecosystem-hub' ||
      detail.targetId === 'testimonial' ||
      !detail.targetId
    ) {
      window.scrollTo({ top: 0, behavior: current === route ? 'smooth' : 'auto' });
    } else {
      scrollToTargetOrTop(detail.targetId);
    }
  }, current !== route ? 30 : 0);
}

/**
 * Maps internal routes and legacy #hashes to unified page + sub-tab details.
 */
export function resolveHashNavigation(href: string): HubNavigateDetail | null {
  if (href.startsWith('/')) {
    const route = normalizeRoute(href);
    return { route };
  }

  if (!href.startsWith('#')) return null;
  const id = href.slice(1);

  switch (id) {
    case 'live-seating':
    case 'space-hub':
      return { route: '/meja', targetId: 'space-hub', spaceTab: 'seating' };
    case 'atmosphere':
      return { route: '/meja', targetId: 'space-hub', spaceTab: 'atmosphere' };
    case 'facilities':
    case 'comparison':
      return { route: '/meja', targetId: 'space-hub', spaceTab: 'facilities' };
    case 'menu':
      return { route: '/menu', targetId: 'menu' };
    case 'membership':
    case 'ecosystem-hub':
      return { route: '/ekosistem', targetId: 'ecosystem-hub', ecosystemTab: 'membership' };
    case 'digital-services':
      return { route: '/ekosistem', targetId: 'ecosystem-hub', ecosystemTab: 'digital' };
    case 'testimonial':
      return { route: '/info', targetId: 'testimonial' };
    case 'faq':
      return { route: '/info', targetId: 'faq' };
    case 'contact':
      return { route: normalizeRoute(window.location.pathname), targetId: 'contact' };
    default:
      return { targetId: id };
  }
}
