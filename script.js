/* 
 * EcoBin - Smart Waste Management System
 * Logic & Data Handling
 */

// --- Mock Data ---
const MOCK_BINS = [
    { id: '101', location: 'Central Park', type: 'Organic', fill: 85, status: 'Critical', lastUpdated: '10 mins ago' },
    { id: '102', location: 'Main Street', type: 'Recyclable', fill: 45, status: 'OK', lastUpdated: '1 hour ago' },
    { id: '103', location: 'City Station', type: 'Hazardous', fill: 92, status: 'Critical', lastUpdated: '5 mins ago' },
    { id: '104', location: 'Market Place', type: 'Organic', fill: 20, status: 'OK', lastUpdated: '2 hours ago' },
    { id: '105', location: 'Mall Entrance', type: 'Recyclable', fill: 60, status: 'Warning', lastUpdated: '30 mins ago' },
    { id: '106', location: 'School Zone', type: 'Organic', fill: 10, status: 'OK', lastUpdated: '4 hours ago' },
];

const MOCK_STATS = {
    totalBins: 12,
    fullBins: 3,
    avgLevel: 65,
    activeAlerts: 5
};

// --- State Management ---
let currentState = {
    view: 'landing', // landing, login, register, dashboard
    user: null
};

// --- Navigation & Routing ---
function navigateTo(viewId) {
    // Hide all views
    document.querySelectorAll('.view').forEach(el => {
        el.classList.add('hidden');
        el.classList.remove('active');
    });

    // Show target view
    const targetView = document.getElementById(`${viewId}-view`);
    if (targetView) {
        targetView.classList.remove('hidden');
        targetView.classList.add('active');
    }

    // Navbar Visibility Logic
    const navbar = document.querySelector('.navbar');
    // If going to dashboard or bin-detail, hide the public navbar
    if (viewId === 'dashboard' || viewId === 'bin-detail') {
        navbar.classList.add('hidden-nav');
    } else {
        navbar.classList.remove('hidden-nav');
    }

    // specific View Logic
    if (viewId === 'dashboard') {
        // Default to overview if just entering dashboard
        if (!currentState.dashboardSection) {
            showDashboardSection('overview');
        } else {
            showDashboardSection(currentState.dashboardSection);
        }
    }

    // Scroll to top
    window.scrollTo(0, 0);

    // Close mobile menu if open
    const navLinks = document.getElementById('nav-links');
    if (navLinks.classList.contains('active')) {
        navLinks.classList.remove('active');
    }
}

function showDashboardSection(sectionId) {
    currentState.dashboardSection = sectionId;

    // 1. Update Sidebar Active State
    document.querySelectorAll('.sidebar-menu li').forEach(li => {
        li.classList.remove('active');
    });
    // Find the link that calls this section and make its parent li active
    const activeLink = document.querySelector(`.sidebar-menu a[onclick*="'${sectionId}'"]`);
    if (activeLink) {
        activeLink.parentElement.classList.add('active');
    }

    // 2. Hide all dashboard sections
    const sections = ['dash-overview', 'dash-bins', 'dash-analytics', 'dash-settings'];
    sections.forEach(id => {
        document.getElementById(id).classList.add('hidden');
    });

    // 3. Show selected section
    const target = document.getElementById(`dash-${sectionId}`);
    if (target) {
        target.classList.remove('hidden');
    }

    // 4. Update Header Title
    const titles = {
        'overview': 'Overview',
        'bins': 'Bin Status',
        'analytics': 'Analytics',
        'settings': 'Settings'
    };
    document.getElementById('page-title').innerText = titles[sectionId] || 'Dashboard';

    // 5. Render specific data if needed
    if (sectionId === 'overview') renderDashboard();
    if (sectionId === 'bins') renderAllBinsTable();

    // Close sidebar on mobile after navigation
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('dashboard-overlay');
    if (sidebar && overlay && sidebar.classList.contains('active')) {
        sidebar.classList.remove('active');
        overlay.style.display = 'none';
    }
}

function scrollToSection(sectionId) {
    navigateTo('landing');
    setTimeout(() => {
        const section = document.getElementById(sectionId);
        if (section) {
            section.scrollIntoView({ behavior: 'smooth' });
        }
    }, 100);
}

