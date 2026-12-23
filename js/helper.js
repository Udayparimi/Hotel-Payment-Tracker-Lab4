// =============================
// Helper Functions for Reports and Analytics
// =============================

function getPaymentsFromStorage() {
    return JSON.parse(sessionStorage.getItem("payments")) || [];
}

function calculateTotalRevenue() {
    const payments = getPaymentsFromStorage();
    return payments.filter(p => p.status === "Paid").reduce((sum, p) => sum + Number(p.amount || 0), 0);
}

function calculatePaidCount() {
    const payments = getPaymentsFromStorage();
    return payments.filter(p => p.status === "Paid").length;
}

function calculatePendingCount() {
    const payments = getPaymentsFromStorage();
    return payments.filter(p => p.status === "Pending").length;
}

function calculateUniqueCustomers() {
    const payments = getPaymentsFromStorage();
    const uniqueCustomers = new Set(payments.map(p => p.customer));
    return uniqueCustomers.size;
}

function getMonthlyRevenue() {
    const payments = getPaymentsFromStorage();
    const monthlyData = {};
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    
    months.forEach(month => {
        monthlyData[month] = {
            revenue: 0,
            paid: 0,
            pending: 0
        };
    });

    payments.forEach(payment => {
        try {
            let monthName = null;
            
            if (payment.paymentDate) {
                const date = new Date(payment.paymentDate);
                const monthIndex = date.getMonth();
                monthName = months[monthIndex];
            }
            
            if (monthName && monthlyData[monthName]) {
                if (payment.status === "Paid") monthlyData[monthName].revenue += parseFloat(payment.amount || 0);
                if (payment.status === 'Paid') {
                    monthlyData[monthName].paid++;
                } else {
                    monthlyData[monthName].pending++;
                }
            }
        } catch (error) {
            console.log('Error processing payment date:', error);
        }
    });

    return monthlyData;
}

function getRecentPayments(limit = 10) {
    const payments = getPaymentsFromStorage();
    return payments.slice(-limit).reverse();
}

function formatCurrency(amount) {
    const num = parseFloat(amount || 0);
    if (num >= 100000) {
        return '₹' + (num / 100000).toFixed(1) + 'L';
    }
    return '₹' + num.toLocaleString('en-IN');
}

function formatCurrencyFull(amount) {
    const num = parseFloat(amount || 0);
    return '₹' + num.toLocaleString('en-IN');
}

function calculatePaymentPercentage(paid, total) {
    if (total === 0) return 0;
    return Math.round((paid / total) * 100);
}

function updateReportsPage() {
    try {
        const payments = getPaymentsFromStorage();
        const totalRevenue = calculateTotalRevenue();
        const paidCount = calculatePaidCount();
        const pendingCount = calculatePendingCount();
        const uniqueCustomers = calculateUniqueCustomers();
        const monthlyData = getMonthlyRevenue();
        const totalPayments = payments.length;
        const paidPercentage = calculatePaymentPercentage(paidCount, totalPayments);
        const pendingPercentage = 100 - paidPercentage;

        // Update summary cards
        const reportsRevenue = document.getElementById('reportsRevenue');
        if (reportsRevenue) reportsRevenue.textContent = formatCurrency(totalRevenue);

        const reportsCustomers = document.getElementById('reportsCustomers');
        if (reportsCustomers) reportsCustomers.textContent = uniqueCustomers;

        const reportsPaid = document.getElementById('reportsPaid');
        if (reportsPaid) reportsPaid.textContent = paidCount;

        const reportsPending = document.getElementById('reportsPending');
        if (reportsPending) reportsPending.textContent = pendingCount;

        // Update monthly revenue table
        const tbody = document.getElementById('reportsTableBody');
        if (tbody) {
            tbody.innerHTML = '';
            const monthEntries = Object.entries(monthlyData);
            monthEntries.forEach(([month, data]) => {
                if (data.revenue > 0 || data.paid > 0 || data.pending > 0) {
                    const row = document.createElement('tr');
                    row.className = 'border-t border-[#403327]';
                    row.innerHTML = `
                        <td class="p-5">${month}</td>
                        <td class="p-5">${formatCurrencyFull(data.revenue)}</td>
                        <td class="p-5">${data.paid}</td>
                        <td class="p-5">${data.pending}</td>
                    `;
                    tbody.appendChild(row);
                }
            });
        }

        // Update payment status progress bars
        const paidProgressReport = document.getElementById('paidProgressReport');
        const pendingProgressReport = document.getElementById('pendingProgressReport');
        const paidPercentageReport = document.getElementById('paidPercentageReport');
        const pendingPercentageReport = document.getElementById('pendingPercentageReport');

        if (paidProgressReport) paidProgressReport.style.width = `${paidPercentage}%`;
        if (pendingProgressReport) pendingProgressReport.style.width = `${pendingPercentage}%`;
        if (paidPercentageReport) paidPercentageReport.textContent = `${paidPercentage}%`;
        if (pendingPercentageReport) pendingPercentageReport.textContent = `${pendingPercentage}%`;
    } catch (error) {
        console.log('Error updating reports page:', error);
    }
}

