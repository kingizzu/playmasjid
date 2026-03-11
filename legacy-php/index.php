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

// Get weekly prayer times
$weeklyPrayerTimes = getWeeklyPrayerTimes($latitude, $longitude, $timezone);

// Get next prayer
$nextPrayer = getNextPrayer($todayPrayerTimes);

// Get upcoming events from the database
$upcomingEvents = getUpcomingEventsFromDB(3);
?>

<!-- Hero Section with Mosque Image -->
<section class="hero-section">
    <div class="container">
        <div class="row">
            <div class="col-md-6">
                <h1 class="display-4">Welcome to Masjid Muhammadi</h1>
                <p class="lead">A historical mosque in Kota Bharu, Kelantan with a rich cultural heritage.</p>
                <a href="about.php" class="btn btn-primary btn-lg">Learn More</a>
            </div>
        </div>
    </div>
</section>

<!-- Prayer Times Section -->
<section class="prayer-times-section" id="prayer-times">
    <div class="container">
        <div class="section-header">
            <h2>AZAN PRAYER TIMES <img src="assets/mosque-icon.svg" alt="Prayer Times Icon" class="section-icon"></h2>
        </div>
        
        <div class="prayer-times-table">
            <table class="table table-responsive">
                <thead>
                    <tr>
                        <th>Date</th>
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
                    for ($i = 0; $i < min(3, count($weeklyPrayerTimes)); $i++) {
                        $dayName = $days[date('w', strtotime("+$i day"))];
                        $prayerDay = $weeklyPrayerTimes[$i];
                        echo "<tr>";
                        echo "<td>{$dayName}</td>";
                        echo "<td>{$prayerDay['Fajr']}</td>";
                        echo "<td>{$prayerDay['Dhuhr']}</td>";
                        echo "<td>{$prayerDay['Asr']}</td>";
                        echo "<td>{$prayerDay['Maghrib']}</td>";
                        echo "<td>{$prayerDay['Isha']}</td>";
                        echo "</tr>";
                    }
                    ?>
                </tbody>
            </table>
        </div>
        
        <div class="next-prayer-button text-center mt-4">
            <a href="next-prayer.php" class="btn btn-warning btn-lg">Next Prayer Times</a>
        </div>
    </div>
</section>

<!-- Info and Location Section -->
<section class="info-location-section">
    <div class="container">
        <div class="row">
            <!-- Mosque Info -->
            <div class="col-md-6">
                <div class="info-box">
                    <div class="section-header">
                        <h2>INFO <i class="fas fa-info-circle"></i></h2>
                    </div>
                    <div class="info-content">
                        <p>Masjid Muhammadi di Kota Bharu, Kelantan, merupakan masjid bersejarah yang dibina pada tahun 1867 semasa pemerintahan Sultan Muhammad II dan dinamakan sempena Sultan Muhammad IV. Terletak di Jalan Sultanah Zainab, ia terkenal dengan seni bina tradisional Melayu bercorak pengaruh Timur Tengah, menjadikannya simbol warisan Islam di Kelantan. Masjid ini juga berfungsi sebagai pusat pembelajaran agama dan dakwah, serta sering menjadi lokasi acara keagamaan utama.</p>
                    </div>
                </div>
            </div>
            
            <!-- Location -->
            <div class="col-md-6">
                <div class="location-box">
                    <div class="section-header">
                        <h2>OUR LOCATION <i class="fas fa-map-marker-alt"></i></h2>
                    </div>
                    <div id="map" class="mosque-map"></div>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- Qibla Direction -->
<section class="qibla-section">
    <div class="container">
        <div class="row justify-content-end">
            <div class="col-md-4">
                <div class="qibla-box text-center">
                    <img src="assets/qibla-compass.svg" alt="Qibla Direction" class="qibla-compass">
                    <h3>Qiblat Direction</h3>
                    <a href="qibla.php" class="btn btn-outline-primary">Get Direction</a>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- Social Media Section -->
<section class="social-media-section">
    <div class="container">
        <div class="social-media-container">
            <div class="social-item">
                <i class="fab fa-tiktok"></i>
                <p>Tiktok</p>
            </div>
            <div class="social-item">
                <i class="fab fa-instagram"></i>
                <p>Instagram</p>
            </div>
            <div class="social-item">
                <i class="fab fa-facebook-f"></i>
                <p>Facebook</p>
            </div>
            <div class="social-item">
                <i class="fab fa-whatsapp"></i>
                <p>Whatsapp</p>
            </div>
        </div>
    </div>
</section>

<script>
function initMap() {
    // Coordinates for the mosque
    var mosqueLocation = {lat: 6.1333, lng: 102.2417};
    
    // Create a map centered at the mosque
    var map = new google.maps.Map(document.getElementById('map'), {
        zoom: 15,
        center: mosqueLocation
    });
    
    // Add a marker at the mosque location
    var marker = new google.maps.Marker({
        position: mosqueLocation,
        map: map,
        title: 'Masjid Muhammadi'
    });
}
</script>

<?php include_once 'includes/footer.php'; ?>
