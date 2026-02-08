// 30-Day Belly Fat Loss Workout Program
// Progressive intensity from beginner to intense

export const WORKOUT_PLAN = [
    // WEEK 1 - FOUNDATION (Days 1-7)
    {
        day: 1,
        title: "Foundation Start",
        week: 1,
        intensity: "Beginner",
        duration: 20,
        isRestDay: false,
        description: "Ease into your fitness journey with basic movements to build endurance.",
        exercises: [
            { id: "w1d1e1", name: "Marching in Place", sets: 3, reps: "30 sec", rest: 30, targetMuscles: ["Core", "Legs"], instructions: "Stand tall, lift knees alternately to hip height while swinging opposite arms. Keep core engaged throughout." },
            { id: "w1d1e2", name: "Wall Push-ups", sets: 3, reps: 10, rest: 30, targetMuscles: ["Chest", "Core", "Arms"], instructions: "Stand arm's length from wall, place hands shoulder-width apart. Lower chest toward wall, push back. Keep body straight." },
            { id: "w1d1e3", name: "Basic Plank Hold", sets: 3, reps: "15 sec", rest: 45, targetMuscles: ["Core", "Shoulders"], instructions: "Forearms on ground, body straight from head to heels. Squeeze glutes and engage core. Don't let hips sag." },
            { id: "w1d1e4", name: "Bodyweight Squats", sets: 3, reps: 10, rest: 30, targetMuscles: ["Legs", "Glutes", "Core"], instructions: "Feet shoulder-width apart, lower hips back and down as if sitting. Keep chest up, knees over toes." },
            { id: "w1d1e5", name: "Standing Side Crunches", sets: 2, reps: 10, rest: 30, targetMuscles: ["Obliques"], instructions: "Stand with hands behind head. Lift knee to side while bringing elbow down to meet it. Alternate sides." }
        ]
    },
    {
        day: 2,
        title: "Core Awakening",
        week: 1,
        intensity: "Beginner",
        duration: 20,
        isRestDay: false,
        description: "Wake up your core muscles with targeted belly-fat burning exercises.",
        exercises: [
            { id: "w1d2e1", name: "Dead Bug", sets: 3, reps: 8, rest: 30, targetMuscles: ["Core", "Lower Back"], instructions: "Lie on back, arms up, knees at 90°. Lower opposite arm and leg slowly, keeping lower back pressed to floor." },
            { id: "w1d2e2", name: "Bird Dog", sets: 3, reps: 8, rest: 30, targetMuscles: ["Core", "Back", "Glutes"], instructions: "On hands and knees, extend opposite arm and leg parallel to floor. Hold 2 seconds, return. Keep hips level." },
            { id: "w1d2e3", name: "Glute Bridges", sets: 3, reps: 12, rest: 30, targetMuscles: ["Glutes", "Core", "Hamstrings"], instructions: "Lie on back, knees bent, feet flat. Push hips up squeezing glutes. Hold at top, lower with control." },
            { id: "w1d2e4", name: "Knee Tucks (Seated)", sets: 3, reps: 10, rest: 30, targetMuscles: ["Lower Abs"], instructions: "Sit on edge of chair, lean back slightly. Draw knees to chest, lower with control. Keep core engaged." },
            { id: "w1d2e5", name: "Standing Torso Twists", sets: 2, reps: 15, rest: 30, targetMuscles: ["Obliques", "Core"], instructions: "Stand with arms extended. Rotate torso side to side with control. Keep hips facing forward." }
        ]
    },
    {
        day: 3,
        title: "Active Recovery",
        week: 1,
        intensity: "Light",
        duration: 15,
        isRestDay: false,
        description: "Light movement to promote recovery while maintaining momentum.",
        exercises: [
            { id: "w1d3e1", name: "Walking", sets: 1, reps: "10 min", rest: 0, targetMuscles: ["Full Body"], instructions: "Walk at a comfortable pace. Focus on posture and breathing deeply." },
            { id: "w1d3e2", name: "Cat-Cow Stretch", sets: 3, reps: 8, rest: 15, targetMuscles: ["Spine", "Core"], instructions: "On hands and knees, arch back up (cat), then drop belly down (cow). Move slowly with breath." },
            { id: "w1d3e3", name: "Seated Spinal Twist", sets: 2, reps: "30 sec each", rest: 15, targetMuscles: ["Obliques", "Spine"], instructions: "Sit cross-legged, twist torso placing hand behind you. Hold and breathe. Switch sides." }
        ]
    },
    {
        day: 4,
        title: "Lower Body Focus",
        week: 1,
        intensity: "Beginner",
        duration: 22,
        isRestDay: false,
        description: "Build leg strength to boost metabolism and burn more calories at rest.",
        exercises: [
            { id: "w1d4e1", name: "Sumo Squats", sets: 3, reps: 12, rest: 30, targetMuscles: ["Legs", "Glutes", "Inner Thighs"], instructions: "Wide stance, toes pointed out. Lower hips, keeping knees over toes. Press through heels to stand." },
            { id: "w1d4e2", name: "Reverse Lunges", sets: 3, reps: 8, rest: 30, targetMuscles: ["Legs", "Glutes", "Core"], instructions: "Step back, lower back knee toward floor. Front knee stays over ankle. Push through front heel to return." },
            { id: "w1d4e3", name: "Calf Raises", sets: 3, reps: 15, rest: 20, targetMuscles: ["Calves"], instructions: "Stand near wall for balance. Rise onto toes, squeeze at top, lower with control." },
            { id: "w1d4e4", name: "Standing Leg Circles", sets: 2, reps: 10, rest: 20, targetMuscles: ["Hips", "Core"], instructions: "Balance on one leg, draw circles with other leg. Keep core tight. Switch legs." },
            { id: "w1d4e5", name: "Plank Hold", sets: 3, reps: "20 sec", rest: 40, targetMuscles: ["Core"], instructions: "Forearms on ground, body straight. Engage core, breathe steadily." }
        ]
    },
    {
        day: 5,
        title: "Cardio Intro",
        week: 1,
        intensity: "Beginner",
        duration: 20,
        isRestDay: false,
        description: "Low-impact cardio to start building cardiovascular endurance.",
        exercises: [
            { id: "w1d5e1", name: "Step Touch", sets: 3, reps: "45 sec", rest: 30, targetMuscles: ["Legs", "Core"], instructions: "Step side to side, touching feet together. Add arm swings for more intensity." },
            { id: "w1d5e2", name: "Knee Lifts", sets: 3, reps: "30 sec", rest: 30, targetMuscles: ["Core", "Legs"], instructions: "March in place bringing knees high. Pump arms opposite to legs." },
            { id: "w1d5e3", name: "Boxing Punches", sets: 3, reps: "30 sec", rest: 30, targetMuscles: ["Arms", "Core", "Shoulders"], instructions: "Punch alternating arms forward, rotate torso slightly. Stay light on feet." },
            { id: "w1d5e4", name: "Side Steps", sets: 3, reps: "30 sec", rest: 30, targetMuscles: ["Legs", "Glutes"], instructions: "Take wide steps side to side, staying low in a squat position." },
            { id: "w1d5e5", name: "Cool Down March", sets: 1, reps: "2 min", rest: 0, targetMuscles: ["Full Body"], instructions: "Slow march in place, gradually lowering heart rate. Deep breaths." }
        ]
    },
    {
        day: 6,
        title: "Core & Upper Body",
        week: 1,
        intensity: "Beginner",
        duration: 22,
        isRestDay: false,
        description: "Combine core work with upper body exercises for full torso engagement.",
        exercises: [
            { id: "w1d6e1", name: "Incline Push-ups", sets: 3, reps: 10, rest: 30, targetMuscles: ["Chest", "Arms", "Core"], instructions: "Hands on raised surface (chair/counter). Lower chest down, push back up. Keep body straight." },
            { id: "w1d6e2", name: "Superman Hold", sets: 3, reps: "15 sec", rest: 30, targetMuscles: ["Back", "Glutes"], instructions: "Lie face down, lift arms and legs off ground. Squeeze back and glutes. Hold." },
            { id: "w1d6e3", name: "Bicycle Crunches", sets: 3, reps: 12, rest: 30, targetMuscles: ["Abs", "Obliques"], instructions: "Lie on back, hands behind head. Bring elbow to opposite knee, alternating. Don't pull on neck." },
            { id: "w1d6e4", name: "Plank Shoulder Taps", sets: 3, reps: 10, rest: 40, targetMuscles: ["Core", "Shoulders"], instructions: "In plank position, tap opposite shoulder with hand. Minimize hip rotation." },
            { id: "w1d6e5", name: "Arm Circles", sets: 2, reps: 20, rest: 20, targetMuscles: ["Shoulders"], instructions: "Extend arms to sides. Make small circles forward, then backward." }
        ]
    },
    {
        day: 7,
        title: "Rest & Stretch",
        week: 1,
        intensity: "Rest",
        duration: 10,
        isRestDay: true,
        description: "Recovery day! Light stretching to prepare for next week's increased intensity.",
        exercises: [
            { id: "w1d7e1", name: "Full Body Stretch", sets: 1, reps: "10 min", rest: 0, targetMuscles: ["Full Body"], instructions: "Gentle stretches for all major muscle groups. Hold each stretch 30 seconds. Focus on breathing." }
        ]
    },

    // WEEK 2 - BUILDING (Days 8-14)
    {
        day: 8,
        title: "Intensity Build",
        week: 2,
        intensity: "Intermediate",
        duration: 25,
        isRestDay: false,
        description: "Time to step it up! Slightly longer holds and more challenging movements.",
        exercises: [
            { id: "w2d1e1", name: "Jumping Jacks", sets: 3, reps: "30 sec", rest: 30, targetMuscles: ["Full Body", "Core"], instructions: "Jump feet apart while raising arms overhead. Jump feet together, arms down. Stay light on feet." },
            { id: "w2d1e2", name: "Regular Push-ups", sets: 3, reps: 8, rest: 40, targetMuscles: ["Chest", "Core", "Arms"], instructions: "Hands shoulder-width, body straight. Lower chest to ground, push up. Modify on knees if needed." },
            { id: "w2d1e3", name: "Mountain Climbers", sets: 3, reps: "20 sec", rest: 40, targetMuscles: ["Core", "Shoulders", "Legs"], instructions: "In plank position, drive knees to chest alternately. Move quickly but controlled." },
            { id: "w2d1e4", name: "Plank", sets: 3, reps: "30 sec", rest: 40, targetMuscles: ["Core"], instructions: "Forearms or hands on ground, body straight like a board. Engage everything." },
            { id: "w2d1e5", name: "Squat Pulses", sets: 3, reps: 15, rest: 30, targetMuscles: ["Legs", "Glutes"], instructions: "Lower into squat, pulse up and down in small range. Feel the burn!" }
        ]
    },
    {
        day: 9,
        title: "HIIT Teaser",
        week: 2,
        intensity: "Intermediate",
        duration: 22,
        isRestDay: false,
        description: "Introduction to high-intensity intervals - the belly fat burning secret weapon.",
        exercises: [
            { id: "w2d2e1", name: "High Knees", sets: 4, reps: "20 sec", rest: 40, targetMuscles: ["Core", "Legs", "Cardio"], instructions: "Run in place bringing knees to hip height. Pump arms. Go as fast as you can!" },
            { id: "w2d2e2", name: "Squat Jumps", sets: 3, reps: 8, rest: 45, targetMuscles: ["Legs", "Glutes", "Core"], instructions: "Lower into squat, explode up jumping. Land softly back into squat. Modify by removing jump." },
            { id: "w2d2e3", name: "Plank Jacks", sets: 3, reps: 12, rest: 40, targetMuscles: ["Core", "Shoulders", "Legs"], instructions: "In plank, jump feet apart and together like a jumping jack. Keep hips stable." },
            { id: "w2d2e4", name: "Reverse Crunch", sets: 3, reps: 12, rest: 30, targetMuscles: ["Lower Abs"], instructions: "Lie on back, legs up. Lift hips off ground using lower abs. Lower with control." },
            { id: "w2d2e5", name: "Butt Kicks", sets: 3, reps: "20 sec", rest: 30, targetMuscles: ["Legs", "Cardio"], instructions: "Run in place kicking heels to glutes. Keep core engaged." }
        ]
    },
    {
        day: 10,
        title: "Core Crusher",
        week: 2,
        intensity: "Intermediate",
        duration: 25,
        isRestDay: false,
        description: "Dedicated core session targeting all abdominal muscles.",
        exercises: [
            { id: "w2d3e1", name: "Bicycle Crunches", sets: 3, reps: 15, rest: 30, targetMuscles: ["Abs", "Obliques"], instructions: "Opposite elbow to knee, slow and controlled. Feel the twist in your core." },
            { id: "w2d3e2", name: "Leg Raises", sets: 3, reps: 10, rest: 40, targetMuscles: ["Lower Abs", "Hip Flexors"], instructions: "Lie flat, hands under hips. Raise straight legs to 90°, lower slowly. Don't arch back." },
            { id: "w2d3e3", name: "Russian Twists", sets: 3, reps: 20, rest: 30, targetMuscles: ["Obliques", "Core"], instructions: "Sit with knees bent, lean back. Twist side to side touching floor. Lift feet for challenge." },
            { id: "w2d3e4", name: "Dead Bug", sets: 3, reps: 10, rest: 30, targetMuscles: ["Core", "Stability"], instructions: "Arms up, knees at 90°. Lower opposite limbs, keep back flat against floor." },
            { id: "w2d3e5", name: "Plank Hip Dips", sets: 3, reps: 12, rest: 40, targetMuscles: ["Obliques", "Core"], instructions: "In forearm plank, rotate hips to touch floor each side. Control the movement." }
        ]
    },
    {
        day: 11,
        title: "Active Recovery",
        week: 2,
        intensity: "Light",
        duration: 18,
        isRestDay: false,
        description: "Moving recovery to maintain momentum without overtraining.",
        exercises: [
            { id: "w2d4e1", name: "Walk or Light Jog", sets: 1, reps: "10 min", rest: 0, targetMuscles: ["Cardio"], instructions: "Easy pace walking or very light jogging. Keep it comfortable." },
            { id: "w2d4e2", name: "Yoga Flow", sets: 1, reps: "5 min", rest: 0, targetMuscles: ["Flexibility", "Core"], instructions: "Sun salutations or gentle yoga sequence. Focus on breath and movement." },
            { id: "w2d4e3", name: "Foam Rolling/Stretching", sets: 1, reps: "3 min", rest: 0, targetMuscles: ["Recovery"], instructions: "Target any sore areas. Hold stretches for 30 seconds each." }
        ]
    },
    {
        day: 12,
        title: "Compound Power",
        week: 2,
        intensity: "Intermediate",
        duration: 28,
        isRestDay: false,
        description: "Multi-muscle compound exercises for maximum calorie burn.",
        exercises: [
            { id: "w2d5e1", name: "Squat to Press", sets: 3, reps: 12, rest: 40, targetMuscles: ["Full Body"], instructions: "Squat down, as you stand push arms overhead. Use dumbbells or bodyweight." },
            { id: "w2d5e2", name: "Lunge with Twist", sets: 3, reps: 10, rest: 40, targetMuscles: ["Legs", "Core", "Obliques"], instructions: "Forward lunge, twist torso over front leg. Alternate legs." },
            { id: "w2d5e3", name: "Push-up to Plank", sets: 3, reps: 8, rest: 45, targetMuscles: ["Chest", "Core", "Arms"], instructions: "Do push-up, then move to forearm plank, back to hands. Repeat." },
            { id: "w2d5e4", name: "Sumo Squat Pulses", sets: 3, reps: 20, rest: 30, targetMuscles: ["Legs", "Glutes"], instructions: "Wide stance, pulse up and down in bottom of squat. Feel inner thighs work." },
            { id: "w2d5e5", name: "Inchworms", sets: 3, reps: 6, rest: 45, targetMuscles: ["Core", "Hamstrings", "Shoulders"], instructions: "Bend forward, walk hands to plank, walk back, stand. Slow and controlled." }
        ]
    },
    {
        day: 13,
        title: "Cardio Push",
        week: 2,
        intensity: "Intermediate",
        duration: 25,
        isRestDay: false,
        description: "Cardiovascular endurance session with moderate intensity intervals.",
        exercises: [
            { id: "w2d6e1", name: "Jumping Jacks", sets: 3, reps: "40 sec", rest: 20, targetMuscles: ["Full Body"], instructions: "Keep rhythm steady, reach arms all the way up." },
            { id: "w2d6e2", name: "Speed Skaters", sets: 3, reps: 16, rest: 30, targetMuscles: ["Legs", "Glutes", "Core"], instructions: "Leap side to side, landing on one foot. Touch ground with opposite hand." },
            { id: "w2d6e3", name: "Fast Feet", sets: 3, reps: "20 sec", rest: 30, targetMuscles: ["Legs", "Cardio"], instructions: "Run in place as fast as possible with tiny steps. Stay on balls of feet." },
            { id: "w2d6e4", name: "Cross Jacks", sets: 3, reps: "30 sec", rest: 30, targetMuscles: ["Full Body"], instructions: "Like jumping jacks but cross arms and legs in front." },
            { id: "w2d6e5", name: "Boxer Shuffle", sets: 3, reps: "30 sec", rest: 20, targetMuscles: ["Legs", "Cardio"], instructions: "Light bouncing on feet, shifting weight side to side. Stay ready!" }
        ]
    },
    {
        day: 14,
        title: "Rest & Reflect",
        week: 2,
        intensity: "Rest",
        duration: 10,
        isRestDay: true,
        description: "You're halfway through week 2! Rest up for the advanced phase ahead.",
        exercises: [
            { id: "w2d7e1", name: "Gentle Stretching", sets: 1, reps: "10 min", rest: 0, targetMuscles: ["Full Body"], instructions: "Focus on any tight areas. Deep breathing. Celebrate your progress!" }
        ]
    },

    // WEEK 3 - ADVANCED (Days 15-21)
    {
        day: 15,
        title: "HIIT Circuit",
        week: 3,
        intensity: "Advanced",
        duration: 30,
        isRestDay: false,
        description: "Real HIIT training begins. Push yourself through these intervals!",
        exercises: [
            { id: "w3d1e1", name: "Burpees", sets: 4, reps: 8, rest: 45, targetMuscles: ["Full Body"], instructions: "Squat, hands down, jump back to plank, push-up, jump feet in, jump up with arms overhead. Beast mode!" },
            { id: "w3d1e2", name: "Jump Squats", sets: 4, reps: 12, rest: 40, targetMuscles: ["Legs", "Glutes", "Core"], instructions: "Deep squat, explode up. Land soft, immediately into next rep." },
            { id: "w3d1e3", name: "Mountain Climbers", sets: 4, reps: "30 sec", rest: 30, targetMuscles: ["Core", "Cardio"], instructions: "Sprint those knees! Fast as possible while maintaining form." },
            { id: "w3d1e4", name: "Plank Jacks", sets: 4, reps: 20, rest: 30, targetMuscles: ["Core", "Shoulders"], instructions: "Plank position, jump feet wide and together. Keep hips down." },
            { id: "w3d1e5", name: "Tuck Jumps", sets: 3, reps: 8, rest: 45, targetMuscles: ["Legs", "Core", "Power"], instructions: "Jump up, pull knees to chest mid-air. Land softly. Explosive power!" }
        ]
    },
    {
        day: 16,
        title: "Core Inferno",
        week: 3,
        intensity: "Advanced",
        duration: 28,
        isRestDay: false,
        description: "Intense core work to reveal those abs hiding under the belly fat.",
        exercises: [
            { id: "w3d2e1", name: "Hollow Body Hold", sets: 4, reps: "25 sec", rest: 35, targetMuscles: ["Core"], instructions: "Lie on back, arms overhead, legs extended. Lift all limbs, press lower back down. Hold!" },
            { id: "w3d2e2", name: "V-Ups", sets: 3, reps: 12, rest: 40, targetMuscles: ["Abs"], instructions: "Lie flat, lift legs and torso simultaneously, reach for toes. Form a V shape." },
            { id: "w3d2e3", name: "Plank to Pike", sets: 3, reps: 10, rest: 40, targetMuscles: ["Core", "Shoulders"], instructions: "From plank, pike hips up high, return to plank. Use core, not momentum." },
            { id: "w3d2e4", name: "Russian Twists", sets: 3, reps: 30, rest: 30, targetMuscles: ["Obliques"], instructions: "Feet off ground, lean back, twist rapidly side to side. Add weight for challenge." },
            { id: "w3d2e5", name: "Toe Touches", sets: 3, reps: 15, rest: 30, targetMuscles: ["Upper Abs"], instructions: "Lie on back, legs up. Reach hands to touch toes, lifting shoulders off ground." },
            { id: "w3d2e6", name: "Plank", sets: 3, reps: "45 sec", rest: 40, targetMuscles: ["Core"], instructions: "Your plank should be rock solid by now. No sagging, full engagement!" }
        ]
    },
    {
        day: 17,
        title: "Lower Body Burn",
        week: 3,
        intensity: "Advanced",
        duration: 30,
        isRestDay: false,
        description: "Leg day that builds muscle and torches calories.",
        exercises: [
            { id: "w3d3e1", name: "Jump Lunges", sets: 4, reps: 12, rest: 45, targetMuscles: ["Legs", "Glutes", "Core"], instructions: "Lunge position, jump and switch legs mid-air. Land soft, immediately switch. Power!" },
            { id: "w3d3e2", name: "Pistol Squat Progression", sets: 3, reps: 6, rest: 45, targetMuscles: ["Legs", "Balance"], instructions: "Single leg squat holding onto support. Work toward freestanding. Each leg." },
            { id: "w3d3e3", name: "Sumo Squat Jumps", sets: 3, reps: 10, rest: 40, targetMuscles: ["Legs", "Glutes"], instructions: "Wide stance squat, jump up, land soft in sumo position. Repeat." },
            { id: "w3d3e4", name: "Single Leg Glute Bridges", sets: 3, reps: 12, rest: 35, targetMuscles: ["Glutes", "Hamstrings"], instructions: "One leg extended, drive hips up with other leg. Squeeze glute at top. Each side." },
            { id: "w3d3e5", name: "Wall Sit", sets: 3, reps: "40 sec", rest: 45, targetMuscles: ["Legs"], instructions: "Back against wall, thighs parallel to floor. Hold and burn!" }
        ]
    },
    {
        day: 18,
        title: "Active Recovery",
        week: 3,
        intensity: "Light",
        duration: 20,
        isRestDay: false,
        description: "Essential recovery before the intensity peaks. Move but don't push.",
        exercises: [
            { id: "w3d4e1", name: "Light Walking", sets: 1, reps: "12 min", rest: 0, targetMuscles: ["Cardio"], instructions: "Comfortable pace. Focus on breathing and posture." },
            { id: "w3d4e2", name: "Dynamic Stretching", sets: 1, reps: "5 min", rest: 0, targetMuscles: ["Flexibility"], instructions: "Leg swings, arm circles, torso rotations. Keep moving." },
            { id: "w3d4e3", name: "Deep Breathing", sets: 1, reps: "3 min", rest: 0, targetMuscles: ["Recovery"], instructions: "4 seconds inhale, 4 seconds hold, 4 seconds exhale. Stress relief." }
        ]
    },
    {
        day: 19,
        title: "HIIT Ladder",
        week: 3,
        intensity: "Advanced",
        duration: 32,
        isRestDay: false,
        description: "Pyramid intervals - the intensity builds then drops. Pure fat burning.",
        exercises: [
            { id: "w3d5e1", name: "Burpees", sets: 1, reps: "20-30-40-30-20 sec", rest: 20, targetMuscles: ["Full Body"], instructions: "Work up the ladder then back down. Push through each interval!" },
            { id: "w3d5e2", name: "High Knees", sets: 1, reps: "20-30-40-30-20 sec", rest: 20, targetMuscles: ["Cardio", "Core"], instructions: "Same pattern. Maximum effort on each interval." },
            { id: "w3d5e3", name: "Mountain Climbers", sets: 1, reps: "20-30-40-30-20 sec", rest: 20, targetMuscles: ["Core", "Cardio"], instructions: "Ladder up and down. Sprint those knees!" },
            { id: "w3d5e4", name: "Jump Squats", sets: 1, reps: "20-30-40-30-20 sec", rest: 20, targetMuscles: ["Legs"], instructions: "Explode through each rep. Last push!" },
            { id: "w3d5e5", name: "Plank Hold", sets: 1, reps: "60 sec", rest: 0, targetMuscles: ["Core"], instructions: "Finisher. One minute. Don't give up!" }
        ]
    },
    {
        day: 20,
        title: "Total Body Blast",
        week: 3,
        intensity: "Advanced",
        duration: 30,
        isRestDay: false,
        description: "Every muscle works today. Maximum calorie burn session.",
        exercises: [
            { id: "w3d6e1", name: "Plyo Push-ups", sets: 4, reps: 8, rest: 45, targetMuscles: ["Chest", "Core", "Power"], instructions: "Explosive push-up where hands leave ground. Clap if you can! Modify on knees." },
            { id: "w3d6e2", name: "Broad Jumps", sets: 4, reps: 8, rest: 40, targetMuscles: ["Legs", "Power"], instructions: "Jump forward as far as possible, land soft. Walk back, repeat." },
            { id: "w3d6e3", name: "Commando Planks", sets: 4, reps: 10, rest: 40, targetMuscles: ["Core", "Arms"], instructions: "From forearms, push up to hands one arm at a time, lower back down. Alternate lead arm." },
            { id: "w3d6e4", name: "Star Jumps", sets: 3, reps: 12, rest: 40, targetMuscles: ["Full Body"], instructions: "From squat, jump up spreading arms and legs like a star. Land soft." },
            { id: "w3d6e5", name: "Bicycle Crunches", sets: 3, reps: 30, rest: 30, targetMuscles: ["Abs", "Obliques"], instructions: "Fast but controlled. Really twist and squeeze!" }
        ]
    },
    {
        day: 21,
        title: "Rest & Prepare",
        week: 3,
        intensity: "Rest",
        duration: 10,
        isRestDay: true,
        description: "The final week awaits! Rest well - peak intensity is coming.",
        exercises: [
            { id: "w3d7e1", name: "Gentle Yoga/Stretching", sets: 1, reps: "10 min", rest: 0, targetMuscles: ["Recovery"], instructions: "Focus on any tight muscles. Mentally prepare for the intense final week!" }
        ]
    },

    // WEEK 4 - PEAK INTENSITY (Days 22-30)
    {
        day: 22,
        title: "Peak HIIT Day 1",
        week: 4,
        intensity: "Intense",
        duration: 35,
        isRestDay: false,
        description: "This is it. Maximum intensity. Leave everything on the floor.",
        exercises: [
            { id: "w4d1e1", name: "Burpee Broad Jumps", sets: 5, reps: 8, rest: 45, targetMuscles: ["Full Body"], instructions: "Burpee, then jump forward. Cover ground while getting heart rate max." },
            { id: "w4d1e2", name: "Speed Skaters", sets: 4, reps: 24, rest: 30, targetMuscles: ["Legs", "Core"], instructions: "Explosive lateral bounds. Touch the ground each side. Go fast!" },
            { id: "w4d1e3", name: "Plank Up-Downs", sets: 4, reps: 14, rest: 35, targetMuscles: ["Core", "Arms"], instructions: "Forearms to hands to forearms. Non-stop movement. Core tight!" },
            { id: "w4d1e4", name: "Box Jumps (or High Step-ups)", sets: 4, reps: 12, rest: 40, targetMuscles: ["Legs", "Power"], instructions: "Jump onto sturdy elevated surface. Step down. Explode up each rep." },
            { id: "w4d1e5", name: "Sprint in Place", sets: 4, reps: "30 sec", rest: 30, targetMuscles: ["Cardio"], instructions: "Maximum speed. Pump arms. Give 100% effort!" }
        ]
    },
    {
        day: 23,
        title: "Core Championship",
        week: 4,
        intensity: "Intense",
        duration: 32,
        isRestDay: false,
        description: "Your core has never worked this hard. Embrace the burn!",
        exercises: [
            { id: "w4d2e1", name: "L-Sit Hold Progression", sets: 4, reps: "15 sec", rest: 40, targetMuscles: ["Core", "Hip Flexors"], instructions: "Sit between hands (on floor or raised), lift legs and body. Hold! Use supports if needed." },
            { id: "w4d2e2", name: "Hanging Knee Raises (or Lying)", sets: 4, reps: 15, rest: 35, targetMuscles: ["Lower Abs"], instructions: "Hang from bar and raise knees, or lie down and raise them. Control the movement!" },
            { id: "w4d2e3", name: "Dragon Flags Progression", sets: 3, reps: 6, rest: 50, targetMuscles: ["Core"], instructions: "Hold bench behind head, raise body straight. Lower slowly. Use tucked knees to modify." },
            { id: "w4d2e4", name: "Side Plank Dips", sets: 3, reps: 15, rest: 35, targetMuscles: ["Obliques"], instructions: "Side plank, dip hip down, raise back up. Each side. Feel those obliques!" },
            { id: "w4d2e5", name: "Flutter Kicks", sets: 4, reps: "30 sec", rest: 30, targetMuscles: ["Lower Abs"], instructions: "Lie on back, legs extended, flutter kick up and down. Small, fast movements." },
            { id: "w4d2e6", name: "Plank Hold", sets: 2, reps: "60 sec", rest: 45, targetMuscles: ["Core"], instructions: "Minute plank. You've got this. Mental strength!" }
        ]
    },
    {
        day: 24,
        title: "Leg Destroyer",
        week: 4,
        intensity: "Intense",
        duration: 35,
        isRestDay: false,
        description: "Legs and glutes work overtime. Lower body supremacy.",
        exercises: [
            { id: "w4d3e1", name: "Jump Squat 180s", sets: 4, reps: 12, rest: 45, targetMuscles: ["Legs", "Core"], instructions: "Squat jump, rotate 180° mid-air, land in squat. Alternate direction." },
            { id: "w4d3e2", name: "Curtsy Lunge Jumps", sets: 4, reps: 12, rest: 40, targetMuscles: ["Legs", "Glutes"], instructions: "Curtsy lunge, jump and switch sides. Land soft, keep balance." },
            { id: "w4d3e3", name: "Single Leg Deadlifts", sets: 3, reps: 10, rest: 40, targetMuscles: ["Hamstrings", "Glutes", "Balance"], instructions: "Balance on one leg, hinge forward, other leg extends back. Each side." },
            { id: "w4d3e4", name: "Frog Jumps", sets: 4, reps: 10, rest: 40, targetMuscles: ["Legs", "Glutes"], instructions: "Deep squat, jump forward landing in squat. Cover distance. Power through!" },
            { id: "w4d3e5", name: "Wall Sit", sets: 3, reps: "50 sec", rest: 45, targetMuscles: ["Legs"], instructions: "Back against wall, thighs burning. Hold. Don't give up!" }
        ]
    },
    {
        day: 25,
        title: "Active Recovery",
        week: 4,
        intensity: "Light",
        duration: 20,
        isRestDay: false,
        description: "Brief recovery before the final push. Keep moving but recover.",
        exercises: [
            { id: "w4d4e1", name: "Light Walk/Jog", sets: 1, reps: "15 min", rest: 0, targetMuscles: ["Cardio"], instructions: "Easy pace. Shake out the legs. Mental preparation for finals." },
            { id: "w4d4e2", name: "Mobility Work", sets: 1, reps: "5 min", rest: 0, targetMuscles: ["Flexibility"], instructions: "Hip circles, shoulder rolls, ankle rotations. Keep everything moving." }
        ]
    },
    {
        day: 26,
        title: "HIIT Overload",
        week: 4,
        intensity: "Intense",
        duration: 38,
        isRestDay: false,
        description: "Pushing limits you didn't know you had. This is transformation!",
        exercises: [
            { id: "w4d5e1", name: "Burpee Tuck Jumps", sets: 5, reps: 8, rest: 50, targetMuscles: ["Full Body"], instructions: "Burpee, but tuck jump at the top instead of regular jump. Maximum power!" },
            { id: "w4d5e2", name: "Explosive Lunges", sets: 4, reps: 20, rest: 40, targetMuscles: ["Legs"], instructions: "Lunge jumps, switching legs rapidly. Stay low, move fast!" },
            { id: "w4d5e3", name: "Spiderman Planks", sets: 4, reps: 16, rest: 35, targetMuscles: ["Core", "Obliques"], instructions: "Plank position, bring knee to outside of elbow. Alternate. Twist and squeeze!" },
            { id: "w4d5e4", name: "180 Jump Squats", sets: 4, reps: 14, rest: 40, targetMuscles: ["Legs", "Core"], instructions: "Jump squat with 180° rotation. Land soft, repeat other direction." },
            { id: "w4d5e5", name: "Power Jacks", sets: 4, reps: "35 sec", rest: 35, targetMuscles: ["Full Body"], instructions: "Jumping jacks but squat low when feet together. Explosive!" }
        ]
    },
    {
        day: 27,
        title: "Upper Body Power",
        week: 4,
        intensity: "Intense",
        duration: 32,
        isRestDay: false,
        description: "Arms, chest, shoulders, and core working together in harmony.",
        exercises: [
            { id: "w4d6e1", name: "Clapping Push-ups", sets: 4, reps: 8, rest: 50, targetMuscles: ["Chest", "Power"], instructions: "Explosive push-up, clap mid-air, land soft on hands. Modify without clap." },
            { id: "w4d6e2", name: "Diamond Push-ups", sets: 4, reps: 10, rest: 40, targetMuscles: ["Triceps", "Chest"], instructions: "Hands together forming diamond shape. Lower chest to hands. Tough but effective!" },
            { id: "w4d6e3", name: "Pike Push-ups", sets: 4, reps: 10, rest: 40, targetMuscles: ["Shoulders", "Core"], instructions: "Hips high in pike position, lower head toward ground. Shoulder focused." },
            { id: "w4d6e4", name: "Plank to Push-up to Shoulder Tap", sets: 4, reps: 8, rest: 45, targetMuscles: ["Core", "Chest", "Arms"], instructions: "Complex movement. Forearm plank, push up, tap each shoulder, return. Beast mode!" },
            { id: "w4d6e5", name: "Superman Pulses", sets: 3, reps: 20, rest: 30, targetMuscles: ["Back", "Glutes"], instructions: "Superman position, pulse up and down rapidly. Feel that back work!" }
        ]
    },
    {
        day: 28,
        title: "Metabolic Madness",
        week: 4,
        intensity: "Intense",
        duration: 35,
        isRestDay: false,
        description: "Full body metabolic conditioning. Everything burns, everything works.",
        exercises: [
            { id: "w4d7e1", name: "Man Makers (Bodyweight)", sets: 4, reps: 8, rest: 55, targetMuscles: ["Full Body"], instructions: "Burpee with push-up, row motion each arm at bottom, jump up with overhead reach. Complete movement!" },
            { id: "w4d7e2", name: "Lateral Bound to Sprint", sets: 4, reps: 10, rest: 45, targetMuscles: ["Legs", "Cardio"], instructions: "Jump laterally, then sprint 5 steps in place. Bound other direction, repeat." },
            { id: "w4d7e3", name: "Plank Jacks to Mountain Climber", sets: 4, reps: 12, rest: 40, targetMuscles: ["Core"], instructions: "2 plank jacks, 4 mountain climbers. Repeat without rest. Core on fire!" },
            { id: "w4d7e4", name: "Squat Jump to Lunge Jump", sets: 4, reps: 8, rest: 45, targetMuscles: ["Legs"], instructions: "Squat jump, land, immediate lunge jumps (2), squat jump. Complex pattern!" },
            { id: "w4d7e5", name: "Hollow Body Rock", sets: 3, reps: "30 sec", rest: 40, targetMuscles: ["Core"], instructions: "Hollow body position, rock back and forth like a cradle. Core stability!" }
        ]
    },
    {
        day: 29,
        title: "The Gauntlet",
        week: 4,
        intensity: "Intense",
        duration: 40,
        isRestDay: false,
        description: "Second to last day. Prove to yourself how far you've come!",
        exercises: [
            { id: "w4d8e1", name: "EMOM: Burpees", sets: 10, reps: 5, rest: "remainder", targetMuscles: ["Full Body"], instructions: "Every Minute on the Minute: 5 burpees. Rest remainder of minute. Go for 10 rounds!" },
            { id: "w4d8e2", name: "Tabata: High Knees", sets: 8, reps: "20 sec work/10 sec rest", rest: 10, targetMuscles: ["Cardio", "Core"], instructions: "8 rounds of 20 seconds max effort, 10 seconds rest. Classic Tabata!" },
            { id: "w4d8e3", name: "Ladder: Mountain Climbers", sets: 1, reps: "10-20-30-40-30-20-10", rest: 15, targetMuscles: ["Core"], instructions: "Counting each knee. Up the ladder and back down. No giving up!" },
            { id: "w4d8e4", name: "Finisher: Plank to Failure", sets: 1, reps: "Max hold", rest: 0, targetMuscles: ["Core"], instructions: "Hold plank as long as possible. This is your test. Beat your best!" }
        ]
    },
    {
        day: 30,
        title: "FINALE - Victory Day",
        week: 4,
        intensity: "Intense",
        duration: 45,
        isRestDay: false,
        description: "THE FINAL DAY! Give absolutely everything. You've earned this moment!",
        exercises: [
            { id: "w4d9e1", name: "Burpee Challenge", sets: 1, reps: 30, rest: 0, targetMuscles: ["Full Body"], instructions: "30 burpees to celebrate 30 days! Break if needed but finish strong!" },
            { id: "w4d9e2", name: "Jump Squat to Tuck Jump", sets: 4, reps: 12, rest: 45, targetMuscles: ["Legs", "Power"], instructions: "Regular jump squat, then tuck jump. Alternate. Maximum power output!" },
            { id: "w4d9e3", name: "V-Ups", sets: 4, reps: 15, rest: 35, targetMuscles: ["Core"], instructions: "Full V-Ups. Touch those toes! Show your core what you've built!" },
            { id: "w4d9e4", name: "Clapping Push-ups", sets: 4, reps: 10, rest: 40, targetMuscles: ["Chest", "Power"], instructions: "Explosive power! You're stronger than Day 1!" },
            { id: "w4d9e5", name: "Sprint Intervals", sets: 5, reps: "30 sec", rest: 30, targetMuscles: ["Cardio"], instructions: "All out sprinting in place. Leave NOTHING in the tank!" },
            { id: "w4d9e6", name: "Plank to Side Plank Flow", sets: 3, reps: 10, rest: 40, targetMuscles: ["Core", "Obliques"], instructions: "Plank, rotate to side plank, back to center, other side. Flow!" },
            { id: "w4d9e7", name: "FINAL PLANK", sets: 1, reps: "90 sec", rest: 0, targetMuscles: ["Core"], instructions: "90 SECONDS. Your final test. You've done 30 days. YOU CAN DO THIS!" }
        ]
    }
];

export const getWorkoutForDay = (day) => {
    return WORKOUT_PLAN.find(w => w.day === day);
};

export const getWeekWorkouts = (week) => {
    return WORKOUT_PLAN.filter(w => w.week === week);
};

export const getTotalDays = () => 30;

export const getIntensityColor = (intensity) => {
    const colors = {
        'Beginner': '#4CAF50',
        'Light': '#8BC34A',
        'Intermediate': '#FFC107',
        'Advanced': '#FF9800',
        'Intense': '#F44336',
        'Rest': '#2196F3'
    };
    return colors[intensity] || '#757575';
};
