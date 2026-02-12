// ==========================================
// KAYSAR: Dashboard Statistics
// ==========================================

document.addEventListener('DOMContentLoaded', async () => {
    await loadDashboard();
});

async function loadDashboard() {
    try {
        // Fetch user profile
        const profileRes = await fetch(`${API_URL}/users/profile`, {
            headers: getHeaders()
        });
        
        if (profileRes.ok) {
            const profileData = await profileRes.json();
            document.getElementById('username').textContent = profileData.data.username;
        }
        
        // Fetch dashboard stats
        const statsRes = await fetch(`${API_URL}/dashboard`, {
            headers: getHeaders()
        });
        
        if (statsRes.ok) {
            const statsData = await statsRes.json();
            const stats = statsData.data;
            
            // Update stats cards
            document.getElementById('totalTasks').textContent = stats.totalTasks || 0;
            document.getElementById('completedTasks').textContent = stats.completedTasks || 0;
            document.getElementById('todoTasks').textContent = stats.todoTasks || 0;
            document.getElementById('inProgressTasks').textContent = stats.inProgressTasks || 0;
        }
        
    } catch (error) {
        console.error('Error loading dashboard:', error);
    }
}
