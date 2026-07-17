import { getOccupiedByDate } from '@/lib/stripeBookings';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const month = searchParams.get('month'); // 'YYYY-MM'
    const date = searchParams.get('date'); // 'YYYY-MM-DD'
    const nowSec = Math.floor(Date.now() / 1000);
    const occupied = await getOccupiedByDate(nowSec);

    if (date) return Response.json({ date, occupiedHours: occupied[date] || [] });
    if (month) {
      const filtered = {};
      for (const [d, hours] of Object.entries(occupied)) if (d.startsWith(month)) filtered[d] = hours;
      return Response.json({ month, occupied: filtered });
    }
    return Response.json({ occupied });
  } catch (error) {
    console.error('Availability error:', error);
    return Response.json({ error: 'Could not load availability', occupied: {} }, { status: 500 });
  }
}
