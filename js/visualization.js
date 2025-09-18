class SatelliteVisualization {
    constructor(satellite) {
        this.satellite = satellite;
        this.satelliteElement = document.getElementById('satellite');
        this.initializeOrbit();
    }
    
    initializeOrbit() {
        const orbitContainer = document.querySelector('.orbit-container');
        const rect = orbitContainer.getBoundingClientRect();
        
        this.satellite.centerX = rect.width / 2;
        this.satellite.centerY = rect.height / 2;
    }
    
    update() {
        this.satellite.updatePosition();
        
        // Update satellite position
        this.satelliteElement.style.left = `${this.satellite.x}px`;
        this.satelliteElement.style.top = `${this.satellite.y}px`;
        
        // Update coordinates display
        document.getElementById('sat-lat').textContent = `${this.satellite.lat}°`;
        document.getElementById('sat-lon').textContent = `${this.satellite.lon}°`;
        document.getElementById('sat-alt').textContent = `${this.satellite.alt} km`;
    }
}