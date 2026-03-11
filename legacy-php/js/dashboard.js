document.addEventListener('DOMContentLoaded', function() {
    // Get sidebar toggle elements
    const sidebarToggle = document.querySelector('.logo-link');
    const dashboardContainer = document.querySelector('.dashboard-container');
    
    // Add click event listener to logo for toggling sidebar
    if (sidebarToggle && dashboardContainer) {
        sidebarToggle.addEventListener('click', function(e) {
            e.preventDefault(); // Prevent default link behavior
            dashboardContainer.classList.toggle('sidebar-collapsed');
            
            // Store sidebar state in localStorage
            const isCollapsed = dashboardContainer.classList.contains('sidebar-collapsed');
            localStorage.setItem('sidebarCollapsed', isCollapsed);
            
            // Add/remove a class to the body to indicate the sidebar state
            document.body.classList.toggle('sidebar-is-collapsed', isCollapsed);
            
            // Log the state for debugging
            console.log('Sidebar toggled, is now collapsed:', isCollapsed);
        });
        
        // Check if sidebar was collapsed previously
        const wasCollapsed = localStorage.getItem('sidebarCollapsed') === 'true';
        if (wasCollapsed) {
            dashboardContainer.classList.add('sidebar-collapsed');
            document.body.classList.add('sidebar-is-collapsed');
        }
    } else {
        console.log('Sidebar toggle elements not found:', { 
            sidebarToggle: sidebarToggle ? 'found' : 'not found', 
            dashboardContainer: dashboardContainer ? 'found' : 'not found' 
        });
    }
    
    // Handle submenu toggles
    const submenuToggles = document.querySelectorAll('.toggle-submenu');
    
    submenuToggles.forEach(toggle => {
        toggle.addEventListener('click', function(e) {
            e.preventDefault();
            const parentLi = this.closest('li.has-submenu');
            
            // Toggle the active class
            parentLi.classList.toggle('active');
            
            // Update the submenu's max-height
            const submenu = parentLi.querySelector('.submenu');
            if (submenu) {
                if (parentLi.classList.contains('active')) {
                    submenu.style.maxHeight = submenu.scrollHeight + 'px';
                } else {
                    submenu.style.maxHeight = '0';
                }
            }
            
            // Close other open submenus when opening a new one
            if (parentLi.classList.contains('active')) {
                submenuToggles.forEach(otherToggle => {
                    const otherParentLi = otherToggle.closest('li.has-submenu');
                    if (otherParentLi !== parentLi && otherParentLi.classList.contains('active')) {
                        otherParentLi.classList.remove('active');
                        
                        // Close the other submenu
                        const otherSubmenu = otherParentLi.querySelector('.submenu');
                        if (otherSubmenu) {
                            otherSubmenu.style.maxHeight = '0';
                        }
                    }
                });
            }
        });
    });
    
    // Open submenu by default if it contains the active page
    const activeSubmenuItems = document.querySelectorAll('.submenu li.active');
    activeSubmenuItems.forEach(activeItem => {
        const parentSubmenu = activeItem.closest('li.has-submenu');
        if (parentSubmenu) {
            parentSubmenu.classList.add('active');
            
            // Set the submenu's max-height
            const submenu = parentSubmenu.querySelector('.submenu');
            if (submenu) {
                submenu.style.maxHeight = submenu.scrollHeight + 'px';
            }
        }
    });
    
    // Additional check for parent menu item being active
    const activeParentItems = document.querySelectorAll('li.has-submenu.active');
    activeParentItems.forEach(parentItem => {
        const submenu = parentItem.querySelector('.submenu');
        if (submenu) {
            submenu.style.maxHeight = submenu.scrollHeight + 'px';
        }
    });
});