// --- Mobile Menu ---
function toggleMobileMenu() {
    const navLinks = document.getElementById('nav-links');
    navLinks.classList.toggle('active');
}

function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('dashboard-overlay');
    if (sidebar && overlay) {
        sidebar.classList.toggle('active');
        if (sidebar.classList.contains('active')) {
            overlay.style.display = 'block';
        } else {
            overlay.style.display = 'none';
        }
    }
}

// --- Authentication ---
// --- Authentication ---
// --- Authentication ---
function handleLogin(e) {
    e.preventDefault();
    const email = e.target.querySelector('input[type="email"]').value;
    const password = e.target.querySelector('input[type="password"]').value;

    if (!email || !password) {
        alert("Please enter both email and password.");
        return;
    }

    // Get users from LocalStorage
    const users = JSON.parse(localStorage.getItem('ecoBinUsers')) || [];
    const validUser = users.find(u => u.email === email && u.password === password);

    if (validUser) {
        // Login Success
        currentState.user = validUser;
        // Save session
        localStorage.setItem('ecoBinSession', JSON.stringify(validUser));

        // Update UI
        // You might want to update the profile name in the simplified dashboard if needed
        // document.querySelector('.user-profile span').innerText = validUser.name; 

        navigateTo('dashboard');
    } else {
        alert("Invalid Email or Password! Please register if you don't have an account.");
    }
}

function handleRegister(e) {
    e.preventDefault();
    const name = e.target.querySelector('input[type="text"]').value;
    const email = e.target.querySelector('input[type="email"]').value;
    const password = e.target.querySelector('input[type="password"]').value;

    if (!name || !email || !password) {
        alert("All fields are required!");
        return;
    }

    // Check if user already exists
    const users = JSON.parse(localStorage.getItem('ecoBinUsers')) || [];
    if (users.find(u => u.email === email)) {
        alert("User already exists with this email!");
        return;
    }

    // Register User
    const newUser = { name, email, password, role: 'user' };
    users.push(newUser);
    localStorage.setItem('ecoBinUsers', JSON.stringify(users));

    alert("Registration successful! Please login.");
    navigateTo('login');
}



// --- Dashboard Logic ---
function renderDashboard() {
    // 1. Render Stats
    document.getElementById('total-bins').innerText = MOCK_STATS.totalBins;
    document.getElementById('full-bins').innerText = MOCK_STATS.fullBins;
    document.getElementById('avg-level').innerText = MOCK_STATS.avgLevel + '%';
    document.getElementById('active-alerts').innerText = MOCK_STATS.activeAlerts;

    // 2. Render Table (Overview only shows top 5 or so, but let's show all for now)
    const tableBody = document.getElementById('bin-table-body');
    if (tableBody) {
        tableBody.innerHTML = '';
        MOCK_BINS.forEach(bin => {
            const row = createBinRow(bin);
            tableBody.appendChild(row);
        });
    }
}

function renderAllBinsTable() {
    const tableBody = document.getElementById('all-bins-table-body');
    if (tableBody) {
        tableBody.innerHTML = '';
        MOCK_BINS.forEach(bin => {
            // Reusing the same row creator, but maybe simplified for the All Bins view if needed
            const row = document.createElement('tr');

            let statusClass = 'status-ok';
            if (bin.status === 'Warning') statusClass = 'status-warning';
            if (bin.status === 'Critical') statusClass = 'status-critical';

            row.innerHTML = `
                <td>#${bin.id}</td>
                <td>${bin.location}</td>
                <td>${bin.type}</td>
                <td>
                    <div style="display: flex; align-items: center; gap: 10px;">
                        <div style="flex: 1; height: 8px; background: #e5e7eb; border-radius: 4px; overflow: hidden;">
                            <div style="width: ${bin.fill}%; height: 100%; background: ${getFillColor(bin.fill)};"></div>
                        </div>
                        <span>${bin.fill}%</span>
                    </div>
                </td>
                <td><span class="status-badge ${statusClass}">${bin.status}</span></td>
                <td>
                    <button class="btn btn-sm btn-outline" onclick="showBinDetails('${bin.id}')">View</button>
                </td>
            `;
            tableBody.appendChild(row);
        });
    }
}

