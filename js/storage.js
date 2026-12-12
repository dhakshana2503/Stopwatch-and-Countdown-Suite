
// Timer Suite - Local Storage

const TimerStorage = {

    // Save settings
    save: function(key, data) {
        try {
            localStorage.setItem(key, JSON.stringify(data));
        } catch (error) {
            console.error("Unable to save settings:", error);
        }
    },

    // Load settings
    load: function(key) {
        try {
            const data = localStorage.getItem(key);
            return data ? JSON.parse(data) : null;
        } catch (error) {
            console.error("Unable to load settings:", error);
            return null;
        }
    },

    // Remove settings
    remove: function(key) {
        localStorage.removeItem(key);
    }

};
