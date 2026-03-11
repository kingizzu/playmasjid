<?php include_once 'includes/header.php'; ?>

<section class="qibla-hero-section">
    <div class="container">
        <div class="row">
            <div class="col-md-12 text-center">
                <h1 class="display-4">Qibla Direction</h1>
                <p class="lead">Find the direction to the Holy Kaaba in Mecca</p>
            </div>
        </div>
    </div>
</section>

<section class="qibla-content-section">
    <div class="container">
        <div class="row justify-content-center">
            <div class="col-md-8">
                <div class="qibla-card">
                    <div class="card-body text-center">
                        <div class="qibla-compass-container">
                            <img src="assets/qibla-compass.svg" alt="Qibla Compass" id="qibla-compass" class="qibla-compass-large">
                            <div class="compass-arrow" id="compass-arrow"></div>
                        </div>
                        
                        <div class="qibla-info mt-4">
                            <h3>Your Current Qibla Direction</h3>
                            <p id="qibla-angle">Calculating...</p>
                            <p id="qibla-direction">Please allow location access to get accurate direction</p>
                        </div>
                        
                        <div class="qibla-controls mt-4">
                            <button id="calibrate-btn" class="btn btn-primary">Calibrate Compass</button>
                            <button id="get-location-btn" class="btn btn-success">Get My Location</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="row mt-5">
            <div class="col-md-6">
                <div class="qibla-info-card">
                    <h3>What is Qibla?</h3>
                    <p>The Qibla is the direction that Muslims face during prayer. It points toward the Kaaba, a cubic structure located in the Great Mosque of Mecca, Saudi Arabia. Muslims around the world face this direction during their five daily prayers.</p>
                    <p>The calculation of the Qibla direction is based on your current geographical location relative to the location of the Kaaba. This app uses your device's GPS and compass to determine the accurate direction.</p>
                </div>
            </div>
            <div class="col-md-6">
                <div class="qibla-instructions-card">
                    <h3>How to Use the Qibla Finder</h3>
                    <ol>
                        <li>Allow location access when prompted</li>
                        <li>Place your device on a flat surface</li>
                        <li>Click "Calibrate Compass" to align the compass</li>
                        <li>The arrow will point towards the Qibla direction</li>
                        <li>For the most accurate results, stay away from large metal objects or magnets</li>
                    </ol>
                </div>
            </div>
        </div>
        
        <div class="row mt-5">
            <div class="col-md-12">
                <div class="qibla-map-container">
                    <h3 class="text-center mb-4">Qibla Direction on Map</h3>
                    <div id="qibla-map" class="qibla-map"></div>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- External resources for Qibla calculation -->
<script src="js/qibla.js"></script>
<script>
function initMap() {
    // Initialize the Qibla map
    initQiblaMap();
}
</script>

<?php include_once 'includes/footer.php'; ?>
