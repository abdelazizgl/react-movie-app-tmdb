import { useState, useEffect } from "react";

const AddMovie = () => {
  const [movie, setMovie] = useState({
    title: "",
    description: "",
    releaseDate: "",
    image: null, // For storing the uploaded image
  });
  const [addedMovies, setAddedMovies] = useState([]);
  const [successMessage, setSuccessMessage] = useState(false);

  // Load movies from Local Storage on component mount
  useEffect(() => {
    const storedMovies = JSON.parse(localStorage.getItem("movies")) || [];
    setAddedMovies(storedMovies);
  }, []);

  // Save a new movie to Local Storage
  const saveMoviesToLocalStorage = (movies) => {
    localStorage.setItem("movies", JSON.stringify(movies));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();

    reader.onload = () => {
      setMovie((prev) => ({ ...prev, image: reader.result }));
    };

    if (file) {
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!movie.title || !movie.description) {
      alert("Veuillez remplir tous les champs obligatoires.");
      return;
    }

    const updatedMovies = [...addedMovies, movie];
    setAddedMovies(updatedMovies);
    saveMoviesToLocalStorage(updatedMovies);
    setSuccessMessage(true);
    setMovie({ title: "", description: "", releaseDate: "", image: null });

    // Clear the success message after 3 seconds
    setTimeout(() => setSuccessMessage(false), 3000);
  };

  return (
    <div className="flex flex-col items-center justify-center p-4 mt-4">
      <h1 className="text-3xl font-bold mb-4 text-center">Ajouter un Film</h1>
      {successMessage && (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-2 rounded mb-4 text-center">
          Film ajouté avec succès !
        </div>
      )}
      <form onSubmit={handleSubmit} className="w-full max-w-lg">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 text-center">
              Titre
            </label>
            <input
              type="text"
              required
              value={movie.title}
              onChange={(e) => setMovie({ ...movie, title: e.target.value })}
              className="mt-1 block w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-600"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 text-center">
              Description
            </label>
            <textarea
              required
              value={movie.description}
              onChange={(e) => setMovie({ ...movie, description: e.target.value })}
              rows="4"
              className="mt-1 block w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-600"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 text-center">
              Date de sortie
            </label>
            <input
              type="date"
              value={movie.releaseDate}
              onChange={(e) => setMovie({ ...movie, releaseDate: e.target.value })}
              className="mt-1 block w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-600"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 text-center">
              Image
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="mt-1 block w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-600"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-indigo-600 text-white px-6 py-2 rounded-md hover:bg-indigo-700"
          >
            Ajouter le film
          </button>
        </div>
      </form>

      {/* Display Added Movies */}
      {addedMovies.length > 0 && (
        <div className="mt-8">
          <h2 className="text-2xl font-bold mb-4 text-center">Films ajoutés</h2>
          <div className="flex flex-wrap justify-center">
            {addedMovies.map((movie, index) => (
              <div
                key={index}
                className="border rounded shadow-md p-4 m-4 w-72 text-center"
              >
                {movie.image && (
                  <img
                    src={movie.image}
                    alt={movie.title}
                    className="w-full h-60 object-cover rounded mb-2"
                  />
                )}
                <h3 className="font-bold text-lg mb-2">{movie.title}</h3>
                <p className="text-sm mb-2">{movie.description}</p>
                {movie.releaseDate && (
                  <p className="text-xs text-gray-500">
                    Date de sortie : {movie.releaseDate}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AddMovie;
