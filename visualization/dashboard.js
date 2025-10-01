// Dashboard Data Visualization Script

// Transaction Volume Chart
const ctxTransaction = document.getElementById('transactionChart').getContext('2d');
const transactionChart = new Chart(ctxTransaction, {
    type: 'line',
    data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'],
        datasets: [{
            label: 'Total Transactions',
            data: [856, 1245, 1534, 1823, 2156, 2489, 2834, 3156, 3487, 3856],
            borderColor: '#667eea',
            backgroundColor: 'rgba(102, 126, 234, 0.1)',
            tension: 0.4,
            fill: true
        }]
    },
    options: {
        responsive: true,
        plugins: {
            legend: {
                display: true,
                position: 'top',
            },
            tooltip: {
                mode: 'index',
                intersect: false,
            }
        },
        scales: {
            y: {
                beginAtZero: true
            }
        }
    }
});

// Access Grants Chart
const ctxAccess = document.getElementById('accessChart').getContext('2d');
const accessChart = new Chart(ctxAccess, {
    type: 'doughnut',
    data: {
        labels: ['Active Grants', 'Expired', 'Revoked', 'Emergency Access'],
        datasets: [{
            data: [456, 123, 67, 34],
            backgroundColor: [
                '#667eea',
                '#f093fb',
                '#ffd3a5',
                '#fd868c'
            ],
            borderWidth: 2,
            borderColor: '#fff'
        }]
    },
    options: {
        responsive: true,
        plugins: {
            legend: {
                position: 'bottom',
            }
        }
    }
});

// Record Types Chart
const ctxRecordType = document.getElementById('recordTypeChart').getContext('2d');
const recordTypeChart = new Chart(ctxRecordType, {
    type: 'bar',
    data: {
        labels: ['Diagnosis', 'Prescription', 'Lab Results', 'Imaging', 'Consultation', 'Surgery'],
        datasets: [{
            label: 'Number of Records',
            data: [2345, 1876, 1543, 987, 1234, 407],
            backgroundColor: [
                '#667eea',
                '#764ba2',
                '#f093fb',
                '#4facfe',
                '#00f2fe',
                '#43e97b'
            ],
            borderRadius: 8
        }]
    },
    options: {
        responsive: true,
        plugins: {
            legend: {
                display: false
            }
        },
        scales: {
            y: {
                beginAtZero: true
            }
        }
    }
});

// Consensus Performance Chart
const ctxConsensus = document.getElementById('consensusChart').getContext('2d');
const consensusChart = new Chart(ctxConsensus, {
    type: 'line',
    data: {
        labels: Array.from({length: 20}, (_, i) => `Block ${i + 1}`),
        datasets: [
            {
                label: 'Block Time (ms)',
                data: [245, 238, 251, 242, 239, 247, 244, 240, 248, 243, 241, 246, 239, 245, 242, 240, 247, 244, 241, 243],
                borderColor: '#667eea',
                backgroundColor: 'rgba(102, 126, 234, 0.1)',
                yAxisID: 'y',
                tension: 0.4
            },
            {
                label: 'Validators',
                data: [7, 7, 8, 8, 7, 8, 8, 9, 9, 8, 8, 9, 9, 8, 8, 9, 9, 8, 8, 9],
                borderColor: '#f093fb',
                backgroundColor: 'rgba(240, 147, 251, 0.1)',
                yAxisID: 'y1',
                tension: 0.4
            }
        ]
    },
    options: {
        responsive: true,
        interaction: {
            mode: 'index',
            intersect: false,
        },
        plugins: {
            legend: {
                position: 'top',
            }
        },
        scales: {
            y: {
                type: 'linear',
                display: true,
                position: 'left',
                title: {
                    display: true,
                    text: 'Block Time (ms)'
                }
            },
            y1: {
                type: 'linear',
                display: true,
                position: 'right',
                title: {
                    display: true,
                    text: 'Number of Validators'
                },
                grid: {
                    drawOnChartArea: false,
                }
            }
        }
    }
});

// Recent Transactions
const recentTransactions = [
    { hash: '0x7f3a...b42c', type: 'Access Grant', patient: '0x1234...5678', time: '2 mins ago' },
    { hash: '0x9e2c...d87a', type: 'Medical Record', patient: '0x8765...4321', time: '5 mins ago' },
    { hash: '0x4b5f...c923', type: 'Consent', patient: '0x2468...1357', time: '8 mins ago' },
    { hash: '0x1a8d...e456', type: 'Access Revoke', patient: '0x9876...5432', time: '12 mins ago' },
    { hash: '0x6c3e...f789', type: 'Medical Record', patient: '0x3691...8520', time: '15 mins ago' },
    { hash: '0x2d9b...a147', type: 'Access Grant', patient: '0x7531...9642', time: '18 mins ago' },
    { hash: '0x5e7a...b258', type: 'Consent', patient: '0x1593...7532', time: '22 mins ago' },
    { hash: '0x8f4c...d369', type: 'Medical Record', patient: '0x9517...5364', time: '25 mins ago' }
];

