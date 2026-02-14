'use client';

import { Bar, BarChart, CartesianGrid, Pie, PieChart, Tooltip, XAxis, YAxis } from 'recharts';

export function Analytics({ byVillage, byStatus }: { byVillage: any[]; byStatus: any[] }) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="card">
        <h3 className="font-semibold">Incidents par village</h3>
        <BarChart width={360} height={220} data={byVillage}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" /><YAxis /><Tooltip /><Bar dataKey="count" fill="#0f766e" />
        </BarChart>
      </div>
      <div className="card">
        <h3 className="font-semibold">Répartition statuts</h3>
        <PieChart width={360} height={220}>
          <Pie data={byStatus} dataKey="count" nameKey="name" cx="50%" cy="50%" outerRadius={80} fill="#1f2937" label />
          <Tooltip />
        </PieChart>
      </div>
    </div>
  );
}
