export default function PhotoCard({ photo, dispatch, favourites }) {

  const isFav = favourites.find(p => p.id === photo.id);

  return (

    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition duration-300">

      <img
        src={photo.download_url}
        alt={photo.author}
        className="h-56 w-full object-cover"
      />

      <div className="p-4 flex justify-between items-center">

        <p className="text-gray-700 font-medium">
          {photo.author}
        </p>

        <button
          className="text-xl"
          onClick={() =>
            dispatch({
              type: "TOGGLE_FAV",
              payload: photo
            })
          }
        >
          {isFav ? "❤️" : "🤍"}
        </button>

      </div>

    </div>

  );
}