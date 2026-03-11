<?php
include_once 'includes/db-connect.php';
require_once 'includes/prayer-times.php';
include_once 'includes/header.php';

// Default coordinates for the mosque (Kota Bharu, Kelantan)
$latitude = 6.1333;
$longitude = 102.2417;
$timezone = 8; // UTC+8 for Malaysia

// Get current day prayer times
$todayPrayerTimes = getPrayerTimes($latitude, $longitude, $timezone);

// Get next prayer
$nextPrayer = getNextPrayer($todayPrayerTimes);

// Calculate time remaining
$now = new DateTime('now');
$prayerTime = new DateTime($nextPrayer['time']);
$interval = $now->diff($prayerTime);
$hoursRemaining = $interval->h;
$minutesRemaining = $interval->i;
?>

<section class="next-prayer-hero-section">
    <div class="container">
        <div class="row">
            <div class="col-md-12 text-center">
                <h1 class="display-4">Next Prayer Times</h1>
                <p class="lead">Stay informed about the upcoming prayer times</p>
            </div>
        </div>
    </div>
</section>

<section class="next-prayer-content-section">
    <div class="container">
        <div class="row justify-content-center">
            <div class="col-md-8">
                <div class="next-prayer-card">
                    <div class="next-prayer-header">
                        <h2>Next Prayer</h2>
                    </div>
                    <div class="next-prayer-body text-center">
                        <div class="next-prayer-time">
                            <h3><?php echo $nextPrayer['name']; ?></h3>
                            <div class="time-display"><?php echo $nextPrayer['time']; ?></div>
                        </div>
                        
                        <div class="time-remaining mt-4">
                            <h4>Time Remaining</h4>
                            <div class="countdown-timer">
                                <div class="countdown-item">
                                    <span id="hours"><?php echo $hoursRemaining; ?></span>
                                    <span class="countdown-label">Hours</span>
                                </div>
                                <div class="countdown-item">
                                    <span id="minutes"><?php echo $minutesRemaining; ?></span>
                                    <span class="countdown-label">Minutes</span>
                                </div>
                                <div class="countdown-item">
                                    <span id="seconds">00</span>
                                    <span class="countdown-label">Seconds</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="row mt-5">
            <div class="col-md-12">
                <div class="today-prayers-card">
                    <div class="card-header">
                        <h3>Today's Prayer Schedule</h3>
                        <div class="date-display"><?php echo date('l, d F Y'); ?></div>
                    </div>
                    <div class="card-body">
                        <div class="prayer-schedule">
                            <div class="prayer-item">
                                <div class="prayer-name">SUBUH</div>
                                <div class="prayer-time">6:15</div>
                            </div>
                            <div class="prayer-item">
                                <div class="prayer-name">ZUHUR</div>
                                <div class="prayer-time">1:20</div>
                            </div>
                            <div class="prayer-item">
                                <div class="prayer-name">ASAR</div>
                                <div class="prayer-time">4:30</div>
                            </div>
                            <div class="prayer-item">
                                <div class="prayer-name">MAGHRIB</div>
                                <div class="prayer-time">7:00</div>
                            </div>
                            <div class="prayer-item">
                                <div class="prayer-name">ISYAK</div>
                                <div class="prayer-time">8:30</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="row mt-5">
            <div class="col-md-12">
                <div class="weekly-prayers-card">
                    <div class="card-header">
                        <h3>Weekly Prayer Schedule</h3>
                    </div>
                    <div class="card-body">
                        <div class="table-responsive">
                            <table class="table table-bordered">
                                <thead>
                                    <tr>
                                        <th>Day</th>
                                        <th>SUBUH</th>
                                        <th>ZUHUR</th>
                                        <th>ASAR</th>
                                        <th>MAGHRIB</th>
                                        <th>ISYAK</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <?php
                                    $days = array('Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday');
                                    for ($i = 0; $i < 7; $i++) {
                                        $dayName = $days[date('w', strtotime("+$i day"))];
                                        echo "<tr>";
                                        echo "<td>{$dayName}</td>";
                                        echo "<td>6:15</td>"; // Displaying fixed values as shown in the image
                                        echo "<td>1:20</td>";
                                        echo "<td>4:30</td>";
                                        echo "<td>7:00</td>";
                                        echo "<td>8:30</td>";
                                        echo "</tr>";
                                    }
                                    ?>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="row mt-5 justify-content-center">
            <div class="col-md-8">
                <div class="prayer-reminder-card text-center">
                    <h3>Set Prayer Reminders</h3>
                    <p>Get notified before each prayer time</p>
                    
                    <form class="reminder-form mt-4">
                        <div class="form-group row mb-3">
                            <label class="col-sm-4 col-form-label">Reminder Time:</label>
                            <div class="col-sm-8">
                                <select class="form-select">
                                    <option value="5">5 minutes before</option>
                                    <option value="10">10 minutes before</option>
                                    <option value="15">15 minutes before</option>
                                    <option value="20">20 minutes before</option>
                                    <option value="30">30 minutes before</option>
                                </select>
                            </div>
                        </div>
                        
                        <div class="form-group row mb-3">
                            <label class="col-sm-4 col-form-label">Prayers:</label>
                            <div class="col-sm-8">
                                <div class="form-check">
                                    <input class="form-check-input" type="checkbox" id="subuh" checked>
                                    <label class="form-check-label" for="subuh">SUBUH</label>
                                </div>
                                <div class="form-check">
                                    <input class="form-check-input" type="checkbox" id="zuhur" checked>
                                    <label class="form-check-label" for="zuhur">ZUHUR</label>
                                </div>
                                <div class="form-check">
                                    <input class="form-check-input" type="checkbox" id="asar" checked>
                                    <label class="form-check-label" for="asar">ASAR</label>
                                </div>
                                <div class="form-check">
                                    <input class="form-check-input" type="checkbox" id="maghrib" checked>
                                    <label class="form-check-label" for="maghrib">MAGHRIB</label>
                                </div>
                                <div class="form-check">
                                    <input class="form-check-input" type="checkbox" id="isyak" checked>
                                    <label class="form-check-label" for="isyak">ISYAK</label>
                                </div>
                            </div>
                        </div>
                        
                        <button type="submit" class="btn btn-primary mt-3">Set Reminders</button>
                    </form>
                </div>
            </div>
        </div>
    </div>
</section>

<script>
// Countdown timer for next prayer
let seconds = 0;
const hoursElement = document.getElementById('hours');
const minutesElement = document.getElementById('minutes');
const secondsElement = document.getElementById('seconds');

function updateCountdown() {
    if (seconds > 0) {
        seconds--;
        secondsElement.textContent = seconds.toString().padStart(2, '0');
    } else {
        seconds = 59;
        secondsElement.textContent = seconds.toString().padStart(2, '0');
        
        let minutes = parseInt(minutesElement.textContent);
        if (minutes > 0) {
            minutes--;
            minutesElement.textContent = minutes.toString().padStart(2, '0');
        } else {
            let hours = parseInt(hoursElement.textContent);
            if (hours > 0) {
                hours--;
                hoursElement.textContent = hours.toString().padStart(2, '0');
                minutesElement.textContent = '59';
            } else {
                // Time's up, prayer time reached
                clearInterval(countdownInterval);
                
                // Reload the page to get the next prayer time
                setTimeout(() => {
                    location.reload();
                }, 3000);
            }
        }
    }
}

const countdownInterval = setInterval(updateCountdown, 1000);
</script>

<?php include_once 'includes/footer.php'; ?>
