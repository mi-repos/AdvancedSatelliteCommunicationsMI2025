document.addEventListener('DOMContentLoaded', function() {
    // Initialize satellite and visualization
    const satellite = new Satellite();
    const visualization = new SatelliteVisualization(satellite);
    
    // Update datetime
    function updateDateTime() {
        const now = new Date();
        const options = { 
            year: 'numeric', 
            month: 'short', 
            day: 'numeric',
            hour: '2-digit', 
            minute: '2-digit', 
            second: '2-digit',
            timeZoneName: 'short' 
        };
        document.getElementById('datetime').textContent = now.toLocaleString('en-US', options);
    }
    
    // Initialize controls
    const frequencySlider = document.getElementById('frequency');
    const powerSlider = document.getElementById('power');
    const frequencyValue = document.getElementById('frequency-value');
    const powerValue = document.getElementById('power-value');
    const optimizeBtn = document.getElementById('btn-optimize');
    const diagnosticsBtn = document.getElementById('btn-diagnostics');
    const emergencyBtn = document.getElementById('btn-emergency');
    const connectionLog = document.getElementById('connection-log');
    
    frequencySlider.addEventListener('input', function() {
        const value = this.value;
        frequencyValue.textContent = `${value} MHz`;
        satellite.adjustFrequency(value);
    });
    
    powerSlider.addEventListener('input', function() {
        const value = this.value;
        powerValue.textContent = `${value}%`;
        satellite.adjustPower(value);
    });
    
    optimizeBtn.addEventListener('click', function() {
        const message = satellite.optimizeConnection();
        addLogEntry(message);
    });
    
    diagnosticsBtn.addEventListener('click', function() {
        const messages = satellite.runDiagnostics();
        // Clear previous logs
        connectionLog.innerHTML = '';
        messages.forEach(msg => {
            addLogEntry(msg);
        });
    });
    
    emergencyBtn.addEventListener('click', function() {
        if (confirm("Are you sure you want to initiate emergency shutdown? This will terminate all active connections.")) {
            addLogEntry("EMERGENCY SHUTDOWN INITIATED!");
            document.querySelector('.status').textContent = "OFFLINE";
            document.querySelector('.status').className = "status offline";
            document.body.style.opacity = "0.7";
        }
    });
    
    function addLogEntry(message) {
        const now = new Date();
        const timeString = now.toLocaleTimeString();
        const logEntry = document.createElement('div');
        logEntry.className = 'log-entry';
        logEntry.innerHTML = `${message} <span class="log-time">${timeString}</span>`;
        connectionLog.appendChild(logEntry);
        connectionLog.scrollTop = connectionLog.scrollHeight;
    }
    
    // Simulate data transmission
    function simulateDataTransmission() {
        const uploadValue = 100 + Math.random() * 50;
        const downloadValue = 200 + Math.random() * 100;
        
        document.getElementById('upload-value').textContent = `${uploadValue.toFixed(0)} Mbps`;
        document.getElementById('download-value').textContent = `${downloadValue.toFixed(0)} Mbps`;
        
        document.querySelector('.upload-fill').style.width = `${uploadValue / 4}%`;
        document.querySelector('.download-fill').style.width = `${downloadValue / 4}%`;
    }
    
    // Animation loop
    function animate() {
        visualization.update();
        simulateDataTransmission();
        requestAnimationFrame(animate);
    }
    
    // Initialize and start
    updateDateTime();
    setInterval(updateDateTime, 1000);
    setInterval(() => satellite.updateUptime(), 3600000); // Update uptime every hour (simulated)
    animate();
    
    // Add initial log entries
    addLogEntry("System initialized");
    addLogEntry("Searching for satellite...");
    setTimeout(() => addLogEntry("Satellite acquired. Establishing link..."), 1500);
    setTimeout(() => addLogEntry("Link established. Communication active."), 3000);
});