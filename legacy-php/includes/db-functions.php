<?php
// Helper functions for database operations

/**
 * Get prayer times for a specific date from the database
 *
 * @param string $date Date in YYYY-MM-DD format
 * @return array|false Array of prayer times or false if not found
 */
function getPrayerTimesFromDB($date) {
    global $conn;
    
    // If no database connection, return false
    if (!$conn) {
        return false;
    }
    
    // Prepare the query with prepared statement for MySQL
    $query = "SELECT * FROM prayer_times WHERE date = ?";
    
    try {
        // Create prepared statement
        $stmt = $conn->prepare($query);
        if (!$stmt) {
            error_log("Error preparing prayer times query: " . $conn->error);
            return false;
        }
        
        // Bind parameters and execute
        $stmt->bind_param("s", $date);
        $stmt->execute();
        
        // Get result
        $result = $stmt->get_result();
        
        if (!$result) {
            error_log("Error executing prayer times query: " . $stmt->error);
            $stmt->close();
            return false;
        }
        
        // Check if we got results
        if ($result->num_rows > 0) {
            $row = $result->fetch_assoc();
            
            // Format the data
            $prayerTimes = array(
                'Fajr' => formatTimeFromDB($row['fajr']),
                'Sunrise' => formatTimeFromDB($row['sunrise']),
                'Dhuhr' => formatTimeFromDB($row['dhuhr']),
                'Asr' => formatTimeFromDB($row['asr']),
                'Maghrib' => formatTimeFromDB($row['maghrib']),
                'Isha' => formatTimeFromDB($row['isha']),
                'date' => $row['date']
            );
            
            $stmt->close();
            return $prayerTimes;
        } else {
            $stmt->close();
            return false;
        }
    } catch (Exception $e) {
        error_log("Exception in getPrayerTimesFromDB: " . $e->getMessage());
        return false;
    }
}

/**
 * Get prayer times for a week from the database
 *
 * @param string $startDate Starting date in YYYY-MM-DD format
 * @param int $days Number of days to fetch
 * @return array Array of prayer times for each day
 */
function getWeeklyPrayerTimesFromDB($startDate, $days = 7) {
    global $conn;
    
    $weeklyPrayerTimes = array();
    
    // If no database connection, return empty array
    if (!$conn) {
        return $weeklyPrayerTimes;
    }
    
    // Prepare the query with prepared statement for MySQL
    $query = "SELECT * FROM prayer_times WHERE date >= ? ORDER BY date LIMIT ?";
    
    try {
        // Create prepared statement
        $stmt = $conn->prepare($query);
        if (!$stmt) {
            error_log("Error preparing weekly prayer times query: " . $conn->error);
            return $weeklyPrayerTimes;
        }
        
        // Bind parameters and execute
        $stmt->bind_param("si", $startDate, $days);
        $stmt->execute();
        
        // Get result
        $result = $stmt->get_result();
        
        if (!$result) {
            error_log("Error executing weekly prayer times query: " . $stmt->error);
            $stmt->close();
            return $weeklyPrayerTimes;
        }
        
        // Process the results
        while ($row = $result->fetch_assoc()) {
            $weeklyPrayerTimes[] = array(
                'Fajr' => formatTimeFromDB($row['fajr']),
                'Sunrise' => formatTimeFromDB($row['sunrise']),
                'Dhuhr' => formatTimeFromDB($row['dhuhr']),
                'Asr' => formatTimeFromDB($row['asr']),
                'Maghrib' => formatTimeFromDB($row['maghrib']),
                'Isha' => formatTimeFromDB($row['isha']),
                'date' => $row['date']
            );
        }
        
        $stmt->close();
    } catch (Exception $e) {
        error_log("Exception in getWeeklyPrayerTimesFromDB: " . $e->getMessage());
    }
    
    return $weeklyPrayerTimes;
}

/**
 * Get upcoming events from the database
 *
 * @param int $limit Number of events to fetch
 * @return array Array of events
 */
function getUpcomingEventsFromDB($limit = 3) {
    global $conn;
    
    $events = array();
    
    // If no database connection, return empty array
    if (!$conn) {
        return $events;
    }
    
    // Prepare the query with prepared statement for MySQL
    $query = "SELECT * FROM events WHERE event_date >= CURDATE() ORDER BY event_date, start_time LIMIT ?";
    
    try {
        // Create prepared statement
        $stmt = $conn->prepare($query);
        if (!$stmt) {
            error_log("Error preparing events query: " . $conn->error);
            return $events;
        }
        
        // Bind parameters and execute
        $stmt->bind_param("i", $limit);
        $stmt->execute();
        
        // Get result
        $result = $stmt->get_result();
        
        if (!$result) {
            error_log("Error executing events query: " . $stmt->error);
            $stmt->close();
            return $events;
        }
        
        // Process the results
        while ($row = $result->fetch_assoc()) {
            $events[] = array(
                'id' => $row['id'],
                'title' => $row['title'],
                'description' => $row['description'],
                'date' => $row['event_date'],
                'start_time' => formatTimeFromDB($row['start_time']),
                'end_time' => formatTimeFromDB($row['end_time']),
                'location' => $row['location']
            );
        }
        
        $stmt->close();
    } catch (Exception $e) {
        error_log("Exception in getUpcomingEventsFromDB: " . $e->getMessage());
    }
    
    return $events;
}

/**
 * Format time from database format to display format
 *
 * @param string $time Time in database format (HH:MM:SS)
 * @return string Formatted time (HH:MM)
 */
function formatTimeFromDB($time) {
    if (!$time) {
        return '';
    }
    
    // Parse the time
    $timeObj = DateTime::createFromFormat('H:i:s', $time);
    if (!$timeObj) {
        // Try another format (some databases return without seconds)
        $timeObj = DateTime::createFromFormat('H:i', $time);
    }
    
    if ($timeObj) {
        return $timeObj->format('H:i');
    }
    
    // If parsing fails, return as is
    return $time;
}
?>