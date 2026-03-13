import { useReducer, useState, useMemo, useCallback } from "react";
import useFetchPhotos from "../hooks/useFetchPhotos";
import PhotoCard from "./PhotoCard";
import { favouritesReducer, initialState } from "../reducer/favouritesReducer";

export default function Gallery() {

  const { photos, loading, error } = useFetchPhotos();

  const [state, dispatch] = useReducer(
    favouritesReducer,
    initialState
  );

  const [search, setSearch] = useState("");

  const handleSearch = useCallback((e) => {
    setSearch(e.target.value);
  }, []);

  const filteredPhotos = useMemo(() => {

    return photos.filter(photo =>
      photo.author
        .toLowerCase()
        .includes(search.toLowerCase())
    );

  }, [photos, search]);

  if (loading) {
    return (
      <p className="text-center text-lg mt-10">
        Loading photos...
      </p>
    );
  }

  if (error) {
    return (
      <p className="text-center text-red-500">
        {error}
      </p>
    );
  }

  return (

    <div className="max-w-7xl mx-auto">

      <input
        type="text"
        placeholder="Search photos by author..."
        className="w-full p-3 mb-8 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        onChange={handleSearch}
      />

      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">

        {filteredPhotos.map(photo => (

          <PhotoCard
            key={photo.id}
            photo={photo}
            dispatch={dispatch}
            favourites={state.favourites}
          />

        ))}

      </div>

    </div>

  );
}