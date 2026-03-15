import { Page } from '@playwright/test';

export async function mockPrayerTimes(page: Page) {
  const body = {
    Fajr: '06:00',
    Sunrise: '07:10',
    Dhuhr: '13:10',
    Asr: '16:25',
    Maghrib: '19:05',
    Isha: '20:15',
    date: 'Sat, 14 Mar 2026',
  };

  await page.route('**/api/prayer-times**', async route => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(body),
    });
  });
}

export async function mockQuranApi(page: Page) {
  const list = {
    code: 200,
    data: [
      {
        number: 1,
        name: '???????',
        englishName: 'Al-Fatihah',
        englishNameTranslation: 'The Opening',
        numberOfAyahs: 2,
        revelationType: 'Meccan',
      },
    ],
  };

  const arabic = {
    code: 200,
    data: {
      ayahs: [
        { numberInSurah: 1, text: '?????? ????????' },
        { numberInSurah: 2, text: '????????? ????????' },
      ],
    },
  };

  const english = {
    code: 200,
    data: {
      ayahs: [
        { numberInSurah: 1, text: 'In the name of Allah.' },
        { numberInSurah: 2, text: 'All praise is due to Allah.' },
      ],
    },
  };

  const audio = {
    code: 200,
    data: {
      ayahs: [
        { numberInSurah: 1, audio: 'https://example.com/audio1.mp3' },
        { numberInSurah: 2, audio: 'https://example.com/audio2.mp3' },
      ],
    },
  };

  await page.route(/https:\/\/api\.alquran\.cloud\/v1\/surah.*/i, async route => {
    const url = route.request().url();
    if (url.endsWith('/surah')) {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(list) });
      return;
    }
    if (url.includes('/en.asad')) {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(english) });
      return;
    }
    if (url.includes('/ar.alafasy')) {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(audio) });
      return;
    }
    await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(arabic) });
  });
}

export async function stubAudioPlayback(page: Page) {
  await page.addInitScript(() => {
    const originalPlay = HTMLMediaElement.prototype.play;
    HTMLMediaElement.prototype.play = function () {
      try {
        (this as any)._isPlaying = true;
      } catch {}
      return Promise.resolve();
    };
    HTMLMediaElement.prototype.pause = function () {
      try {
        (this as any)._isPlaying = false;
      } catch {}
      return;
    };
    (window as any).__originalPlay = originalPlay;
  });
}
