class Satellite {
    constructor() {
        this.angle = 0;
        this.orbitSpeed = 0.5;
        this.orbitRadius = 110;
        this.earthRadius = 60;
        this.centerX = 0;
        this.centerY = 0;
        this.lat = 0;
        this.lon = 0;
        this.alt = 35786; // Geostationary orbit altitude in km
        this.signalStrength = 87;
        this.dataRate = 245;
        this.temperature = 42;
        this.uptime = { days: 12, hours: 14 };
    }
    
    updatePosition() {
        this.angle += this.orbitSpeed;
        if (this.angle >= 360) this.angle = 0;
        
        // Calculate satellite position
        const radian = this.angle * Math.PI / 180;
        this.x = this.centerX + this.orbitRadius * Math.cos(radian);
        this.y = this.centerY + this.orbitRadius * Math.sin(radian);
        
        // Calculate latitude and longitude (simplified)
        this.lat = (Math.sin(radian) * 80).toFixed(1);
        this.lon = (Math.cos(radian) * 180).toFixed(1);
    }
    
    adjustFrequency(value) {
        this.signalStrength = 70 + Math.random() * 30;
        this.updateSignalStrength();
    }
    
    adjustPower(value) {
        this.dataRate = value * 2.45;
        this.updateDataRate();
    }
    
    optimizeConnection() {
        this.signalStrength = 95 + Math.random() * 5;
        this.dataRate = 300 + Math.random() * 50;
        this.temperature = 40 + Math.random() * 5;
        this.updateSignalStrength();
        this.updateDataRate();
        this.updateTemperature();
        
        return "Connection optimized. Signal strength and data rate improved.";
    }
    
    runDiagnostics() {
        const messages = [
            "Diagnostic initiated...",
            "Checking transponder status... OK",
            "Testing uplink... OK",
            "Testing downlink... OK",
            "Verifying encryption... OK",
            "System diagnostics completed successfully."
        ];
        
        return messages;
    }
    
    updateSignalStrength() {
        document.getElementById('signal-strength').textContent = `${this.signalStrength.toFixed(0)}%`;
    }
    
    updateDataRate() {
        document.getElementById('data-rate').textContent = `${this.dataRate.toFixed(0)} Mbps`;
    }
    
    updateTemperature() {
        document.getElementById('temperature').textContent = `${this.temperature.toFixed(0)}°C`;
    }
    
    updateUptime() {
        this.uptime.hours++;
        if (this.uptime.hours >= 24) {
            this.uptime.days++;
            this.uptime.hours = 0;
        }
        document.getElementById('uptime').textContent = `${this.uptime.days}d ${this.uptime.hours}h`;
    }
}