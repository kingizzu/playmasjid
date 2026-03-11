import { NextResponse } from 'next/server';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const lat = searchParams.get('lat') || '6.1333';
    const lon = searchParams.get('lon') || '102.2417';
    const method = searchParams.get('method') || '3'; // Muslim World League

    const today = Math.floor(Date.now() / 1000);
    const url = `http://api.aladhan.com/v1/timings/${today}?latitude=${lat}&longitude=${lon}&method=${method}`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.code === 200) {
            const timings = data.data.timings;
            return NextResponse.json({
                Fajr: timings.Fajr,
                Sunrise: timings.Sunrise,
                Dhuhr: timings.Dhuhr,
                Asr: timings.Asr,
                Maghrib: timings.Maghrib,
                Isha: timings.Isha,
                date: data.data.date.readable
            });
        } else {
            throw new Error('API Error');
        }
    } catch (error) {
        return NextResponse.json({
            Fajr: '06:15',
            Sunrise: '07:30',
            Dhuhr: '13:20',
            Asr: '16:30',
            Maghrib: '19:00',
            Isha: '20:30',
            date: new Date().toDateString(),
            fallback: true
        });
    }
}
