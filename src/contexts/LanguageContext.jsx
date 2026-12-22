import { createContext, useContext, useEffect, useState } from "react";

const LanguageContext = createContext();

const translations = {
  EN: {
    home: "Home",
    dishes: "Dishes",
    aboutUs: "About Us",
    gym: "Gym",
    events: "Events",
    subscription: "Subscription",
    pages: "Pages",
    utilityPages: "Utility Pages",
    pay: "Pay",
    yourCart: "Your Cart",
    login: "Login",
    calendar: "Calendar",
    register: "Register",
    followUs: "Follow Us On",
    customerReviews: "What our customers say",
    languageSwitch: "Language switch",
  },
  SV: {
    home: "Hem",
    dishes: "Maträtter",
    aboutUs: "Om oss",
    gym: "Gym",
    events: "Evenemang",
    subscription: "Prenumeration",
    pages: "Sidor",
    utilityPages: "Verktygssidor",
    pay: "Betala",
    yourCart: "Din varukorg",
    login: "Logga in",
    calendar: "Kalender",
    register: "Registrera",
    followUs: "Följ oss",
    customerReviews: "Vad våra kunder tycker",
    languageSwitch: "Språkväljare",
  },
};

const swedishText = {
  "Wholesome flavors, redefined.": "Nyttiga smaker på ett nytt sätt.",
  "GANDOM OFFERS HEALTHY TASTY MEALS NATURALLY RICH IN PROTEIN AND FIBRE ROOTED IN TRADITION":
    "GANDOM ERBJUDER HÄLSOSAMMA OCH SMAKRIKA MÅLTIDER, NATURLIGT RIKA PÅ PROTEIN OCH FIBRER, MED RÖTTER I TRADITIONEN",
  "100% Fresh Vegetables": "100 % färska grönsaker",
  "High Quality Ingredients": "Ingredienser av hög kvalitet",
  "No Chemical Preservatives": "Inga kemiska konserveringsmedel",
  "Natural Protein & Fiber": "Naturligt protein och fibrer",
  "No Artificial Colors": "Inga konstgjorda färgämnen",
  "Made With Olive Oil": "Tillagade med olivolja",
  "WHOLESOME FOOD INSPIRED BY AUTHENTIC RECIPES CRAFTED FOR TODAY’S GATHERING AND ENJOYMENT":
    "NÄRINGSRIK MAT INSPIRERAD AV AUTENTISKA RECEPT, SKAPAD FÖR DAGENS GEMENSKAP OCH NJUTNING",
  "Browse Our Healthy Lifestyle": "Upptäck vår hälsosamma livsstil",
  "Soups": "Soppor",
  "Desserts": "Desserter",
  "Waffles": "Våfflor",
  "Side Dishes": "Tillbehör",
  "Pickles and Snacks": "Inläggningar och snacks",
  "Order it Here": "Beställ här",
  "You can place your order through one of the channels below.":
    "Du kan beställa via någon av kanalerna nedan.",
  "Order through Gandom": "Beställ via Gandom",
  "Order through Foodora": "Beställ via Foodora",
  "Place your Gandom order for 5+ dishes or catering starting at 10 dishes.":
    "Beställ minst 5 rätter eller catering från 10 rätter via Gandom.",
  "For single orders (under 5 items), please order via Foodora.":
    "För enstaka beställningar (färre än 5 rätter), beställ via Foodora.",
  "Healthy catering for": "Hälsosam catering för",
  "every occasion": "alla tillfällen",
  "Discover More": "Upptäck mer",
  "More About Us": "Mer om oss",
  "Every dish is made with": "Varje rätt tillagas med",
  "love, passion, and the": "kärlek, passion och",
  "warmth of home.": "hemmets värme.",
  "Eat Better Every Week": "Ät bättre varje vecka",
  "Subscribe": "Prenumerera",
  "All-natural, high-protein": "Helt naturliga, proteinrika",
  "meals to refuel before and": "måltider för ny energi före och",
  "after your workout.": "efter träningen.",
  "What our customers say": "Vad våra kunder tycker",
  "Events and": "Evenemang och",
  "Special Promotions": "Specialerbjudanden",
  "Caterings": "Catering",
  "Special Promotions & Events": "Specialerbjudanden och evenemang",
  "Whether you're hosting a family gathering, a corporate event, or a special celebration, Gandom brings fresh, wholesome food straight to your table. Our dishes are made with natural ingredients, rich flavor, and the same care that defines everything we create. From comforting soups to aromatic desserts and protein-packed waffles, we offer a menu designed to fit every occasion. We create a tailored experience based on your needs from small groups to larger events. You choose the dishes, and we prepare everything so you can focus on enjoying the moment. Our team is here to help you craft a menu that suits your taste, your guests, and your celebration. If you'd like to book our catering service, simply contact us and we'll guide you through the options, availability, and recommendations. We're here to make your event memorable, delicious, and effortless from start to finish.":
    "Oavsett om du planerar en familjesammankomst, ett företagsevenemang eller ett särskilt firande levererar Gandom fräsch och näringsrik mat direkt till ditt bord. Våra rätter tillagas med naturliga ingredienser, fylliga smaker och samma omsorg som präglar allt vi skapar. Från värmande soppor och smakrika desserter till proteinrika våfflor erbjuder vi en meny för alla tillfällen.\n\nVi anpassar upplevelsen efter dina behov, från mindre sällskap till större evenemang. Du väljer rätterna, så ordnar vi resten medan du njuter av stunden. Vårt team hjälper dig gärna att sätta ihop en meny som passar din smak, dina gäster och ditt firande.\n\nKontakta oss om du vill boka catering, så berättar vi om alternativen, tillgängligheten och våra rekommendationer. Vi vill göra ditt evenemang minnesvärt, gott och enkelt från början till slut.",
  "At Gandom, we love celebrating meaningful moments. That's why we create special edition packaging for holidays and festive occasions from heart-shaped containers for Valentine's Day to Christmas tree-shaped jars for the holiday season. Each design adds a unique touch to our dishes, turning every serving into a thoughtful and memorable gift. Our festive packaging is perfect for sharing with loved ones, surprising a friend, or adding a warm, joyful detail to your celebrations. And if you're looking for larger orders whether for corporate gifts, school events, or end-of-year presents our team is here to help. Simply contact us to discuss quantities, customization options, and availability. We'll make sure your special moments taste as beautiful as they look.":
    "På Gandom tycker vi om att fira betydelsefulla stunder. Därför tar vi fram specialförpackningar för högtider och festliga tillfällen – från hjärtformade askar till alla hjärtans dag till burkar formade som julgranar. Varje design ger rätterna en personlig prägel och gör varje portion till en omtänksam och minnesvärd gåva.\n\nVåra festförpackningar passar perfekt att dela med nära och kära, överraska en vän med eller ge firandet en varm och glädjefylld detalj. Behöver du en större beställning för företagspresenter, skolevenemang eller julgåvor hjälper vårt team dig gärna. Kontakta oss för att prata om antal, anpassningar och tillgänglighet. Vi ser till att dina speciella stunder smakar lika fint som de ser ut.",
  "You can place your order easily through our website.":
    "Du kan enkelt beställa via vår webbplats.",
  "During checkout, you'll have the option to add a specific message for your order.":
    "I kassan kan du lägga till ett särskilt meddelande till din beställning.",
  "If you prefer, you can also contact us directly and our team will be happy to assist you personally.":
    "Du kan också kontakta oss direkt, så hjälper vårt team dig gärna personligen.",
  "The Story Of": "Berättelsen om",
  "About Us": "Om oss",
  "Countries through which she traveled learning the secrets of each cuisine.":
    "Länder där hon reste och lärde sig varje köks hemligheter.",
  "Gandom": "Gandom",
  "Studies": "Studier",
  "Travels": "Resor",
  "Volunteer": "Engagemang",
  "Creation": "Skapandet",
  "A journey of passion, family, and wholesome food.":
    "En resa fylld av passion, familj och näringsrik mat.",
  "The story of how “Gandom” came to life is a heartfelt journey, born from the love and shared dreams of a mother and her two daughters. The mother has always had a deep passion for foods that are not only delicious but also nutritionally rich and steeped in history. She aimed to craft meals for her daughters that fuelled their daily school routines, brought them joy in eating, and expressed her love, while also allowing her to follow her own passion for cooking.":
    "Berättelsen om hur Gandom föddes är en varm resa som växte fram ur kärleken och de gemensamma drömmarna hos en mamma och hennes två döttrar. Mamman har alltid älskat mat som inte bara är god, utan också näringsrik och förankrad i historia. Hon ville laga mat till sina döttrar som gav dem energi under skoldagen, gjorde måltiderna glädjefyllda och visade hennes kärlek – samtidigt som hon fick följa sin egen passion för matlagning.",
  "She attended culinary classes, studied nutrition, and actively participated in cooking workshops. She traveled around the world and did volunteer work in well known traditional kitchens to learn recipe secrets and gather inspiration from different cultures. Driven by her passion, she volunteered in kitchens around the world, collecting traditional recipes. She blended these timeless recipes with the rich flavors of her Persian culture to create dishes that are both traditional and modern, nutrient dense, preservative free, organic, and made with fresh ingredients.":
    "Hon gick matlagningskurser, studerade näringslära och deltog aktivt i matlagningsworkshoppar. Hon reste runt i världen och arbetade ideellt i välkända traditionella kök för att lära sig recepten och inspireras av olika kulturer. Med passionen som drivkraft samlade hon traditionella recept från kök världen över. Hon förenade dessa tidlösa recept med de rika smakerna från sin persiska kultur och skapade rätter som är både traditionella och moderna, näringsrika, fria från konserveringsmedel, ekologiska och tillagade med färska ingredienser.",
  "Her daughters, both combining engineering expertise with an entrepreneurial mindset, decided to turn this family passion into a business. They remember the joy, love, and distinct taste of these healthy meals and want to share that experience. They aim to bring meals to everyone’s table that are rooted in history, balanced in health, and full of joy and energy. With all their heart, the company strives to offer meals made with fresh, eco friendly oils and natural ingredients, rich in protein, for its consumers.":
    "Hennes döttrar, som förenar ingenjörskunskap med ett entreprenörskap, bestämde sig för att göra familjens passion till ett företag. De minns glädjen, kärleken och de unika smakerna i de hälsosamma måltiderna och vill dela upplevelsen med fler. De vill erbjuda alla mat med historiska rötter, god balans och massor av glädje och energi. Med stort engagemang strävar företaget efter att erbjuda måltider med färska, miljövänliga oljor och naturliga, proteinrika ingredienser.",
  "The name “Gandom” is deeply meaningful in Persian culture. It stands for nourishment, blessing, and everyday sustenance. The golden color of wheat fields brings to mind happiness, health, and abundance. We warmly invite you to a table full of wholesome and delicious food, where “Gandom” brings moments of pure enjoyment and well being.":
    "Namnet ”Gandom” har en djup betydelse i den persiska kulturen. Det står för näring, välsignelse och livets dagliga bröd. Vetefältens gyllene färg för tankarna till lycka, hälsa och överflöd. Du är varmt välkommen till ett bord fyllt av näringsrik och god mat, där ”Gandom” skapar stunder av ren njutning och välbefinnande.",
  "Your": "Din",
  "Cart": "varukorg",
  "Free": "Gratis",
  "Your Cart": "Din varukorg",
  "Ordered Items": "Beställda varor",
  "Your cart is empty.": "Din varukorg är tom.",
  "Select Date & Time": "Välj datum och tid",
  "Order Total": "Ordersumma",
  "Subtotal": "Delsumma",
  "Delivery fee": "Leveransavgift",
  "Estimated Total": "Uppskattad totalsumma",
  "Tax Included": "Inklusive moms",
  "Standard delivery is 50 SEK. Delivery is free on orders over 500 SEK.":
    "Standardleverans kostar 50 kr. Fri leverans vid beställningar över 500 kr.",
  "Scheduled Delivery": "Schemalagd leverans",
  "Please select a delivery date and time.": "Välj datum och tid för leveransen.",
  "Continue shopping": "Fortsätt handla",
  "Continue Shopping": "Fortsätt handla",
  "Checkout": "Till kassan",
  "Cancel Order": "Avbryt beställningen",
  "Cancel this order? This will remove all items and your selected delivery time.":
    "Avbryt beställningen? Alla varor och den valda leveranstiden tas bort.",
  "Your cart is empty. Add items before checking out.":
    "Varukorgen är tom. Lägg till varor innan du går till kassan.",
  "Please select a delivery date and time before checking out.":
    "Välj datum och tid för leveransen innan du går till kassan.",
  "Failed to load delivery slots. Please try again later.":
    "Det gick inte att läsa in leveranstiderna. Försök igen senare.",
  "No delivery slots available for this date.": "Inga leveranstider finns tillgängliga detta datum.",
  "Your selected delivery time is no longer available. Please choose another time.":
    "Den valda leveranstiden är inte längre tillgänglig. Välj en annan tid.",
  "Checking delivery date availability...": "Kontrollerar tillgängliga leveransdatum...",
  "Some delivery dates could not be checked. Please refresh and try again.":
    "Vissa leveransdatum kunde inte kontrolleras. Uppdatera sidan och försök igen.",
  "Your order": "Din beställning",
  "Standard delivery": "Standardleverans",
  "Total": "Totalt",
  "Choose your payment option": "Välj betalningsmetod",
  "Review and Order": "Granska och beställ",
  "Page Not Found": "Sidan hittades inte",
  "The page you are looking for doesn&apos;t exist or may have been moved.":
    "Sidan du söker finns inte eller kan ha flyttats.",
  "Back to Home": "Till startsidan",
  "Browse Dishes": "Visa maträtter",
  "Product Details": "Produktinformation",
  "Ingredients": "Ingredienser",
  "Additional Information": "Ytterligare information",
  "Nutritional Information": "Näringsinformation",
  "Nutrient": "Näringsämne",
  "Amount": "Mängd",
  "Notes": "Anteckningar",
  "Out of Stock": "Slut i lager",
  "Few left": "Få kvar",
  "Maximum stock reached": "Maximalt lagersaldo uppnått",
  "View": "Visa",
  "Healthy flavors, redefined.": "Nyttiga smaker på ett nytt sätt.",
  "The Perfect Partner for Every Workout": "Den perfekta följeslagaren till varje träningspass",
  "Gym vending machine": "Varuautomat på gymmet",
  "Soup at the gym": "Soppa på gymmet",
  "Gym waffle": "Gymvåffla",
  "Healthy": "Hälsosamt",
  "Your workout doesn’t start or end at the gym — it begins with what you eat. Proper nutrition before, during, and after exercise is key to performance and recovery. Before training, your body needs energy from complex carbohydrates and proteins to prepare your muscles for exertion. During your workout, it’s important to stay fueled and hydrated to maintain strength and focus. Afterward, a meal rich in protein and natural nutrients helps rebuild muscle tissue and restore balance.":
    "Träningen börjar inte eller slutar inte på gymmet – den börjar med det du äter. Rätt näring före, under och efter träningen är avgörande för prestation och återhämtning. Före passet behöver kroppen energi från komplexa kolhydrater och protein för att förbereda musklerna. Under träningen är det viktigt att fylla på med energi och vätska för att behålla styrka och fokus. Efteråt hjälper en måltid rik på protein och naturliga näringsämnen till att återuppbygga muskelvävnad och återställa balansen.",
  "Gandom meals and snacks are carefully crafted to support each of these stages. Our high-protein waffles make a great pre- or post-workout option, giving you quick energy without processed sugars. Our soups and porridges provide slow-release carbohydrates and plant-based protein to keep you full and nourished. Whether you’re building strength, improving endurance, or just staying active, Gandom gives you the nutrition you need to perform at your best — naturally.":
    "Gandoms måltider och mellanmål är omsorgsfullt framtagna för att stödja kroppens behov i varje steg. Våra proteinrika våfflor passar utmärkt före eller efter träningen och ger snabb energi utan raffinerat socker. Våra soppor och grötar ger långsamma kolhydrater och växtbaserat protein som håller dig mätt och ger näring. Oavsett om du bygger styrka, förbättrar uthålligheten eller bara håller dig aktiv får du den näring du behöver för att prestera på topp – helt naturligt.",
  "And now, enjoying your favorite Gandom products is easier than ever. Our vending machines will be available in gyms across the city, so you can grab a wholesome, protein-rich meal or snack right where you train. Whether you’re finishing a workout or preparing to start one, you’ll always have access to real, healthy food — made for movement and ready when you are.":
    "Nu blir det enklare än någonsin att njuta av dina Gandom-favoriter. Våra varuautomater kommer att finnas på gym runt om i staden, så att du kan köpa en näringsrik, proteinrik måltid eller ett mellanmål direkt där du tränar. Oavsett om du just avslutat ett pass eller är på väg att börja finns god och hälsosam mat nära till hands – skapad för rörelse och redo när du är.",
  "Calories": "Kalorier",
  "Protein": "Protein",
  "Fat": "Fett",
  "Carbohydrates": "Kolhydrater",
  "Fiber": "Fibrer",
  "Sugars": "Sockerarter",
  "Sodium": "Natrium",
  "Soup": "Soppa",
  "Dessert": "Dessert",
  "Waffle": "Våffla",
  "Side Dish": "Tillbehör",
  "How It Works": "Så fungerar det",
  "Simple weekly meal plans with a fixed delivery day and the freedom to pause or cancel anytime.":
    "Enkla veckomenyer med en fast leveransdag och friheten att pausa eller avsluta när du vill.",
  "Choose a plan": "Välj en plan",
  "Pick a weekly meal option that fits your routine, such as 5 or 10 meals a week.":
    "Välj ett veckoupplägg som passar din vardag, till exempel 5 eller 10 måltider i veckan.",
  "Pick your dishes": "Välj dina maträtter",
  "Select your preferred dishes and dietary customizations for the week.":
    "Välj dina favoriträtter och eventuella kostanpassningar för veckan.",
  "Get weekly delivery": "Få leverans varje vecka",
  "Receive your meals on a fixed delivery day, with flexibility to pause or cancel anytime.":
    "Få dina måltider på en fast leveransdag. Du kan pausa eller avsluta när du vill.",
  "Great for busy weeks or solo meals.": "Perfekt för hektiska veckor eller måltider för en person.",
  "Ideal for households or full-week meal prep.":
    "Passar hushåll eller dig som vill förbereda veckans måltider.",
  "Fixed delivery day • Pause or cancel anytime • Prices to be confirmed":
    "Fast leveransdag • Pausa eller avsluta när du vill • Priser bekräftas senare",
  "• Fixed weekly delivery day": "• Fast leveransdag varje vecka",
  "• Pause or cancel anytime": "• Pausa eller avsluta när du vill",
  "Plan Options": "Välj abonnemang",
  "FAQ": "Vanliga frågor",
  "Join the Weekly Subscription": "Bli veckokund",
  "Submit your details and we will contact you to confirm your plan and delivery day.":
    "Skicka in dina uppgifter så kontaktar vi dig för att bekräfta abonnemang och leveransdag.",
  "Thank you for signing up!": "Tack för din anmälan!",
  "We received your request for": "Vi har tagit emot din förfrågan om",
  "and will contact you soon.": "och kontaktar dig snart.",
  "Submit another request": "Skicka en ny förfrågan",
  "Request Subscription": "Skicka abonnemangsförfrågan",
  "Submitting...": "Skickar...",
  "Preferred Plan": "Önskat abonnemang",
  "Name": "Namn",
  "Email": "E-post",
  "Phone": "Telefon",
  "Your full name": "Ditt fullständiga namn",
  "5 Meals / Week (Price to be confirmed)": "5 måltider per vecka (pris bekräftas senare)",
  "10 Meals / Week (Price to be confirmed)": "10 måltider per vecka (pris bekräftas senare)",
  "Price to be confirmed": "Pris bekräftas senare",
  "5 Meals / Week": "5 måltider per vecka",
  "10 Meals / Week": "10 måltider per vecka",
  "Fixed weekly delivery day": "Fast leveransdag varje vecka",
  "Pause or cancel anytime": "Pausa eller avsluta när som helst",
  "Please fill in your name, email, and phone number.":
    "Fyll i namn, e-postadress och telefonnummer.",
  "Please enter a valid email address.": "Ange en giltig e-postadress.",
  "Could not submit your request right now. Please try again.":
    "Det gick inte att skicka din förfrågan. Försök igen.",
  "How does billing work right now?": "Hur fungerar betalningen just nu?",
  "Can I pause or cancel my subscription?": "Kan jag pausa eller avsluta abonnemanget?",
  "Is there a fixed delivery day?": "Har ni en fast leveransdag?",
  "There is no automatic recurring charge yet. We collect your sign-up request and reach out directly to confirm plan details and pricing.":
    "Ingen automatisk återkommande debitering görs ännu. Vi tar emot din förfrågan och kontaktar dig för att bekräfta abonnemang och pris.",
  "Yes, you can pause or cancel anytime before your weekly cutoff.":
    "Ja, du kan pausa eller avsluta när som helst före veckans sista ändringstid.",
  "Yes, deliveries run on a set weekly schedule, which we will confirm with you when following up on your request.":
    "Ja, leveranserna följer ett fast veckoschema. Vi bekräftar schemat när vi kontaktar dig.",
  "Welcome back!": "Välkommen tillbaka!",
  "Login successful. Welcome to Gandom!": "Inloggningen lyckades. Välkommen till Gandom!",
  "Continuing as Guest": "Fortsätt som gäst",
  "Log in": "Logga in",
  "Your Account": "Ditt konto",
  "Email is required": "E-postadress krävs",
  "Email format is invalid": "E-postadressen har ett ogiltigt format",
  "Password is required": "Lösenord krävs",
  "Password must be at least 6 characters long.":
    "Lösenordet måste innehålla minst 6 tecken.",
  "Password": "Lösenord",
  "Forgot your password?": "Glömt lösenordet?",
  "Enter your account email": "Ange e-postadressen för ditt konto",
  "Sending...": "Skickar...",
  "Send reset link": "Skicka återställningslänk",
  "Back to Sign in": "Tillbaka till inloggningen",
  "Signing in...": "Loggar in...",
  "Sign in": "Logga in",
  "New Customer?": "Ny kund?",
  "Register here": "Registrera dig här",
  "Or": "Eller",
  "continue as guest": "fortsätt som gäst",
  "Invalid email or password.": "Felaktig e-postadress eller lösenord.",
  "Too many login attempts. Please wait a minute before trying again.":
    "För många inloggningsförsök. Vänta en minut och försök igen.",
  "If an account exists with that email, a password reset link has been sent.":
    "Om det finns ett konto med den e-postadressen har en länk för lösenordsåterställning skickats.",
  "Failed to send reset link. Please try again.":
    "Det gick inte att skicka återställningslänken. Försök igen.",
  "Reset Password": "Återställ lösenord",
  "New Password": "Nytt lösenord",
  "Confirm New Password": "Bekräfta nytt lösenord",
  "Resetting...": "Återställer...",
  "Invalid or missing reset link.": "Ogiltig eller saknad återställningslänk.",
  "Password must be at least 8 characters.":
    "Lösenordet måste innehålla minst 8 tecken.",
  "Passwords do not match.": "Lösenorden matchar inte.",
  "Password has been reset successfully.": "Lösenordet har återställts.",
  "Invalid or expired reset link.": "Ogiltig eller utgången återställningslänk.",
  "This password is too common.": "Det här lösenordet är för vanligt.",
  "This password is too short. It must contain at least 8 characters.":
    "Lösenordet är för kort. Det måste innehålla minst 8 tecken.",
  "Confirming your delivery address...": "Bekräftar din leveransadress...",
  "Going to delivery address page...": "Går vidare till leveransadressen...",
  "Create your Gandom account": "Skapa ditt Gandom-konto",
  "and enjoy a personalized experience, exclusive offers, and faster ordering all designed to make your healthy eating journey easier and more delicious.":
    "och få en personlig upplevelse, exklusiva erbjudanden och snabbare beställningar – allt för att göra det enklare och godare att äta hälsosamt.",
  "Home Page": "Startsida",
  "Thank you for": "Tack för",
  "your purchase": "ditt köp",
  "Pay": "Betala",
  "Pages": "Sidor",
  "Utility Pages": "Verktygssidor",
  "Login": "Logga in",
  "Register": "Registrera",
  "Calendar": "Kalender",
  "Follow Us On..": "Följ oss",
  "Gym": "Gym",
  "Events": "Evenemang",
  "Subscription": "Prenumeration",
};

const normalizeText = (text) => text.trim().replace(/\s+/g, " ");

const getInitialLang = () => {
  if (typeof window === "undefined") return "EN";
  const savedLanguage = window.localStorage.getItem("gandom-language");
  return savedLanguage === "SV" ? "SV" : "EN";
};

export const LanguageProvider = ({ children }) => {
  const [lang, setLangState] = useState(getInitialLang);

  const setLang = (newLang) => {
    setLangState(newLang);
    window.localStorage.setItem("gandom-language", newLang);
  };

  useEffect(() => {
    document.documentElement.lang = lang.toLowerCase();
    document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/;";
    document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; domain=${window.location.hostname}; path=/;`;
  }, [lang]);

  const t = translations[lang] || translations.EN;
  const translate = (text) => {
    if (typeof text !== "string" || lang !== "SV") return text;
    return swedishText[normalizeText(text)] || text;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, translate }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
