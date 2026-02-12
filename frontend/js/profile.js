// ==========================================
// CHINGIZ: User Profile Management
// SULTAN: User Preferences
// ==========================================

document.addEventListener('DOMContentLoaded', async () => {
    await loadProfile();
    await loadPreferences();
    
    // Preferences form handler
    const preferencesForm = document.getElementById('preferencesForm');
    if (preferencesForm) {
        preferencesForm.addEventListener('submit', savePreferences);
    }
});

// CHINGIZ: Load user profile
async function loadProfile() {
    try {
        const response = await fetch(`${API_URL}/users/profile`, {
            headers: getHeaders()
        });
        
        if (response.ok) {
            const data = await response.json();
            const user = data.data;
            
            document.getElementById('username').textContent = user.username;
            document.getElementById('email').textContent = user.email;
            document.getElementById('role').textContent = user.role;
            document.getElementById('createdAt').textContent = new Date(user.createdAt).toLocaleDateString();
        }
    } catch (error) {
        console.error('Error loading profile:', error);
    }
}

// SULTAN: Load user preferences
async function loadPreferences() {
    try {
        const response = await fetch(`${API_URL}/preferences`, {
            headers: getHeaders()
        });
        
        if (response.ok) {
            const data = await response.json();
            const prefs = data.data;
            
            document.getElementById('emailNotifications').checked = prefs.emailNotifications;
            document.getElementById('theme').value = prefs.theme || 'light';
            document.getElementById('language').value = prefs.language || 'en';
        }
    } catch (error) {
        console.error('Error loading preferences:', error);
    }
}

// SULTAN: Save preferences
async function savePreferences(e) {
    e.preventDefault();
    
    const preferences = {
        emailNotifications: document.getElementById('emailNotifications').checked,
        theme: document.getElementById('theme').value,
        language: document.getElementById('language').value
    };
    
    try {
        const response = await fetch(`${API_URL}/preferences`, {
            method: 'PUT',
            headers: getHeaders(),
            body: JSON.stringify(preferences)
        });
        
        if (response.ok) {
            showMessage('message', 'Preferences saved successfully!', 'success');
        } else {
            const data = await response.json();
            showMessage('message', data.message || 'Failed to save preferences', 'error');
        }
    } catch (error) {
        showMessage('message', 'Network error. Please try again.', 'error');
    }
}
