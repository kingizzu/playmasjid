/**
 * E-MMKB - Islamic Center Website
 * Prayer Times JavaScript Functions
 */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Default coordinates for the mosque (Kota Bharu, Kelantan)
    const defaultLatitude = 6.1333;
    const defaultLongitude = 102.2417;
    
    // Get user's location if possible
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                // User allowed location access, fetch prayer times based on their location
                fetchPrayerTimes(position.coords.latitude, position.coords.longitude);
            },
            (error) => {
                // Error getting location or user denied, use default location
                console.log("Geolocation error or permission denied. Using default location.");
                fetchPrayerTimes(defaultLatitude, defaultLongitude);
            }
        );
    } else {
        // Geolocation not supported by browser, use default location
        console.log("Geolocation not supported by this browser. Using default location.");
        fetchPrayerTimes(defaultLatitude, defaultLongitude);
    }
    
    // Function to fetch prayer times from API
    function fetchPrayerTimes(latitude, longitude) {
        // Get current date in format YYYY-MM-DD
        const today = new Date();
        const date = today.toISOString().split('T')[0];
        
        // Use the Aladhan Islamic Prayer Time API
        const apiUrl = `https://api.aladhan.com/v1/timings/${Math.floor(today.getTime() / 1000)}?latitude=${latitude}&longitude=${longitude}&method=3`;
        
        fetch(apiUrl)
            .then(response => {
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                return response.json();
            })
            .then(data => {
                // Process the prayer times
                if (data.code === 200 && data.data && data.data.timings) {
                    updatePrayerTimesDisplay(data.data.timings);
                    
                    // If we're on the next prayer page, update the countdown
                    if (document.querySelector('.countdown-timer')) {
                        const timings = data.data.timings;
                        updateNextPrayerAndCountdown(timings);
                    }
                }
            })
            .catch(error => {
                console.error('Error fetching prayer times:', error);
                // Use fallback static prayer times
                useFallbackPrayerTimes();
            });
    }
    
    // Function to update prayer times display
    function updatePrayerTimesDisplay(timings) {
        // This function can be expanded to update the UI with the fetched prayer times
        // For now, we're using static times as shown in the image
        console.log('Prayer times fetched:', timings);
        
        // If we wanted to update the UI, we would do something like:
        /*
        const prayerTimesTable = document.querySelector('.prayer-times-table tbody');
        if (prayerTimesTable) {
            const rows = prayerTimesTable.querySelectorAll('tr');
            if (rows.length > 0) {
                const todayRow = rows[0];
                todayRow.querySelector('td:nth-child(2)').textContent = formatTime(timings.Fajr);
                todayRow.querySelector('td:nth-child(3)').textContent = formatTime(timings.Dhuhr);
                todayRow.querySelector('td:nth-child(4)').textContent = formatTime(timings.Asr);
                todayRow.querySelector('td:nth-child(5)').textContent = formatTime(timings.Maghrib);
                todayRow.querySelector('td:nth-child(6)').textContent = formatTime(timings.Isha);
            }
        }
        */
    }
    
    // Function to update next prayer and countdown
    function updateNextPrayerAndCountdown(timings) {
        const now = new Date();
        const prayers = {
            'Fajr': new Date(`${now.toDateString()} ${timings.Fajr}`),
            'Dhuhr': new Date(`${now.toDateString()} ${timings.Dhuhr}`),
            'Asr': new Date(`${now.toDateString()} ${timings.Asr}`),
            'Maghrib': new Date(`${now.toDateString()} ${timings.Maghrib}`),
            'Isha': new Date(`${now.toDateString()} ${timings.Isha}`)
        };
        
        // Find the next prayer
        let nextPrayer = null;
        let nextPrayerName = '';
        
        for (const [name, time] of Object.entries(prayers)) {
            if (now < time) {
                nextPrayer = time;
                nextPrayerName = name;
                break;
            }
        }
        
        // If all prayers for today have passed, set next prayer to Fajr tomorrow
        if (!nextPrayer) {
            const tomorrow = new Date(now);
            tomorrow.setDate(tomorrow.getDate() + 1);
            nextPrayer = new Date(`${tomorrow.toDateString()} ${timings.Fajr}`);
            nextPrayerName = 'Fajr (Tomorrow)';
        }
        
        // Update the next prayer display
        const nextPrayerElement = document.querySelector('.next-prayer-time h3');
        const timeDisplayElement = document.querySelector('.time-display');
        
        if (nextPrayerElement && timeDisplayElement) {
            nextPrayerElement.textContent = nextPrayerName;
            timeDisplayElement.textContent = formatTime(nextPrayer);
            
            // Update countdown
            updateCountdown(nextPrayer);
        }
    }
    
    // Function to update countdown
    function updateCountdown(nextPrayer) {
        const countdownInterval = setInterval(() => {
            const now = new Date();
            const diff = nextPrayer - now;
            
            if (diff <= 0) {
                // Prayer time reached
                clearInterval(countdownInterval);
                
                // Reload the page to get the next prayer time
                setTimeout(() => {
                    location.reload();
                }, 3000);
                return;
            }
            
            // Calculate hours, minutes, and seconds
            const hours = Math.floor(diff / (1000 * 60 * 60));
            const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((diff % (1000 * 60)) / 1000);
            
            // Update countdown display
            const hoursElement = document.getElementById('hours');
            const minutesElement = document.getElementById('minutes');
            const secondsElement = document.getElementById('seconds');
            
            if (hoursElement && minutesElement && secondsElement) {
                hoursElement.textContent = hours.toString().padStart(2, '0');
                minutesElement.textContent = minutes.toString().padStart(2, '0');
                secondsElement.textContent = seconds.toString().padStart(2, '0');
            }
        }, 1000);
    }
    
    // Function to use fallback prayer times
    function useFallbackPrayerTimes() {
        // These are the static times shown in the image
        const fallbackTimes = {
            'Fajr': '6:15',
            'Dhuhr': '1:20',
            'Asr': '4:30',
            'Maghrib': '7:00',
            'Isha': '8:30'
        };
        
        console.log('Using fallback prayer times:', fallbackTimes);
        
        // If we're on the next prayer page, update the countdown with fallback times
        if (document.querySelector('.countdown-timer')) {
            const now = new Date();
            const prayers = {
                'Fajr': new Date(`${now.toDateString()} 6:15`),
                'Dhuhr': new Date(`${now.toDateString()} 13:20`),
                'Asr': new Date(`${now.toDateString()} 16:30`),
                'Maghrib': new Date(`${now.toDateString()} 19:00`),
                'Isha': new Date(`${now.toDateString()} 20:30`)
            };
            
            // Find the next prayer
            let nextPrayer = null;
            let nextPrayerName = '';
            
            for (const [name, time] of Object.entries(prayers)) {
                if (now < time) {
                    nextPrayer = time;
                    nextPrayerName = name;
                    break;
                }
            }
            
            // If all prayers for today have passed, set next prayer to Fajr tomorrow
            if (!nextPrayer) {
                const tomorrow = new Date(now);
                tomorrow.setDate(tomorrow.getDate() + 1);
                nextPrayer = new Date(`${tomorrow.toDateString()} 6:15`);
                nextPrayerName = 'Fajr (Tomorrow)';
            }
            
            // Update the next prayer display
            const nextPrayerElement = document.querySelector('.next-prayer-time h3');
            const timeDisplayElement = document.querySelector('.time-display');
            
            if (nextPrayerElement && timeDisplayElement) {
                nextPrayerElement.textContent = nextPrayerName;
                timeDisplayElement.textContent = formatTime(nextPrayer);
                
                // Update countdown
                updateCountdown(nextPrayer);
            }
        }
    }
    
    // Helper function to format time
    function formatTime(time) {
        if (typeof time === 'string') {
            return time;
        }
        
        // Format as HH:MM (24-hour format)
        return time.getHours().toString().padStart(2, '0') + ':' +
               time.getMinutes().toString().padStart(2, '0');
    }
});
