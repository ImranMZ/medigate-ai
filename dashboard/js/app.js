/**
 * MediGate AI — Dashboard JavaScript
 * Handles WebSocket connection, real-time updates, and chart rendering
 */

const API_BASE = window.location.origin;
let ws = null;
let triageChart = null;

// Initialize dashboard
document.addEventListener("DOMContentLoaded", () => {
    initWebSocket();
    initChart();
    loadInitialData();
});

function initWebSocket() {
    const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
    ws = new WebSocket(`${protocol}//${window.location.host}/ws/dashboard`);

    ws.onopen = () => {
        console.log("WebSocket connected");
    };

    ws.onmessage = (event) => {
        const data = JSON.parse(event.data);
        handleUpdate(data);
    };

    ws.onclose = () => {
        console.log("WebSocket disconnected. Reconnecting...");
        setTimeout(initWebSocket, 3000);
    };

    ws.onerror = (error) => {
        console.error("WebSocket error:", error);
    };
}

function handleUpdate(data) {
    switch (data.type) {
        case "new_patient":
            addPatientRow(data.patient);
            updateCounts(data.stats);
            break;
        case "new_alert":
            addAlert(data.alert);
            break;
        case "alert_acknowledged":
            updateAlertStatus(data.alert_id);
            break;
        case "queue_update":
            updateQueueStatus(data.queue);
            break;
    }
}

function addPatientRow(patient) {
    const tbody = document.querySelector("#patient-table tbody");
    const row = document.createElement("tr");

    const triageClass = {
        critical: "text-danger fw-bold",
        urgent: "text-warning fw-bold",
        stable: "text-success fw-bold"
    };

    row.innerHTML = `
        <td>${new Date(patient.created_at).toLocaleTimeString()}</td>
        <td>${patient.token_number}</td>
        <td class="${triageClass[patient.triage_class] || ""}">${patient.triage_class.toUpperCase()}</td>
        <td>${patient.department}</td>
        <td>${(patient.triage_confidence * 100).toFixed(0)}%</td>
    `;

    tbody.insertBefore(row, tbody.firstChild);

    // Keep only last 50 rows
    while (tbody.children.length > 50) {
        tbody.removeChild(tbody.lastChild);
    }
}

function addAlert(alert) {
    const panel = document.getElementById("alerts-panel");
    const div = document.createElement("div");
    div.className = "alert-item";
    div.id = `alert-${alert.id}`;
    div.innerHTML = `
        <strong class="text-danger">${alert.alert_type.toUpperCase()}</strong>
        <span class="text-muted ms-2">${new Date(alert.created_at).toLocaleTimeString()}</span>
        <p class="mb-1">${alert.message}</p>
        <button class="btn btn-sm btn-outline-success" onclick="acknowledgeAlert('${alert.id}')">
            <i class="fas fa-check"></i> Acknowledge
        </button>
    `;
    panel.insertBefore(div, panel.firstChild);
    updateAlertBadge(1);
}

function updateCounts(stats) {
    document.getElementById("critical-count").textContent = stats.critical || 0;
    document.getElementById("urgent-count").textContent = stats.urgent || 0;
    document.getElementById("stable-count").textContent = stats.stable || 0;

    if (triageChart) {
        triageChart.data.datasets[0].data = [
            stats.critical || 0,
            stats.urgent || 0,
            stats.stable || 0
        ];
        triageChart.update();
    }
}

function updateQueueStatus(queue) {
    const container = document.getElementById("queue-status");
    container.innerHTML = queue.map(q => `
        <div class="d-flex justify-content-between mb-2">
            <span>${q.department}</span>
            <span class="badge bg-primary">${q.waiting} waiting</span>
        </div>
    `).join("");
}

function updateAlertBadge(change) {
    const badge = document.getElementById("alert-badge");
    badge.textContent = parseInt(badge.textContent) + change;
}

function updateAlertStatus(alertId) {
    const el = document.getElementById(`alert-${alertId}`);
    if (el) {
        el.classList.add("acknowledged");
        updateAlertBadge(-1);
    }
}

async function acknowledgeAlert(alertId) {
    try {
        await fetch(`${API_BASE}/api/v1/alerts/${alertId}/acknowledge`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" }
        });
        updateAlertStatus(alertId);
    } catch (error) {
        console.error("Failed to acknowledge alert:", error);
    }
}

function initChart() {
    const ctx = document.getElementById("triageChart");
    if (!ctx) return;

    triageChart = new Chart(ctx, {
        type: "doughnut",
        data: {
            labels: ["Critical", "Urgent", "Stable"],
            datasets: [{
                data: [0, 0, 0],
                backgroundColor: ["#dc3545", "#ffc107", "#198754"]
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { position: "bottom" }
            }
        }
    });
}

async function loadInitialData() {
    try {
        const [statsRes, queueRes] = await Promise.all([
            fetch(`${API_BASE}/api/v1/stats`),
            fetch(`${API_BASE}/api/v1/queue`)
        ]);

        if (statsRes.ok) {
            const stats = await statsRes.json();
            updateCounts(stats);
        }

        if (queueRes.ok) {
            const queue = await queueRes.json();
            updateQueueStatus(queue);
        }
    } catch (error) {
        console.error("Failed to load initial data:", error);
    }
}
