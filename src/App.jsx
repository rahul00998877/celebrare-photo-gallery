import Gallery from "./components/Gallery";

function App() {
  return (
    <div className="min-h-screen bg-gray-100">

      <header className="bg-white shadow-md">
        <h1 className="text-4xl font-bold text-center py-6 text-gray-800">
          Celebrare Photo Gallery
        </h1>
      </header>

      <main className="p-6">
        <Gallery />
      </main>

    </div>
  );
}

export default App;