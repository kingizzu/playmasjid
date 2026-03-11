    </main>
    <footer class="main-footer">
        <div class="container">
            <div class="row">
                <div class="col-md-4">
                    <h4>About E-MMKB</h4>
                    <p>Masjid Muhammadi di Kota Bharu, Kelantan, merupakan masjid bersejarah yang dibina pada tahun 1867 semasa pemerintahan Sultan Muhammad II dan dinamakan sempena Sultan Muhammad IV.</p>
                    <a href="about.php" class="btn btn-outline-light mt-2">Learn More</a>
                </div>
                <div class="col-md-4">
                    <h4>Contact Us</h4>
                    <address>
                        <p><i class="fas fa-map-marker-alt me-2"></i> Jalan Sultanah Zainab, Kota Bharu, Kelantan</p>
                        <p><i class="fas fa-phone me-2"></i> +60 12-345-6789</p>
                        <p><i class="fas fa-envelope me-2"></i> info@e-mmkb.org</p>
                    </address>
                </div>
                <div class="col-md-4">
                    <h4>Connect With Us</h4>
                    <div class="social-links">
                        <a href="#" class="social-link" title="TikTok">
                            <i class="fab fa-tiktok"></i>
                        </a>
                        <a href="#" class="social-link" title="Instagram">
                            <i class="fab fa-instagram"></i>
                        </a>
                        <a href="#" class="social-link" title="Facebook">
                            <i class="fab fa-facebook-f"></i>
                        </a>
                        <a href="#" class="social-link" title="WhatsApp">
                            <i class="fab fa-whatsapp"></i>
                        </a>
                    </div>
                    <div class="mt-3">
                        <h5>Subscribe to our newsletter</h5>
                        <form class="newsletter-form">
                            <div class="input-group">
                                <input type="email" class="form-control" placeholder="Your email">
                                <button class="btn btn-outline-light" type="submit">Subscribe</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
            <div class="row mt-4">
                <div class="col-12 text-center">
                    <p class="copyright">&copy; <?php echo date('Y'); ?> E-MMKB. All Rights Reserved.</p>
                </div>
            </div>
        </div>
    </footer>

    <!-- Bootstrap JS Bundle with Popper -->
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
    
    <!-- Custom JavaScript (includes map initialization) -->
    <script src="js/main.js"></script>
    
    <!-- Initialize map with static image instead of Google Maps API -->
    <script>
    // Override initMap function to use a static map image instead of Google Maps API
    function initMap() {
        const mapContainer = document.getElementById('map');
        if (mapContainer) {
            // Create a static map display instead of Google Maps
            mapContainer.innerHTML = `
                <div class="static-map-container">
                    <img src="https://pixabay.com/get/g2b61d7c8a0a03cce06c6b7caedf2b4a44cba5d0cb3452a9e28a8a4a1b5f3f21aebcd88a1e11fca0f3c8cca2af35c5053_1280.jpg" 
                         alt="Map of Masjid Muhammadi" class="img-fluid rounded">
                    <div class="map-overlay">
                        <div class="map-pin">
                            <i class="fas fa-map-marker-alt"></i>
                            <span>Masjid Muhammadi</span>
                        </div>
                    </div>
                </div>
            `;
        }
        
        // Initialize qibla map if applicable
        if (window.initQiblaMap) {
            window.initQiblaMap = function() {
                const qiblaMapContainer = document.getElementById('qibla-map');
                if (qiblaMapContainer) {
                    qiblaMapContainer.innerHTML = `
                        <div class="static-map-container">
                            <img src="https://pixabay.com/get/g03a3c9e6c43a58ba8c5c7493b6bffc50dbb21f0e2d87cdb31c4cbfc2e05fe1c66dc36bd49f13e36d69f61c6fd4f7b77fea36bc22fe0cbd4ce6d7fa183bd82909_1280.jpg" 
                                 alt="Qibla Direction Map" class="img-fluid rounded">
                            <div class="qibla-line"></div>
                        </div>
                    `;
                }
            };
        }
    }
    
    // Call initMap function
    document.addEventListener('DOMContentLoaded', function() {
        initMap();
    });
    </script>
</body>
</html>
