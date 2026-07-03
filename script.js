// Chart Configuration Defaults for Spatial UI
Chart.defaults.color = 'rgba(255, 255, 255, 0.6)';
Chart.defaults.font.family = "'Outfit', sans-serif";
Chart.defaults.plugins.tooltip.backgroundColor = 'rgba(0, 0, 0, 0.8)';
Chart.defaults.plugins.tooltip.titleColor = '#fff';
Chart.defaults.plugins.tooltip.bodyColor = 'rgba(255, 255, 255, 0.8)';
Chart.defaults.plugins.tooltip.padding = 12;
Chart.defaults.plugins.tooltip.borderColor = 'rgba(255,255,255,0.1)';
Chart.defaults.plugins.tooltip.borderWidth = 1;
Chart.defaults.plugins.tooltip.cornerRadius = 12;

// Apple-inspired Neon Colors
const colors = {
    blue: '#0A84FF',
    purple: '#BF5AF2',
    green: '#30D158',
    red: '#FF453A',
    orange: '#FF9F0A',
    pink: '#FF375F',
    grid: 'rgba(255, 255, 255, 0.05)'
};

let chartInstances = [];

// Initialize Banking Charts
function initBankingCharts() {
    clearCharts();
    
    // 1. Monthly Applications (Line)
    const ctxMonthly = document.getElementById('monthlyAppChart').getContext('2d');
    let gradientBlue = ctxMonthly.createLinearGradient(0, 0, 0, 400);
    gradientBlue.addColorStop(0, 'rgba(10, 132, 255, 0.4)');
    gradientBlue.addColorStop(1, 'rgba(10, 132, 255, 0.0)');

    const chartMonthly = new Chart(ctxMonthly, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
            datasets: [
                {
                    label: 'Applications',
                    data: [1200, 1900, 1500, 2200, 2800, 2400, 3100],
                    borderColor: colors.blue,
                    backgroundColor: gradientBlue,
                    fill: true,
                    tension: 0.4,
                    borderWidth: 3,
                    pointBackgroundColor: '#000',
                    pointBorderColor: colors.blue,
                    pointBorderWidth: 2
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: { grid: { color: colors.grid, drawBorder: false } },
                x: { grid: { display: false, drawBorder: false } }
            },
            plugins: { legend: { display: false } },
            interaction: { mode: 'index', intersect: false }
        }
    });

    // 2. Branch Performance (Bar)
    const ctxBranch = document.getElementById('branchPerfChart').getContext('2d');
    const chartBranch = new Chart(ctxBranch, {
        type: 'bar',
        data: {
            labels: ['NY', 'CHI', 'SF', 'ATX', 'MIA'],
            datasets: [{
                label: 'Originations',
                data: [4200, 3100, 2800, 1500, 1100],
                backgroundColor: [colors.purple, colors.blue, colors.green, colors.orange, colors.pink],
                borderRadius: 8,
                borderSkipped: false,
                barThickness: 20
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: { grid: { color: colors.grid, drawBorder: false } },
                x: { grid: { display: false, drawBorder: false } }
            },
            plugins: { legend: { display: false } }
        }
    });

    chartInstances.push(chartMonthly, chartBranch);
}

