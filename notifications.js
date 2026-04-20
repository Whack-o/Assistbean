// Register the Service Worker on page load
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js');
}

/**
 * Function 1: Requesting Permission
 * Safely handles the prompt and returns true/false
 */
async function requestNotificationPermission() {
    if (!("Notification" in window)) {
        console.error("This browser does not support notifications.");
        return false;
    }

    let permission = Notification.permission;

    if (permission === 'default') {
        permission = await Notification.requestPermission();
    }

    return permission === 'granted';
}

/**
 * Function 2: Sending the Notification
 * Triggers a notification through the Service Worker
 */
async function sendNotification(title, message) {
    const isAllowed = await requestNotificationPermission();
    
    if (!isAllowed) {
        console.warn("User blocked notifications or hasn't granted permission.");
        return;
    }

    const registration = await navigator.serviceWorker.ready;
    
    const options = {
        body: message,
        //icon: 'https://via.placeholder.com/128', // Path to an icon
        //badge: 'https://via.placeholder.com/128', // Small icon for mobile status bars
        tag: 'reengagement-note', // Prevents spamming (replaces old notifications)
        renotify: true
    };

    registration.showNotification(title, options);
}