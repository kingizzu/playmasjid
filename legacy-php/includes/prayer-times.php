<?php
// Include database functions
require_once 'db-functions.php';

/**
 * Get prayer times for a specific date
 *
 * @param float $latitude Latitude
 * @param float $longitude Longitude
 * @param int $timezone Timezone offset
 * @param string|null $date Date in YYYY-MM-DD format (default: today)
 * @return array Prayer times array
 */
function getPrayerTimes($latitude, $longitude, $timezone, $date = null) {
    if ($date === null) {
        $date = date('Y-m-d');
    }
    
    // First try to get prayer times from the database
    $dbPrayerTimes = getPrayerTimesFromDB($date);
    
    // If we got prayer times from the database, return them
    if ($dbPrayerTimes !== false) {
        return $dbPrayerTimes;
    }
    
    // If not in database, try to get from API
    return getPrayerTimesFromAPI($latitude, $longitude, $timezone, $date);
}

/**
 * Get prayer times from API
 *
 * @param float $latitude Latitude
 * @param float $longitude Longitude
 * @param int $timezone Timezone offset
 * @param string $date Date in YYYY-MM-DD format
 * @return array Prayer times array
 */
function getPrayerTimesFromAPI($latitude, $longitude, $timezone, $date) {
    // API endpoint for prayer times
    // Using the Aladhan Islamic Prayer Time API
    $url = "http://api.aladhan.com/v1/timings/" . strtotime($date) . "?latitude=$latitude&longitude=$longitude&method=3";
    
    // Initialize cURL session
    $ch = curl_init();
    
    // Set cURL options
    curl_setopt($ch, CURLOPT_URL, $url);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, false);
    
    // Execute cURL session and get the response
    $response = curl_exec($ch);
    
    // Check for cURL errors
    if (curl_errno($ch)) {
        return getDefaultPrayerTimes($date);
    }
    
    // Close cURL session
    curl_close($ch);
    
    // Decode JSON response
    $data = json_decode($response, true);
    
    // Check if the API returned valid data
    if (!isset($data['data']) || !isset($data['data']['timings'])) {
        return getDefaultPrayerTimes($date);
    }
    
    // Get prayer times from the response
    $timings = $data['data']['timings'];
    
    // Format prayer times and return a simplified array
    $prayerTimes = array(
        'Fajr' => formatTime($timings['Fajr']),
        'Sunrise' => formatTime($timings['Sunrise']),
        'Dhuhr' => formatTime($timings['Dhuhr']),
        'Asr' => formatTime($timings['Asr']),
        'Maghrib' => formatTime($timings['Maghrib']),
        'Isha' => formatTime($timings['Isha']),
        'date' => $date
    );
    
    return $prayerTimes;
}

/**
 * Get default prayer times (fallback)
 *
 * @param string $date Date in YYYY-MM-DD format
 * @return array Default prayer times array
 */
function getDefaultPrayerTimes($date) {
    return array(
        'Fajr' => '06:15',
        'Sunrise' => '07:30',
        'Dhuhr' => '13:20',
        'Asr' => '16:30',
        'Maghrib' => '19:00',
        'Isha' => '20:30',
        'date' => $date
    );
}

/**
 * Format time from 24-hour format
 *
 * @param string $time24 Time in 24-hour format
 * @return string Formatted time
 */
function formatTime($time24) {
    try {
        $time = new DateTime($time24);
        return $time->format('H:i'); // Use 24-hour format for consistency with the image
    } catch (Exception $e) {
        return $time24; // Return as is if formatting fails
    }
}

/**
 * Get prayer times for a week
 *
 * @param float $latitude Latitude
 * @param float $longitude Longitude
 * @param int $timezone Timezone offset
 * @return array Weekly prayer times array
 */
function getWeeklyPrayerTimes($latitude, $longitude, $timezone) {
    // Get today's date
    $startDate = date('Y-m-d');
    
    // First try to get weekly prayer times from the database
    $dbWeeklyPrayerTimes = getWeeklyPrayerTimesFromDB($startDate);
    
    // If we got enough prayer times from the database, return them
    if (count($dbWeeklyPrayerTimes) >= 7) {
        return array_slice($dbWeeklyPrayerTimes, 0, 7);
    }
    
    // If not enough in database, get them from API or use defaults
    $weeklyPrayerTimes = array();
    
    // Get prayer times for the next 7 days
    for ($i = 0; $i < 7; $i++) {
        $date = date('Y-m-d', strtotime("+$i day"));
        $weeklyPrayerTimes[] = getPrayerTimes($latitude, $longitude, $timezone, $date);
    }
    
    return $weeklyPrayerTimes;
}

/**
 * Get the next prayer time
 *
 * @param array $prayerTimes Prayer times array
 * @return array Next prayer information
 */
function getNextPrayer($prayerTimes) {
    $now = new DateTime('now');
    $prayers = array(
        'Fajr' => new DateTime($prayerTimes['Fajr']),
        'Dhuhr' => new DateTime($prayerTimes['Dhuhr']),
        'Asr' => new DateTime($prayerTimes['Asr']),
        'Maghrib' => new DateTime($prayerTimes['Maghrib']),
        'Isha' => new DateTime($prayerTimes['Isha'])
    );
    
    foreach ($prayers as $name => $time) {
        if ($now < $time) {
            return array('name' => $name, 'time' => $time->format('H:i'));
        }
    }
    
    // If all prayers for today have passed, return the Fajr prayer for tomorrow
    return array('name' => 'Fajr (Tomorrow)', 'time' => $prayerTimes['Fajr']);
}
?>