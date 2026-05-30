# TRAVEL PLANNER PROJECT REPORT

## 1. ABSTRACT
This is a web-based Travel Planner application built using ReactJS and Tailwind CSS. The main goal of this project is to make trip planning easy and stress-free for users. The application has a fully responsive layout that works beautifully on both computer monitors and small mobile phones. 

Instead of reloading the browser every time you click a link, the site uses a smart navigation bar to switch between pages instantly. It includes four main pages: a welcoming Home page, an About page explaining the app, an interactive Features page with a working packing checklist, and a Contact page with a fillable form.

## 2. TECHNOLOGIES USED
Here are the main tools I used to build this project:
* **ReactJS**: The core framework used to build the pages and handle the state logic.
* **Tailwind CSS**: Used to style the entire app with a blue theme and keep it mobile-friendly.
* **JavaScript**: The coding language used to handle the list features and page switching.

## 3. SYSTEM DESIGN
The project is organized into separate files inside a 'pages' folder. Everything is controlled by a master file called App.js.

Here is how the pages are set up:
* **App.js**: The main dashboard. It holds the navigation bar at the top and switches pages based on what the user clicks.
* **Home.js**: The welcome screen with a blue background, a plane emoji, and a summary of the website.
* **About.js**: A simple page explaining why travel planning should be simple and stress-free.
* **Features.js**: The active page where users can add travel items to a list and click to cross them off.
* **Contact.js**: A form where users can type their details. When submitted, it shows a "Thank you" confirmation.

## 4. KEY CODE SNIPPETS
Here is the core piece of code from App.js that handles switching between the 4 pages dynamically based on state:

```javascript
function App() {
  const [currentPage, setCurrentPage] = useState('home');

  return (
    <div className="bg-blue-600 min-h-screen">
      <nav className="flex justify-between items-center text-white py-4 px-6">
        <div className="font-bold">🗺️ TravelPlanner</div>
        <div className="space-x-6">
          <button onClick={() => setCurrentPage('home')}>Home</button>
          <button onClick={() => setCurrentPage('about')}>About</button>
          <button onClick={() => setCurrentPage('features')}>Features</button>
          <button onClick={() => setCurrentPage('contact')}>Contact</button>
        </div>
      </nav>

      {currentPage === 'home' && <Home />}
      {currentPage === 'about' && <About />}
      {currentPage === 'features' && <Features />}
      {currentPage === 'contact' && <Contact />}
    </div>
  );
}
```