function updateAnalyticsPage() {
    try {
        const payments = getPaymentsFromStorage();
        const totalRevenue = calculateTotalRevenue();
        const paidCount = calculatePaidCount();
        const pendingCount = calculatePendingCount();
        const uniqueCustomers = calculateUniqueCustomers();
        const monthlyData = getMonthlyRevenue();
        const recentPayments = getRecentPayments(10);

        // Update KPI cards
        const analyticsPaid = document.getElementById('analyticsPaid');
        if (analyticsPaid) analyticsPaid.textContent = paidCount;

        const analyticsPending = document.getElementById('analyticsPending');
        if (analyticsPending) analyticsPending.textContent = pendingCount;

        const analyticsRevenue = document.getElementById('analyticsRevenue');
        if (analyticsRevenue) analyticsRevenue.textContent = formatCurrency(totalRevenue);

        const analyticsCustomers = document.getElementById('analyticsCustomers');
        if (analyticsCustomers) analyticsCustomers.textContent = uniqueCustomers;

        // Update Monthly Revenue Chart
        const monthlyRevenueChart = document.getElementById('monthlyRevenueChart');
        if (monthlyRevenueChart) {
            monthlyRevenueChart.innerHTML = '';
            
            const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
            const monthlyRevenues = Object.entries(monthlyData);
            const maxRevenue = Math.max(...monthlyRevenues.map(([_, data]) => data.revenue), 1);
            
            monthlyRevenues.forEach(([monthFull, data], index) => {
                const percentage = (data.revenue / maxRevenue) * 100;
                const heightPx = Math.max(percentage / 100 * 256, 20);
                
                const monthShort = monthNames[new Date(`${monthFull} 1`).getMonth()];
                
                const barDiv = document.createElement('div');
                barDiv.className = 'flex flex-col items-center gap-3';
                barDiv.innerHTML = `
                    <div class="bg-[#C8A96A] w-10 rounded" style="height: ${heightPx}px;"></div>
                    <span>${monthShort}</span>
                `;
                monthlyRevenueChart.appendChild(barDiv);
            });
        }

        // Update Recent Activity
        const recentActivityContainer = document.getElementById('recentActivityContainer');
        if (recentActivityContainer) {
            recentActivityContainer.innerHTML = '';
            
            if (recentPayments.length === 0) {
                const emptyDiv = document.createElement('div');
                emptyDiv.textContent = 'No recent activity';
                recentActivityContainer.appendChild(emptyDiv);
            } else {
                recentPayments.forEach(payment => {
                    const statusColor = payment.status === 'Paid' ? 'text-green-400' : 'text-yellow-400';
                    const activityItem = document.createElement('div');
                    activityItem.className = 'flex justify-between border-b border-[#403327] pb-4';
                    activityItem.innerHTML = `
                        <span>Payment recorded</span>
                        <span class="${statusColor}">${formatCurrencyFull(payment.amount)}</span>
                    `;
                    recentActivityContainer.appendChild(activityItem);
                });
            }
        }
    } catch (error) {
        console.log('Error updating analytics page:', error);
    }
}

// Listen for payment updates
document.addEventListener('paymentsUpdated', () => {
    if (window.location.pathname.includes('reports')) {
        updateReportsPage();
    }
    if (window.location.pathname.includes('analytics')) {
        updateAnalyticsPage();
    }
});
