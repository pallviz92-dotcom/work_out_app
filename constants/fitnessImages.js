// Professional fitness photography from Unsplash - Female Athletes
// Free to use with attribution: https://unsplash.com/license

export const FITNESS_IMAGES = {
    // Hero/Featured images for workout cards - Female athletes
    hero: {
        abCrunches: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?w=800&q=80',
        yoga: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&q=80',
        meditation: 'https://images.unsplash.com/photo-1552196563-55cd4e45efb3?w=800&q=80',
        stretching: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&q=80',
        pushups: 'https://images.unsplash.com/photo-1550345332-09e3ac987658?w=800&q=80',
        squats: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=800&q=80',
        plank: 'https://images.unsplash.com/photo-1566241142559-40e1dab266c6?w=800&q=80',
        running: 'https://images.unsplash.com/photo-1594882645126-14020914d58d?w=800&q=80',
    },

    // Workout category images - Female focus
    categories: {
        core: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?w=600&q=80',
        legs: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=600&q=80',
        arms: 'https://images.unsplash.com/photo-1550345332-09e3ac987658?w=600&q=80',
        cardio: 'https://images.unsplash.com/photo-1594882645126-14020914d58d?w=600&q=80',
        flexibility: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&q=80',
        recovery: 'https://images.unsplash.com/photo-1552196563-55cd4e45efb3?w=600&q=80',
    },

    // Intensity level images - Female athletes
    intensity: {
        beginner: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&q=80',
        intermediate: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?w=600&q=80',
        advanced: 'https://images.unsplash.com/photo-1550345332-09e3ac987658?w=600&q=80',
        intense: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=600&q=80',
    },

    // Cool down / Rest day images
    rest: {
        meditation: 'https://images.unsplash.com/photo-1552196563-55cd4e45efb3?w=600&q=80',
        stretching: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&q=80',
        relaxation: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=600&q=80',
    },

    // Day-specific workout images - Female athletes (rotating through)
    dailyWorkouts: [
        'https://images.unsplash.com/photo-1518310383802-640c2de311b2?w=800&q=80', // Ab workout - woman
        'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&q=80', // Stretching - woman
        'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&q=80', // Yoga - woman
        'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=800&q=80', // Lower body - woman
        'https://images.unsplash.com/photo-1594882645126-14020914d58d?w=800&q=80', // Running - woman
        'https://images.unsplash.com/photo-1550345332-09e3ac987658?w=800&q=80',   // Strength - woman
        'https://images.unsplash.com/photo-1552196563-55cd4e45efb3?w=800&q=80',   // Meditation/Rest
    ],

    // Completion/Success screens
    success: {
        celebration: 'https://images.unsplash.com/photo-1552196563-55cd4e45efb3?w=600&q=80',
        achievement: 'https://images.unsplash.com/photo-1550345332-09e3ac987658?w=600&q=80',
    }
};

// Get image for a specific workout day
export const getWorkoutImage = (day) => {
    const index = (day - 1) % FITNESS_IMAGES.dailyWorkouts.length;
    return FITNESS_IMAGES.dailyWorkouts[index];
};

// Get image based on workout intensity
export const getIntensityImage = (intensity) => {
    const key = intensity?.toLowerCase().replace(' ', '');
    return FITNESS_IMAGES.intensity[key] || FITNESS_IMAGES.hero.yoga;
};

// Get category image
export const getCategoryImage = (targetMuscle) => {
    const muscle = targetMuscle?.toLowerCase();
    if (muscle?.includes('core') || muscle?.includes('abs')) {
        return FITNESS_IMAGES.categories.core;
    }
    if (muscle?.includes('leg') || muscle?.includes('glute')) {
        return FITNESS_IMAGES.categories.legs;
    }
    if (muscle?.includes('arm') || muscle?.includes('chest')) {
        return FITNESS_IMAGES.categories.arms;
    }
    if (muscle?.includes('cardio')) {
        return FITNESS_IMAGES.categories.cardio;
    }
    return FITNESS_IMAGES.categories.flexibility;
};
