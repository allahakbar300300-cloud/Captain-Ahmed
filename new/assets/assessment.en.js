/* =========================================================
   AY Nutrition — assessment questions (English)
   Faithful translation of assets/assessment.js. Same keys, same order,
   same options, same required flags. The Arabic file is the source.
   ========================================================= */
window.ASSESSMENT_EN = {
  intro: "This is the same assessment that gets filled in before a plan is written. Answer at your own pace, and at the end you get one message with all your answers to send on WhatsApp.",
  ui: {
    step: "Section",
    of: "of",
    next: "Next",
    prev: "Back",
    submit: "Send answers on WhatsApp",
    required: "This question is required",
    requiredShort: "Required",
    optional: "Optional",
    progress: "Progress",
    review: "Review",
    photoTitle: "Photos needed — send them on WhatsApp",
    photoNote: "Your photos are picked from your device, shown here, and sent with your answers on WhatsApp.",
    privacy: "The photos you pick stay on your device: nothing is uploaded to a server or to any third party — they only go to WhatsApp when you choose to send them.",
    pick: "Choose photos",
    pickTitleMany: "Choose {n} photos from your device",
    pickTitleOne: "Choose a photo from your device",
    pickGallery: "Choose from gallery",
    pickCamera: "Take a photo",
    confirmPhotos: "That is all the photos",
    uploading: "uploading…",
    uploadWait: "One moment — {n} photos are still uploading. Send will open by itself when they finish.",
    uploadWaitOne: "Uploading the photo… one moment.",
    uploadFix: "{n} photos did not upload. Remove them or tap the red box and try again, then send.",
    uploadFixOne: "This photo did not upload:",
    uploadFailedShort: "one photo failed",
    uploadFailed: "The upload failed",
    uploadNet: "The network dropped the upload — try again.",
    uploadDenied: "The site refused the photo — try again, or contact Ahmed.",
    uploadTooBig: "The photo is larger than 12 MB — choose a smaller one.",
    uploadNoBackend: "Upload is not available right now",
    goToPhotos: "Go to the photos",
    savedOnline: "Your answers and photos were saved on the site.",
    saveFailed: "Could not save the answers on the site — they went to WhatsApp.",
    siteLinkLabel: "The assessment link on the site",
    extraSlot: "Extra photo",
    picked: "photos selected",
    remove: "Remove",
    shareOk: "Your photos went to WhatsApp through sharing. Tap Open WhatsApp below to send the full answers.",
    shareNo: "This browser cannot share files. Your photos are on your device — attach them in the WhatsApp chat after the message opens.",
    waHeader: "Assessment from the website",
    done: "If WhatsApp did not open by itself, use this button.",
    open: "Open WhatsApp",
    sheetHint: "On a phone, swipe the sheet sideways to preview it.",
    sheetTitle: "Answer sheet",
    sheetHead: "Assessment answer sheet",
    sheetDate: "Date",
    sheetName: "Name",
    sheetPhotos: "Photos the client selected",
    sheetNoPhotos: "No photos selected",
    sheetPage: "Page",
    sheetPages: "pages",
    sheetNote: "This sheet has all your answers and goes as an image with the photos you picked.",
    png: "Download sheet as PNG",
    print: "Print or save as PDF",
    printHint: "This opens the print dialog — choose Save as PDF.",
    shareAll: "Send photos and answer sheet on WhatsApp",
    pngBusy: "Preparing the sheet…",
    pngFail: "Could not build the sheet image in this browser. Use Print or save as PDF.",
    shareBlocked: "This browser cannot share files. Download the sheet and photos, then attach them in WhatsApp.",
    copy: "Copy answers",
    copied: "Copied ✓",
    preview: "See the message that will be sent",
    empty: "No answer",
    chooseOne: "Choose one",
    chooseMany: "You can choose more than one",
  },
  steps: [
    { id: "s1", title: "Basic details", qs: [
      { id: "q1", label: "Your full name (three parts)?", type: "text", required: true },
      { id: "q2", label: "Which country, governorate and city do you live in?", help: "Example (Egypt:Cairo-Nasr City)", type: "text", required: true },
      { id: "q3", label: "The mobile number we can reach you on WhatsApp", type: "text", required: true, inputmode: "tel" },
      { id: "q4", label: "How old are you?", type: "text", required: true, inputmode: "numeric" },
      { id: "q5", label: "Height", type: "text", required: true, inputmode: "numeric" },
      { id: "q6", label: "Weight", type: "text", required: true, inputmode: "numeric" },
      { id: "q7", label: "Gender", type: "checkbox", single: true, required: true, options: ["Male", "Female"] }
    ]},
    { id: "s2", title: "Daily routine", qs: [
      { id: "q8", label: "Religion (for fasting periods)", type: "radio", required: true, options: ["Muslim", "Christian", "Other"] },
      { id: "q9", label: "What time do you wake up?", type: "text", required: true },
      { id: "q10", label: "If work or university takes your time, from what time to what time?", type: "text", required: true },
      { id: "q11", label: "When do you sleep and how many hours a day?", type: "text", required: true },
      { id: "q12", label: "Do you sleep regularly at night for 7-8 hours or not?", type: "checkbox", single: true, required: false, options: ["I sleep regularly", "My sleep is not regular"] }
    ]},
    { id: "s3", title: "Diet, work and habits", qs: [
      { id: "q13", label: "What is your day, your work and your general movement like", type: "checkbox", single: true, required: true, options: [
        "My day is desk work (lots of commuting-transport-accountant-designer), meaning most of the work is on a chair with no movement, and if I move it is very little all day",
        "My day has a lot of movement (civil engineer moving all day-sales rep-teacher), in short: during work I am moving the whole time",
        "Something else, my day has medium movement (neither little nor a lot)"
      ] },
      { id: "q14", label: "What stopped you before from reaching your goal?", help: "Say everything. Example: (time-not liking training-liking food-money-health problems-weak mindset-not being consistent-etc...)", type: "textarea", required: false },
      { id: "q15", label: "What drives you mentally to keep going after this fitness goal?", help: "Examples: (training with someone-the food I like in the diet-a workout that is not exhausting-etc......)", type: "textarea", required: true },
      { id: "q16", label: "What made you and pushed you to start now, and it was not there before, or why did you get close to starting now when you could have started long ago", help: "Examples: (my weight went up a lot-the money is available-weak willpower-etc......)", type: "textarea", required: true },
      { id: "q17", label: "Have you trained online before, or is this the first time? And what stopped you before", type: "textarea", required: true }
    ]},
    { id: "s4", title: "Health status", qs: [
      { id: "q18", label: "What is your family's inherited body type?", type: "checkbox", single: true, required: true, options: ["Heavy since childhood", "Thin", "Normal body"] },
      { id: "q19", label: "At school, was your body thin or leaning towards fat?", type: "radio", required: true, options: ["Thin", "Medium", "Fat", "Very obese"] },
      { id: "q20", label: "Which picture is closest to your current body shape?", type: "radio", required: true, options: [
        "Posture deviations or something extra, extra body fat and wants to add muscle",
        "Hard Gainer, thin and wants to gain weight and add muscle",
        "Heavy and wants to lose fat and add muscle",
        "Skinny Fat, thin with extra fat and wants to fix body shape"
      ],
        optionImages: ["img/form-body-opt1.jpg", "img/form-body-opt2.jpg", "img/form-body-opt3.jpg", "img/form-body-opt4.jpg"] }
    ]},
    { id: "s5", title: "Health status", qs: [
      { id: "q21", label: "Do you suffer from low or high blood pressure?", type: "radio", required: true, options: ["Normal", "High", "Low", "I don't know"] },
      { id: "q22", label: "Are there any health problems? Injuries? Operations? Or anything else?", type: "textarea", required: true },
      { id: "q23", label: "Do you have any current or previous injury, or a small problem that stops the body from moving ideally?", type: "radio", required: true, options: ["Yes", "No"] },
      { id: "q24", label: "If you have pain in any area or feel any problem, write it in detail.", type: "textarea", required: true },
      { id: "q25", label: "If you had an old injury, or were treated for it, or had an operation, I want to know whether you came back normally and all movements are allowed or not, and whether there is pain in some movements?", type: "textarea", required: true },
      { id: "q26", label: "If you have a condition like a disc problem for example, is its state now ongoing, and is the dizziness fine or not?", type: "textarea", required: true },
      { id: "q27", label: "Have you been checked by a doctor before or not?", type: "textarea", required: false },
      { id: "q28", label: "If you were checked by a doctor, what did your doctor say about training... are some movements forbidden or is everything allowed? (mention the diagnosis)", type: "textarea", required: true },
      { id: "q29", label: "Is there anything you are not allowed to do if you go back to training after the injury or operation?", type: "textarea", required: true },
      { id: "q30", label: "If you train, are there problems in a workout, or pain in a certain movement or a certain exercise? Even if there is an exercise you cannot do comfortably", type: "textarea", required: true },
      { id: "q31", label: "How is your heart rate?", type: "text", required: true }
    ]},
    { id: "s6", title: "Fitness goal and home fitness test", qs: [
      { id: "q32", label: "What is the fitness goal?", type: "checkbox", single: true, required: true, options: [
        "Thin and wants to gain and reach the ideal body",
        "Lose fat and have a good body shape",
        "Not thin and not fat, just wants to fix my body shape and add muscle and lose fat and the body shape to be tight"
      ] },
      { id: "q33", label: "When do you want your training time to be during the day? What time?", type: "text", required: true },
      { id: "q34", label: "How do you plan to train?", type: "checkbox", single: true, required: true, options: [
        "In the gym", "At home", "Running or cardio 3 times or more a week", "I won't train at all and will rely on food only"
      ] },
      { id: "q35", label: "If you will train at home, what suits you? You can upload pictures if you like.", type: "checkbox", single: true, required: true, options: [
        "Resistance bands only", "Dumbbells only", "Resistance bands and dumbbells (and this is the best choice for training at home)", "I will train in the gym, preferably"
      ] },
      { id: "q36", image: "img/form-pushup.jpg", label: "How many push-ups can you do continuously?", type: "text", required: true, inputmode: "numeric" },
      { id: "q37", image: "img/form-situp.jpg", label: "How many sit-ups can you do continuously?", type: "text", required: true, inputmode: "numeric" },
      { id: "q38", image: "img/form-pullup.jpg", label: "How many pull-ups can you do continuously?", type: "text", required: true, inputmode: "numeric" },
      { id: "q39", image: "img/form-squat.jpg", label: "How many squats can you do continuously?", type: "text", required: true, inputmode: "numeric" },
      { id: "q40", image: "img/form-benchpress.jpg", label: "What is the heaviest weight you can lift with the bar in the flat barbell chest press exercise and reach muscle failure at 10 reps, meaning you cannot get any extra rep", type: "text", required: true },
      { id: "q41", image: "img/form-legpress.jpg", label: "What is the heaviest weight you can lift including the total of the leg press plates in the exercise and reach muscle failure at 10 reps, meaning you cannot get any extra rep", type: "text", required: true },
      { id: "q42", image: "img/form-treadmill.jpg", label: "How many minutes can you run at a medium speed (after the warm-up) until you get tired? Example: walking for half an hour at a fast pace and then you get tired? Or at most 10 minutes and you get tired... so state the duration and the effort it takes", type: "text", required: true },
      { id: "q43", label: "Have you trained before?", type: "checkbox", single: true, required: true, options: ["No", "Yes"] },
      { id: "q44", label: "For how many years have you been training?", type: "checkbox", single: true, required: true, options: [
        "Continuous and regular athlete", "I have never played sports", "Practiced sport for a short period and was not continuous", "Something else"
      ] },
      { id: "q45", label: "Which of these systems do you like in your training? This is related to your comfort or your love for a certain training style", type: "checkbox", single: true, required: true, options: [
        "Push-Pull-Legs", "Muscles", "Bro Split", "Arnold Splite", "Upper-Lower", "Full Body"
      ] },
      { id: "q46", label: "How many months or years have you trained in your life, on and off, and over what period? (If it is your first time in the gym, tell me) Example: if you trained this year 3 months on and off and last year continuously, then your total training is 6 months over the two years", type: "textarea", required: true },
      { id: "q47", label: "How many months have you trained continuously until now? (If you stopped training and will start again, tell me) Example: if you started training 3 months ago and are continuing until now, you will write about 3 months", type: "textarea", required: true },
      { id: "q48", label: "If you are continuing to train now, how many days a week do you currently train?", type: "checkbox", single: true, required: true, options: [
        "First time starting training", "Training 1-2 a week", "Training 3 days a week", "Training 4 days a week",
        "Training 5 days a week", "Training 6 days a week", "Training 5-6 days a week, twice a day"
      ] },
      { id: "q49", label: "What is the current training type you follow?", type: "checkbox", single: true, required: true, options: [
        "Push-Pull-Leg", "Muscles", "Pro Split", "Arnold Split", "Upper-Lower", "I don't train at all"
      ] },
      { id: "q50", label: "How many exercises a week for the big muscle? Consecutive for the muscle (back and chest)", type: "checkbox", single: true, required: true, options: ["2", "3", "4", "5", "6", "7", "8", "more"] },
      { id: "q51", label: "How many exercises a week for the small muscle? Consecutive for the muscle (biceps and shoulders)", type: "checkbox", single: true, required: true, options: ["1", "2", "3", "4", "5", "6", "more"] }
    ]},
    { id: "s7", title: "Nutrition and habits", desc: "The past and the present, so I know where you stand and we move from that point forward, and I build the plan on it correctly so it is not too easy for you and too light... or too hard and not suitable for you. So please answer the previous questions accurately.....complete the answers so you don't feel like you liked it more than that", qs: [
      { id: "q52", label: "I liked the style of the questions / continue, and if there is anything to add", type: "radio", required: true, options: ["Continue, and I liked the style of the questions", "Continue, and the rest is up to God"] },
      { id: "q53", label: "If you were checked by a doctor, what did the doctor say in detail? Meaning what exactly did they tell you to avoid? And in case you have an injury", type: "text", required: true },
      { id: "q54", label: "Is there an allergy to a certain type of food?", type: "text", required: true },
      { id: "q55", label: "Is there a certain food that upsets your stomach and gives you irritable bowel? And if so, which food upsets your stomach, please record it here.", type: "text", required: true },
      { id: "q56", label: "How many meals a day do you like to eat?", type: "checkbox", single: true, required: true, options: ["2", "3", "4", "5", "6"] },
      { id: "q57", label: "Are there types of food you do not like? What are they, so I avoid them in the diet? If everything is fine then....that is better and will give a faster result", type: "text", required: true },
      { id: "q58", label: "What is the food you love most and whose taste you enjoy? Whether it fits the diet or not (chicken-fish-pizza-burger-mahshi-bechamel-and-juice)", type: "text", required: true },
      { id: "q59", label: "Do you prefer variety in your diet or sticking to a fixed plan?", type: "text", required: true },
      { id: "q60", label: "Do you drink water at a normal rate or not?", type: "checkbox", single: true, required: true, options: ["1 litre or less", "2 litres or less", "3 litres or less", "4 litres or less", "More than 4 litres"] },
      { id: "q61", label: "When do you like your first meal?", type: "checkbox", single: true, required: true, options: ["As soon as I wake up", "Two hours after I wake up", "A quarter of an hour after I wake up", "More than that"] },
      { id: "q62", label: "How much have you been eating lately? How many meals and how much in each meal....details matter", type: "textarea", required: true },
      { id: "q63", label: "When you eat a lot, how does your body benefit?", type: "checkbox", single: true, required: true, options: ["I gain very fast", "I gain but slowly", "Nothing changes", "I gain and I can lose"] },
      { id: "q64", label: "What is your relationship with food?", type: "checkbox", single: true, required: true, options: ["I get hungry fast", "I cannot eat a lot quickly", "My nature is normal and I do not face a problem sticking to set food amounts"] },
      { id: "q65", label: "Do you want the weight loss to be very fast because of a certain occasion or something important? It is better not to rush", type: "checkbox", single: true, required: true, options: ["Keep it slow", "Normal weight loss (and this is the best choice if you are in a hurry for the result)"] },
      { id: "q66", label: "If it is possible to get supplements with you / within limits, so I can determine the types of supplements that suit you (and this is not optional but a faster result and getting better results)", type: "text", required: true },
      { id: "q67", label: "The financial budget for food? A trial question to know the ability to cover food expenses", type: "radio", required: true, options: [
        "Chicken and meat once a day, maximum 100 grams",
        "Chicken and meat once a day, maximum 200 grams",
        "Chicken and meat twice a day, maximum 200 grams each time",
        "Chicken and meat, and possibly something else"
      ] },
      { id: "q68", label: "How much do you know about training and nutrition science?", type: "radio", required: true, options: [
        "Completely new, I know nothing in the field",
        "I have information about it from social media",
        "I have below-average experience, I listen to many people and look up information",
        "Medium experience, I read books and articles",
        "Good experience, I read books and take courses and understand a lot in the field and I have experience and strength",
        "Excellent experience, a teacher with me, I have certificates and books I have read for many years and I train"
      ] }
    ]},
    { id: "s8", title: "Path and tracking (optional)", qs: [
      { id: "q69", label: "It is preferable to do a vitamin D test / and if the weight is very high and there is severe obesity, or very thin, then it is preferable to do a thyroid test and male and female hormones and Free Test, Total Test, T3, T4, Estrogen Lipid Profile / it will be very important if the fat percentage is very high to do these tests: Cholesterol Total, HDL, LDL, VLDL, Triglycerides,", type: "textarea", required: true },
      { id: "q70", label: "If you do any tests, please add them here.", type: "photo", required: false, photos: ["Any tests you have done"] },
      { id: "q71", label: "Body photos (very necessary for the change) and please make sure to wear suitable clothes like the two photos and trousers, and completely avoid wearing any underwear in the photos", type: "photo", required: true, photos: ["Front", "Back", "Side"] },
      { id: "q72", image: "img/form-measure.png", imageTall: true, label: "Measurements", type: "measures", required: true, options: ["Chest circumference (cm)", "Arm circumference (cm)", "Waist circumference (cm)", "Hips circumference (cm)", "Neck circumference (cm)"] },
      { id: "q73", label: "Photos of the supplements you have, if any. Gather all the supplements you have and put them in one photo, and the most important thing is that the supplement name and its brand are clear", type: "photo", required: false, photos: ["One photo of all your supplements, with the name and brand visible"] },
      { id: "q74", label: "Photos of the equipment available for training at home, or the limited gym equipment, example (dumbbells - resistance bands - available bars) in one photo", type: "photo", required: false, photos: ["One photo of your available equipment (dumbbells - resistance bands - bars)"] },
      { id: "q75", label: "Any previous tests.", type: "photo", required: false, photos: ["Any previous tests"] },
      { id: "q76", label: "InBody analysis: if it is available, do an InBody analysis and send its photo here, and if it is not available at all, no problem", type: "photo", required: false, photos: ["InBody result photo if available"] }
    ]}
  ]
};