function createBinRow(bin) {
    const row = document.createElement('tr');

    let statusClass = 'status-ok';
    if (bin.status === 'Warning') statusClass = 'status-warning';
    if (bin.status === 'Critical') statusClass = 'status-critical';

    row.innerHTML = `
        <td>#${bin.id}</td>
        <td>${bin.location}</td>
        <td>${bin.type}</td>
        <td>
            <div style="display: flex; align-items: center; gap: 10px;">
                <div style="flex: 1; height: 8px; background: #e5e7eb; border-radius: 4px; overflow: hidden;">
                    <div style="width: ${bin.fill}%; height: 100%; background: ${getFillColor(bin.fill)};"></div>
                </div>
                <span>${bin.fill}%</span>
            </div>
        </td>
        <td><span class="status-badge ${statusClass}">${bin.status}</span></td>
        <td>${bin.lastUpdated}</td>
        <td>
            <button class="btn btn-sm btn-outline" onclick="showBinDetails('${bin.id}')">View</button>
        </td>
    `;
    return row;
}

function getFillColor(percentage) {
    if (percentage < 50) return '#10B981'; // Green
    if (percentage < 80) return '#F59E0B'; // Orange
    return '#EF4444'; // Red
}

function refreshData() {
    // Simulate fetching new data
    const refreshBtn = document.querySelector('.fa-sync-alt');
    if (refreshBtn) refreshBtn.classList.add('fa-spin');

    setTimeout(() => {
        if (refreshBtn) refreshBtn.classList.remove('fa-spin');
        // Randomize mock data slightly for effect
        MOCK_STATS.avgLevel = Math.floor(Math.random() * (70 - 60) + 60);
        renderDashboard();
    }, 1000);
}

// --- Bin Details Logic ---
function showBinDetails(binId) {
    const bin = MOCK_BINS.find(b => b.id === binId);
    if (!bin) return;

    // Populate Details
    document.getElementById('detail-bin-id').innerText = `Bin #${bin.id} Details`;
    document.getElementById('detail-location').innerText = bin.location;
    document.getElementById('detail-type').innerText = bin.type;
    document.getElementById('detail-percent').innerText = `${bin.fill}%`;

    // Animate Gauge
    const gauge = document.getElementById('detail-gauge');
    gauge.style.height = `${bin.fill}%`;
    gauge.style.background = `linear-gradient(to top, ${getFillColor(bin.fill)}, ${adjustColor(getFillColor(bin.fill), 20)})`;

    navigateTo('bin-detail');
}

// Helper to lighten/darken color
function adjustColor(color, amount) {
    return color; // Simplified for now, can add complex hex logic if needed
}

// --- Input Simulation Logic ---
function simulateInput(type) {
    if (type === 'report') {
        const issue = prompt("Describe the issue (e.g., Overflowing, Damaged):", "Overflowing Bin");
        if (issue) {
            alert(`Issue Reported: "${issue}". A team has been notified.`);
            // Simulate updating stats
            MOCK_STATS.activeAlerts++;
            renderDashboard();
        }
    } else if (type === 'locate') {
        alert("Locating nearest bin...\n\nFound: Bin #102 (Main Street) is 200m away.");
    } else if (type === 'add') {
        const loc = prompt("Enter new bin location:", "New St.");
        if (loc) {
            alert(`New Bin added at "${loc}". System updating...`);
            MOCK_STATS.totalBins++;
            renderDashboard();
        }
    } else if (type === 'export') {
        alert("Generating PDF Report...\n\nReport downloaded successfully!");
    }
}

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    // Check for active session
    const session = JSON.parse(localStorage.getItem('ecoBinSession'));
    if (session) {
        currentState.user = session;
        // Optionally update UI with user name here if you want dynamic profile names
        navigateTo('dashboard');
    } else {
        navigateTo('landing');
    }
});

function logout() {
    currentState.user = null;
    localStorage.removeItem('ecoBinSession');
    navigateTo('landing');
}
