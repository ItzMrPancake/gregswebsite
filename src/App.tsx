/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { SiteFooter } from './components/SiteFooter';
import { SiteHeader } from './components/SiteHeader';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { WorkPage } from './pages/WorkPage';
import type { ServiceKind } from './utils/estimateCalculator';
import { formatHashForRoute, parseRouteFromHash, type PageRoute } from './utils/validation';

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() =>
    typeof window !== 'undefined' ? parseRouteFromHash(window.location.hash) : 'home',
  );
  const [selectedServiceKind, setSelectedServiceKind] = useState<ServiceKind>('tree-removal');
  const [prefillService, setPrefillService] = useState<string>('Tree Removal');
  const [prefillDetails, setPrefillDetails] = useState<string>('');

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseRouteFromHash(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = (nextRoute: PageRoute) => {
    const nextHash = formatHashForRoute(nextRoute);
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else {
      setRoute(nextRoute);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const handleApplyCalculatorToContact = (serviceLabel: string, scopeSummary: string) => {
    setPrefillService(serviceLabel);
    setPrefillDetails(scopeSummary);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8F6] text-[#18221D]">
      <SiteHeader currentRoute={route} onNavigate={navigate} />

      <main className="flex-1">
        {route === 'home' && (
          <HomePage
            onNavigate={navigate}
            onSelectServiceForEstimate={(service) => setSelectedServiceKind(service)}
          />
        )}
        {route === 'services' && (
          <ServicesPage
            initialService={selectedServiceKind}
            onNavigate={navigate}
            onApplyCalculatorToContact={handleApplyCalculatorToContact}
          />
        )}
        {route === 'work' && <WorkPage onNavigate={navigate} />}
        {route === 'contact' && (
          <ContactPage prefillService={prefillService} prefillDetails={prefillDetails} />
        )}
      </main>

      <SiteFooter onNavigate={navigate} />
    </div>
  );
}
