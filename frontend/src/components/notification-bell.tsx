'use client';

import { useEffect, useState } from 'react';
import { getPb } from '@/lib/pocketbase';

export function NotificationBell() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const pb = getPb();
    pb.collection('incidents').subscribe('*', (e) => {
      if (e.action === 'create' || e.action === 'update') {
        setCount((c) => c + 1);
        window.alert('Nouvelle notification incident');
      }
    });
    return () => pb.collection('incidents').unsubscribe('*');
  }, []);

  return <div className="rounded-full border bg-white px-3 py-1 text-sm">🔔 {count}</div>;
}