// // Initialize Retail Performance Charts
function initRetailCharts() {
    clearCharts();

    // 1. Revenue vs Profit Trends (Mixed)
    const ctxHourly = document.getElementById('hourlySalesChart').getContext('2d');
    const chartHourly = new Chart(ctxHourly, {
        type: 'bar',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
            datasets: [
                {
                    label: 'Revenue ($K)',
                    type: 'bar',
                    data: [120, 150, 180, 160, 210, 240, 260],
                    backgroundColor: 'rgba(191, 90, 242, 0.8)',
                    borderRadius: 6,
                    yAxisID: 'y',
                    barThickness: 20
                },
                {
                    label: 'Profit ($K)',
                    type: 'line',
                    data: [40, 50, 70, 60, 85, 95, 110],
                    borderColor: colors.blue,
                    backgroundColor: colors.blue,
                    borderWidth: 3,
                    tension: 0.4,
                    yAxisID: 'y', // share axis
                    pointBackgroundColor: '#000',
                    pointBorderWidth: 2
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: { type: 'linear', display: true, position: 'left', grid: { color: colors.grid } },
                x: { grid: { display: false } }
            }
        }
    });

    // 2. Inventory by Category (Polar)
    const ctxCat = document.getElementById('categorySalesChart').getContext('2d');
    const chartCat = new Chart(ctxCat, {
        type: 'polarArea',
        data: {
            labels: ['Electronics', 'Apparel', 'Home Goods', 'Beauty', 'Sports'],
            datasets: [{
                data: [4500, 2200, 1200, 800, 224],
                backgroundColor: [
                    'rgba(10, 132, 255, 0.7)',
                    'rgba(191, 90, 242, 0.7)',
                    'rgba(255, 55, 95, 0.7)',
                    'rgba(255, 159, 10, 0.7)',
                    'rgba(48, 209, 88, 0.7)'
                ],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { position: 'bottom', labels: { usePointStyle: true, padding: 10 } }
            },
            scales: { r: { ticks: { display: false }, grid: { color: colors.grid } } }
        }
    });

    // 3. Order Fulfillment Status (Doughnut/Bar)
    const ctxRegion = document.getElementById('regionRevenueChart').getContext('2d');
    const chartRegion = new Chart(ctxRegion, {
        type: 'doughnut',
        data: {
            labels: ['Delivered', 'Processing', 'Shipped', 'Returned'],
            datasets: [{
                data: [12000, 2400, 850, 180],
                backgroundColor: [colors.green, colors.blue, colors.orange, colors.red],
                borderWidth: 0,
                hoverOffset: 10
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { position: 'right', labels: { usePointStyle: true, padding: 20 } }
            },
            cutout: '70%'
        }
    });

    chartInstances.push(chartHourly, chartCat, chartRegion);
}

function clearCharts() {
    chartInstances.forEach(chart => chart.destroy());
    chartInstances = [];
}

// Initialize Customer Charts
function initCustomerCharts() {
    clearCharts();

    // 1. Credit History (Line)
    const ctxCredit = document.getElementById('creditHistoryChart').getContext('2d');
    let gradientPurple = ctxCredit.createLinearGradient(0, 0, 0, 300);
    gradientPurple.addColorStop(0, 'rgba(191, 90, 242, 0.4)');
    gradientPurple.addColorStop(1, 'rgba(191, 90, 242, 0.0)');

    const chartCredit = new Chart(ctxCredit, {
        type: 'line',
        data: {
            labels: ['2022', '2023', '2024', '2025', '2026'],
            datasets: [{
                label: 'Credit Score',
                data: [680, 710, 750, 790, 820],
                borderColor: colors.purple,
                backgroundColor: gradientPurple,
                fill: true,
                tension: 0.4,
                borderWidth: 3,
                pointBackgroundColor: '#000',
                pointBorderColor: colors.purple,
                pointBorderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: { min: 300, max: 850, grid: { color: colors.grid, drawBorder: false } },
                x: { grid: { display: false, drawBorder: false } }
            },
            plugins: { legend: { display: false } }
        }
    });

    // 2. Payment History (Doughnut)
    const ctxPayment = document.getElementById('paymentHistoryChart').getContext('2d');
    const chartPayment = new Chart(ctxPayment, {
        type: 'doughnut',
        data: {
            labels: ['On Time', 'Late <30d', 'Late 30d+'],
            datasets: [{
                data: [95, 4, 1],
                backgroundColor: [colors.green, colors.orange, colors.red],
                borderWidth: 0,
                hoverOffset: 10
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { position: 'bottom', labels: { usePointStyle: true, padding: 15 } }
            },
            cutout: '70%'
        }
    });

    chartInstances.push(chartCredit, chartPayment);
}

// Initialize Risk Analytics Charts
function initRiskCharts() {
    clearCharts();

    // 1. Default by State (Bar)
    const ctxState = document.getElementById('defaultByStateChart').getContext('2d');
    const chartState = new Chart(ctxState, {
        type: 'bar',
        data: {
            labels: ['NY', 'CA', 'TX', 'FL', 'IL', 'OH'],
            datasets: [{
                label: 'Default Rate (%)',
                data: [4.2, 5.1, 3.8, 4.9, 3.5, 4.0],
                backgroundColor: colors.blue,
                borderRadius: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: { grid: { color: colors.grid, drawBorder: false } },
                x: { grid: { display: false, drawBorder: false } }
            },
            plugins: { legend: { display: false } }
        }
    });

    // 2. Default by Age (Line)
    const ctxAge = document.getElementById('defaultByAgeChart').getContext('2d');
    const chartAge = new Chart(ctxAge, {
        type: 'line',
        data: {
            labels: ['18-25', '26-35', '36-45', '46-55', '56-65', '65+'],
            datasets: [{
                label: 'Default Rate (%)',
                data: [8.5, 5.2, 3.1, 2.8, 2.0, 1.5],
                borderColor: colors.orange,
                backgroundColor: colors.orange,
                tension: 0.4,
                borderWidth: 3,
                pointBackgroundColor: '#000'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: { grid: { color: colors.grid, drawBorder: false } },
                x: { grid: { display: false, drawBorder: false } }
            },
            plugins: { legend: { display: false } }
        }
    });

    // 3. Income vs Risk (Scatter)
    const ctxScatter = document.getElementById('incomeVsRiskChart').getContext('2d');
    const scatterData = [];
    for(let i=0; i<50; i++) {
        scatterData.push({
            x: Math.floor(Math.random() * 150) + 30, // Income in K
            y: Math.floor(Math.random() * 50) + 10 // Risk Score out of 100
        });
    }
    const chartScatter = new Chart(ctxScatter, {
        type: 'scatter',
        data: {
            datasets: [{
                label: 'Accounts',
                data: scatterData,
                backgroundColor: colors.purple,
                pointRadius: 5,
                pointHoverRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: { title: {display: true, text: 'Risk Score', color: '#fff'}, grid: { color: colors.grid } },
                x: { title: {display: true, text: 'Income ($K)', color: '#fff'}, grid: { color: colors.grid } }
            },
            plugins: { legend: { display: false } }
        }
    });

    // 4. Credit Score Distribution (Bar)
    const ctxCredit = document.getElementById('creditDistRiskChart').getContext('2d');
    const chartCredit = new Chart(ctxCredit, {
        type: 'bar',
        data: {
            labels: ['<580', '580-669', '670-739', '740-799', '800+'],
            datasets: [{
                label: 'Accounts',
                data: [450, 1200, 3400, 2100, 850],
                backgroundColor: [colors.red, colors.orange, colors.blue, colors.purple, colors.green],
                borderRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: { grid: { color: colors.grid, drawBorder: false } },
                x: { grid: { display: false, drawBorder: false } }
            },
            plugins: { legend: { display: false } }
        }
    });

    // 5. Loan Purpose Analysis (Doughnut)
    const ctxPurpose = document.getElementById('loanPurposeChart').getContext('2d');
    const chartPurpose = new Chart(ctxPurpose, {
        type: 'doughnut',
        data: {
            labels: ['Debt Consolidation', 'Home Imprv.', 'Business', 'Auto', 'Other'],
            datasets: [{
                data: [45, 20, 15, 12, 8],
                backgroundColor: [colors.blue, colors.green, colors.purple, colors.orange, colors.pink],
                borderWidth: 0,
                hoverOffset: 10
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { position: 'bottom', labels: { usePointStyle: true, padding: 15 } }
            },
            cutout: '65%'
        }
    });

    // 6. Monthly Trends (Line)
    const ctxMonthly = document.getElementById('monthlyDefaultChart').getContext('2d');
    let gradRed = ctxMonthly.createLinearGradient(0, 0, 0, 400);
    gradRed.addColorStop(0, 'rgba(255, 69, 58, 0.4)');
    gradRed.addColorStop(1, 'rgba(255, 69, 58, 0.0)');
    
    const chartMonthly = new Chart(ctxMonthly, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            datasets: [{
                label: 'Default Volume',
                data: [120, 135, 125, 145, 160, 155, 170, 165, 180, 190, 185, 200],
                borderColor: colors.red,
                backgroundColor: gradRed,
                fill: true,
                tension: 0.4,
                borderWidth: 3,
                pointBackgroundColor: '#000',
                pointBorderColor: colors.red
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: { grid: { color: colors.grid, drawBorder: false } },
                x: { grid: { display: false, drawBorder: false } }
            },
            plugins: { legend: { display: false } }
        }
    });

    chartInstances.push(chartState, chartAge, chartScatter, chartCredit, chartPurpose, chartMonthly);
}

// AI Prediction Logic
window.handlePrediction = function(e) {
    e.preventDefault();
    
    // UI Transitions
    document.getElementById('pred-empty-state').classList.add('hidden');
    document.getElementById('pred-data-state').classList.add('hidden');
    document.getElementById('pred-loading-state').classList.remove('hidden');

    const btn = e.target.querySelector('button');
    btn.disabled = true;

    // Simulate API delay for ML model
    setTimeout(() => {
        // Simple logic for mock values based on inputs
        const score = parseInt(document.getElementById('pred-credit').value) || 600;
        const salary = parseInt(document.getElementById('pred-salary').value) || 50000;
        const loan = parseInt(document.getElementById('pred-amount').value) || 10000;
        const debt = parseInt(document.getElementById('pred-debt').value) || 0;
        
        // Mock prediction calculation
        const debtToIncome = (debt / salary) * 100;
        let approvalProb = Math.min(99, Math.max(5, (score / 850) * 60 + (100 - debtToIncome) * 0.4 - (loan / salary) * 10));
        let defaultProb = Math.max(1, 100 - approvalProb + (Math.random() * 5 - 2)); // slight noise
        
        const riskScore = Math.floor(score * 0.8 + (100 - defaultProb) * 2);
        
        let decision = "APPROVE";
        let decisionColor = colors.green;
        let boxColor = colors.green;
        
        if (approvalProb < 45) {
            decision = "REJECT";
            decisionColor = colors.red;
            boxColor = colors.red;
        } else if (approvalProb < 75) {
            decision = "MANUAL REVIEW";
            decisionColor = colors.orange;
            boxColor = colors.orange;
        }

        // Update DOM
        document.getElementById('res-approval').textContent = approvalProb.toFixed(1) + '%';
        document.getElementById('res-default').textContent = defaultProb.toFixed(1) + '%';
        document.getElementById('res-risk').textContent = riskScore;
        const decElement = document.getElementById('res-decision');
        decElement.textContent = decision;
        decElement.style.color = decisionColor;
        document.getElementById('decision-box').style.borderColor = boxColor;

        // UI Transitions
        document.getElementById('pred-loading-state').classList.add('hidden');
        document.getElementById('pred-data-state').classList.remove('hidden');
        btn.disabled = false;
    }, 1500);
};

// Report Generation Logic
window.generateReport = function(type) {
    const table = document.getElementById('report-history-table').querySelector('tbody');
    const rowId = '#RPT-' + Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    
    // Add row showing generating status
    const tr = document.createElement('tr');
    tr.innerHTML = `
        <td>${rowId}</td>
        <td>Custom Generated Report</td>
        <td>2026-01-01 - 2026-07-03</td>
        <td><i class="fa-solid fa-file-${type === 'pdf' ? 'pdf' : 'excel'}" style="color: var(--accent-${type === 'pdf' ? 'red' : 'green'});"></i> ${type.toUpperCase()}</td>
        <td><span class="status-pill pending"><i class="fa-solid fa-circle-notch fa-spin"></i> Generating</span></td>
        <td><span style="color: var(--text-secondary);">Wait...</span></td>
    `;
    table.prepend(tr);

    setTimeout(() => {
        if(type === 'excel') {
            downloadExcel();
        } else {
            downloadPDF();
        }
        
        tr.cells[4].innerHTML = '<span class="status-pill approved">Ready</span>';
        tr.cells[5].innerHTML = '<a href="#" style="color: var(--accent-blue); text-decoration: none;" onclick="alert(\'File downloaded successfully!\')">View</a>';
    }, 1500);
};

function downloadExcel() {
    if (typeof XLSX === 'undefined') { alert("Excel library not loaded"); return; }
    const ws_data = [
        ["Report ID", "Type", "Status", "Total Customers", "Active Loans", "Default Rate"],
        ["RPT-001", "Full Portfolio", "Active", 12450, 8340, "3.2%"],
        ["RPT-002", "Risk Analysis", "Archived", 15000, 9200, "2.8%"]
    ];
    const ws = XLSX.utils.aoa_to_sheet(ws_data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Analytics");
    XLSX.writeFile(wb, "VNexus_Report.xlsx");
}

function downloadPDF() {
    if (typeof window.jspdf === 'undefined') { alert("PDF library not loaded"); return; }
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    
    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.setTextColor(10, 132, 255); // Accent Blue
    doc.text("VNexus Analytics Report", 20, 30);
    
    doc.setFont("helvetica", "normal");
    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0);
    doc.text("Generated: " + new Date().toLocaleDateString(), 20, 40);
    
    doc.text("Key Performance Indicators:", 20, 60);
    doc.text("- Total Customers: 12,450", 30, 70);
    doc.text("- Active Loans: 8,340", 30, 80);
    doc.text("- Default Rate: 3.2%", 30, 90);
    doc.text("- Total Loan Amount: $2.45B", 30, 100);
    
    doc.save("VNexus_Report.pdf");
}

// Admin Panel Logic
window.retrainModel = function(btn) {
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> <span>Training Model...</span>';
    btn.disabled = true;

    const logBox = document.getElementById('system-logs');
    
    setTimeout(() => {
        const time = new Date().toLocaleTimeString();
        logBox.innerHTML += `<div>[${time}] ML_ENGINE: Starting model retraining sequence...</div>`;
        logBox.scrollTop = logBox.scrollHeight;
    }, 500);

    setTimeout(() => {
        const time = new Date().toLocaleTimeString();
        logBox.innerHTML += `<div>[${time}] ML_ENGINE: Epoch 50/50 completed. Loss: 0.041.</div>`;
        logBox.scrollTop = logBox.scrollHeight;
    }, 2000);

    setTimeout(() => {
        const time = new Date().toLocaleTimeString();
        logBox.innerHTML += `<div>[${time}] ML_ENGINE: Model deployed. New Accuracy: 95.8%.</div>`;
        logBox.scrollTop = logBox.scrollHeight;
        
        btn.innerHTML = '<i class="fa-solid fa-check"></i> <span>Retrained Successfully</span>';
        btn.style.color = colors.green;
        btn.style.borderColor = colors.green;
        
        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.disabled = false;
            btn.style.color = '';
            btn.style.borderColor = '';
        }, 3000);
    }, 3500);
};

// Product Management Logic
window.handleAddProduct = function(e) {
    e.preventDefault();
    const name = document.getElementById('prod-name').value;
    const category = document.getElementById('prod-category').value;
    const price = parseFloat(document.getElementById('prod-price').value).toFixed(2);
    const stock = parseInt(document.getElementById('prod-stock').value);

    let stockStatus = `<span class="status-pill approved">In Stock (${stock})</span>`;
    if (stock === 0) {
        stockStatus = `<span class="status-pill rejected">Out of Stock (0)</span>`;
    } else if (stock <= 10) {
        stockStatus = `<span class="status-pill warning">Low Stock (${stock})</span>`;
    }

    const id = '#PRD-' + Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    
    const table = document.getElementById('product-table').querySelector('tbody');
    const tr = document.createElement('tr');
    tr.innerHTML = `
        <td>${id}</td>
        <td>${name}</td>
        <td>${category}</td>
        <td>$${price}</td>
        <td>${stockStatus}</td>
        <td>
            <button class="glass-btn" style="padding: 5px 10px; min-height: 0; margin: 0 5px 0 0; font-size: 0.8rem; width: auto; display: inline-block;">Edit</button>
            <button class="glass-btn" style="padding: 5px 10px; min-height: 0; margin: 0; font-size: 0.8rem; width: auto; display: inline-block; border-color: rgba(255,69,58,0.3); color: var(--accent-red);" onclick="this.closest('tr').remove()">Delete</button>
        </td>
    `;
    table.prepend(tr);
    e.target.reset();
};

// Initialize Sales Analytics Charts
function initSalesCharts() {
    clearCharts();

    // 1. Daily Sales
    const ctxDaily = document.getElementById('dailySalesChart').getContext('2d');
    const chartDaily = new Chart(ctxDaily, {
        type: 'line',
        data: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [{
                label: 'Sales ($)',
                data: [12400, 15300, 14200, 18500, 21000, 28000, 25500],
                borderColor: colors.green,
                backgroundColor: 'rgba(48, 209, 88, 0.2)',
                fill: true,
                tension: 0.4,
                borderWidth: 3,
                pointBackgroundColor: '#000'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: { grid: { color: colors.grid } },
                x: { grid: { display: false } }
            },
            plugins: { legend: { display: false } }
        }
    });

    // 2. Monthly Sales
    const ctxMonthly = document.getElementById('monthlySalesChart').getContext('2d');
    const chartMonthly = new Chart(ctxMonthly, {
        type: 'bar',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [{
                label: 'Sales ($K)',
                data: [120, 145, 130, 175, 210, 240],
                backgroundColor: colors.blue,
                borderRadius: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: { grid: { color: colors.grid } },
                x: { grid: { display: false } }
            },
            plugins: { legend: { display: false } }
        }
    });

    // 3. Category Sales
    const ctxCat = document.getElementById('salesCategoryChart').getContext('2d');
    const chartCat = new Chart(ctxCat, {
        type: 'doughnut',
        data: {
            labels: ['Electronics', 'Fashion', 'Home', 'Beauty'],
            datasets: [{
                data: [45, 25, 20, 10],
                backgroundColor: [colors.blue, colors.purple, colors.orange, colors.pink],
                borderWidth: 0,
                hoverOffset: 10
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { position: 'bottom', labels: { usePointStyle: true, padding: 15 } } },
            cutout: '70%'
        }
    });

    // 4. Region Sales
    const ctxRegion = document.getElementById('salesRegionChart').getContext('2d');
    const chartRegion = new Chart(ctxRegion, {
        type: 'bar',
        data: {
            labels: ['North America', 'Europe', 'Asia Pacific', 'Latin America'],
            datasets: [{
                label: 'Sales ($M)',
                data: [4.5, 3.2, 5.1, 1.8],
                backgroundColor: colors.orange,
                borderRadius: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: { grid: { color: colors.grid } },
                x: { grid: { display: false } }
            },
            plugins: { legend: { display: false } }
        }
    });

    // 5. Customer Sales
    const ctxCustomer = document.getElementById('customerSalesChart').getContext('2d');
    const chartCustomer = new Chart(ctxCustomer, {
        type: 'pie',
        data: {
            labels: ['New', 'Returning', 'VIP'],
            datasets: [{
                data: [35, 45, 20],
                backgroundColor: [colors.green, colors.blue, colors.purple],
                borderWidth: 0,
                hoverOffset: 10
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { position: 'bottom', labels: { usePointStyle: true, padding: 15 } } }
        }
    });

    chartInstances.push(chartDaily, chartMonthly, chartCat, chartRegion, chartCustomer);
}

// Initialize Advanced Inventory Charts
function initInventoryCharts() {
    clearCharts();

    const ctxFast = document.getElementById('fastMovingChart').getContext('2d');
    const chartFast = new Chart(ctxFast, {
        type: 'bar',
        data: {
            labels: ['AirPods Pro', 'MacBook Air', 'Owala Bottle', 'PS5 Controller'],
            datasets: [{
                label: 'Units Sold (Last 7 Days)',
                data: [450, 320, 290, 210],
                backgroundColor: 'rgba(255, 159, 10, 0.8)', // Orange
                borderRadius: 4
            }]
        },
        options: {
            indexAxis: 'y', // horizontal bar
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                x: { grid: { color: colors.grid } },
                y: { grid: { display: false } }
            },
            plugins: { legend: { display: false } }
        }
    });

    chartInstances.push(chartFast);
}

// Initialize Forecasting Charts
function initForecastingCharts() {
    clearCharts();

    const ctxForecast = document.getElementById('forecastChart').getContext('2d');
    const chartForecast = new Chart(ctxForecast, {
        type: 'line',
        data: {
            labels: ['Q1', 'Q2', 'Q3', 'Q4 (Current)', 'Q1 (Next Year)', 'Q2 (Next Year)'],
            datasets: [
                {
                    label: 'Historical Revenue ($M)',
                    data: [2.1, 2.4, 2.2, 2.8, null, null],
                    borderColor: colors.blue,
                    backgroundColor: 'rgba(10, 132, 255, 0.2)',
                    fill: true,
                    tension: 0.4,
                    borderWidth: 3,
                    pointBackgroundColor: '#000'
                },
                {
                    label: 'Predicted Revenue ($M)',
                    data: [null, null, null, 2.8, 3.1, 3.8],
                    borderColor: colors.green,
                    borderDash: [5, 5],
                    backgroundColor: 'transparent',
                    tension: 0.4,
                    borderWidth: 3,
                    pointBackgroundColor: colors.green
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: { grid: { color: colors.grid } },
                x: { grid: { display: false } }
            },
            plugins: {
                legend: { position: 'top', labels: { usePointStyle: true } }
            }
        }
    });

    chartInstances.push(chartForecast);
}

// Spatial Navigation Logic
document.addEventListener('DOMContentLoaded', () => {
    const userRole = localStorage.getItem('userRole') || 'Admin';
    
    // Update User Role Chip
    const roleDisplay = document.getElementById('user-role-display');
    if (roleDisplay) roleDisplay.textContent = userRole;

    const navBtns = document.querySelectorAll('.nav-btn');
    const views = document.querySelectorAll('.view');
    const pageSubtitle = document.getElementById('page-subtitle');

    const contentMap = {
        'banking': {
            subtitle: 'Banking Credit Risk Analytics',
            init: initBankingCharts
        },
        'retail': {
            subtitle: 'Retail Store Performance',
            init: initRetailCharts
        },
        'customers': {
            subtitle: 'Customer Management & Profiles',
            init: initCustomerCharts
        },
        'applications': {
            subtitle: 'AI Loan Application Predictor',
            init: () => {} // No canvas charts needed
        },
        'risk': {
            subtitle: 'Enterprise Risk & Default Analytics',
            init: initRiskCharts
        },
        'reports': {
            subtitle: 'Export Analytics & Reporting',
            init: () => {}
        },
        'products': {
            subtitle: 'Product Inventory Management',
            init: () => {}
        },
        'sales': {
            subtitle: 'Global Sales Performance Analytics',
            init: initSalesCharts
        },
        'inventory': {
            subtitle: 'Advanced Stock Intelligence',
            init: initInventoryCharts
        },
        'forecasting': {
            subtitle: 'AI-Powered Business Forecasting',
            init: initForecastingCharts
        },
        'admin': {
            subtitle: 'System Administration & AI Management',
            init: () => {}
        }
    };

    // Role Filtering
    navBtns.forEach(btn => {
        const target = btn.getAttribute('data-target');
        if (userRole === 'Credit Officer' && (target !== 'banking' && target !== 'customers' && target !== 'applications' && target !== 'risk' && target !== 'reports')) btn.style.display = 'none';
        if (userRole === 'Branch Manager' && (target !== 'retail' && target !== 'customers' && target !== 'reports' && target !== 'products' && target !== 'sales' && target !== 'inventory' && target !== 'forecasting')) btn.style.display = 'none';
        if (userRole !== 'Admin' && target === 'admin') btn.style.display = 'none';
    });

    // Initial Load
    if (userRole === 'Branch Manager') {
        navBtns.forEach(b => b.classList.remove('active'));
        const retailBtn = document.querySelector('[data-target="retail"]');
        if (retailBtn) retailBtn.classList.add('active');
        
        pageSubtitle.textContent = contentMap['retail'].subtitle;
        
        views.forEach(v => { v.classList.add('hidden'); v.classList.remove('active'); });
        const retailView = document.getElementById('retail');
        retailView.classList.remove('hidden');
        setTimeout(() => { retailView.classList.add('active'); initRetailCharts(); }, 50);
    } else {
        initBankingCharts();
    }

    // Dock Navigation Events
    navBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            navBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const target = btn.getAttribute('data-target');
            pageSubtitle.textContent = contentMap[target].subtitle;

            views.forEach(v => {
                v.classList.remove('active');
                setTimeout(() => v.classList.add('hidden'), 500); // Wait for fade out
            });

            const activeView = document.getElementById(target);
            setTimeout(() => {
                activeView.classList.remove('hidden');
                setTimeout(() => {
                    activeView.classList.add('active');
                    contentMap[target].init();
                }, 50);
            }, 500);
        });
    });
});
