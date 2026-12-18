function createRioChart() {
    if (typeof Chart === "undefined") {
        throw new Error("Chart.js did not load, so the Rio frequency chart cannot be displayed.");
    }

    const canvas = document.getElementById("frequencyChart");
    if (!canvas) {
        throw new Error("The Rio frequency chart canvas is missing.");
    }

    new Chart(canvas, {
        type: "bar",
        data: {
            labels: ["Material 1", "Material 2", "Material 3", "Material 4", "Material 5", "Material 6"],
            datasets: [{
                label: "Frequency",
                data: [4, 8, 12, 9, 5, 2],
                categoryPercentage: 1.0,
                barPercentage: 1.0,
                backgroundColor: "rgba(22, 133, 219, 0.8)",
                borderColor: "#79a9c4",
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    labels: {
                        color: "#ffffff"
                    }
                }
            },
            scales: {
                x: {
                    ticks: {
                        color: "#ffffff"
                    },
                    grid: {
                        display: false
                    }
                },
                y: {
                    beginAtZero: true,
                    suggestedMax: 12,
                    ticks: {
                        stepSize: 2,
                        color: "#ffffff"
                    },
                    grid: {
                        color: "rgba(255, 255, 255, 0.2)"
                    }
                }
            }
        }
    });
}

function createCalgaryChart(labels, values) {
    if (typeof Chart === "undefined") {
        throw new Error("Chart.js did not load, so the Calgary circle graph cannot be displayed.");
    }

    const canvas = document.getElementById("circleGraph");
    if (!canvas) {
        throw new Error("The Calgary circle graph canvas is missing.");
    }

    const existingChart = Chart.getChart(canvas);
    if (existingChart) {
        existingChart.destroy();
    }

    new Chart(canvas, {
        type: "pie",
        data: {
            labels: labels,
            datasets: [{
                label: "Frequency",
                data: values,
                backgroundColor: [
                    "#1685db",
                    "#54b6df",
                    "#79a9c4",
                    "#ff7070",
                    "#9edcff",
                    "#86c98f",
                    "#e3b85c",
                    "#c084fc",
                    "#f0a6ca",
                    "#b8d0df"
                ],
                borderColor: "#101827",
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    labels: {
                        color: "#ffffff"
                    }
                }
            }
        }
    });
}