const transactionList = document.getElementById('recentTransactions');
recentTransactions.forEach(tx => {
    const txType = tx.type.toLowerCase().replace(' ', '-');
    const txClass = txType.includes('access') ? 'tx-access' : 
                    txType.includes('record') ? 'tx-record' : 'tx-consent';
    
    const item = document.createElement('div');
    item.className = 'transaction-item';
    item.innerHTML = `
        <div>
            <span class="tx-type ${txClass}">${tx.type}</span>
            <div style="font-size: 0.85em; color: #666; margin-top: 5px;">
                ${tx.hash} → Patient: ${tx.patient}
            </div>
        </div>
        <div style="color: #999; font-size: 0.9em;">${tx.time}</div>
    `;
    transactionList.appendChild(item);
});

// Network Graph Visualization using D3.js
const width = document.getElementById('networkGraph').clientWidth;
const height = 500;

const svg = d3.select('#networkGraph')
    .append('svg')
    .attr('width', width)
    .attr('height', height);

// Sample network data
const nodes = [
    // Patients
    { id: 'patient1', type: 'patient', label: 'Patient 1' },
    { id: 'patient2', type: 'patient', label: 'Patient 2' },
    { id: 'patient3', type: 'patient', label: 'Patient 3' },
    { id: 'patient4', type: 'patient', label: 'Patient 4' },
    // Providers
    { id: 'provider1', type: 'provider', label: 'Dr. Smith' },
    { id: 'provider2', type: 'provider', label: 'Dr. Johnson' },
    { id: 'provider3', type: 'provider', label: 'Lab Tech' },
    // Records
    { id: 'record1', type: 'record', label: 'Record #001' },
    { id: 'record2', type: 'record', label: 'Record #002' },
    { id: 'record3', type: 'record', label: 'Record #003' },
    { id: 'record4', type: 'record', label: 'Record #004' },
    { id: 'record5', type: 'record', label: 'Record #005' }
];

const links = [
    { source: 'patient1', target: 'record1' },
    { source: 'patient1', target: 'record2' },
    { source: 'patient2', target: 'record3' },
    { source: 'patient3', target: 'record4' },
    { source: 'patient4', target: 'record5' },
    { source: 'provider1', target: 'record1' },
    { source: 'provider1', target: 'record3' },
    { source: 'provider2', target: 'record2' },
    { source: 'provider2', target: 'record4' },
    { source: 'provider3', target: 'record5' },
    { source: 'patient1', target: 'provider1' },
    { source: 'patient2', target: 'provider1' },
    { source: 'patient3', target: 'provider2' },
    { source: 'patient4', target: 'provider2' }
];

const simulation = d3.forceSimulation(nodes)
    .force('link', d3.forceLink(links).id(d => d.id).distance(100))
    .force('charge', d3.forceManyBody().strength(-300))
    .force('center', d3.forceCenter(width / 2, height / 2));

const link = svg.append('g')
    .selectAll('line')
    .data(links)
    .enter().append('line')
    .attr('stroke', '#999')
    .attr('stroke-opacity', 0.6)
    .attr('stroke-width', 2);

const node = svg.append('g')
    .selectAll('circle')
    .data(nodes)
    .enter().append('circle')
    .attr('r', d => d.type === 'patient' ? 12 : d.type === 'provider' ? 10 : 8)
    .attr('fill', d => {
        if (d.type === 'patient') return '#667eea';
        if (d.type === 'provider') return '#f093fb';
        return '#4facfe';
    })
    .call(d3.drag()
        .on('start', dragstarted)
        .on('drag', dragged)
        .on('end', dragended));

const labels = svg.append('g')
    .selectAll('text')
    .data(nodes)
    .enter().append('text')
    .text(d => d.label)
    .attr('font-size', 10)
    .attr('dx', 15)
    .attr('dy', 4);

simulation.on('tick', () => {
    link
        .attr('x1', d => d.source.x)
        .attr('y1', d => d.source.y)
        .attr('x2', d => d.target.x)
        .attr('y2', d => d.target.y);

    node
        .attr('cx', d => d.x)
        .attr('cy', d => d.y);

    labels
        .attr('x', d => d.x)
        .attr('y', d => d.y);
});

function dragstarted(event, d) {
    if (!event.active) simulation.alphaTarget(0.3).restart();
    d.fx = d.x;
    d.fy = d.y;
}

function dragged(event, d) {
    d.fx = event.x;
    d.fy = event.y;
}

function dragended(event, d) {
    if (!event.active) simulation.alphaTarget(0);
    d.fx = null;
    d.fy = null;
}

// Update stats periodically (simulated)
setInterval(() => {
    const currentPatients = parseInt(document.getElementById('totalPatients').textContent.replace(',', ''));
    const currentRecords = parseInt(document.getElementById('totalRecords').textContent.replace(',', ''));
    const currentTransactions = parseInt(document.getElementById('totalTransactions').textContent.replace(',', ''));
    
    document.getElementById('totalPatients').textContent = (currentPatients + Math.floor(Math.random() * 3)).toLocaleString();
    document.getElementById('totalRecords').textContent = (currentRecords + Math.floor(Math.random() * 5)).toLocaleString();
    document.getElementById('totalTransactions').textContent = (currentTransactions + Math.floor(Math.random() * 10)).toLocaleString();
}, 5000);
