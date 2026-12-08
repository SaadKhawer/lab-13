import { useOnlineStatus } from '../hooks/useOnlineStatus';

function OfflineBanner() {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div className="offline-banner" role="alert">
      You are offline — changes are saved locally in this browser.
    </div>
  );
}

export default OfflineBanner;
