import { useEffect, useState } from "react";

const App = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          "https://api.freeapi.app/api/v1/public/meals",
        );
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        const result = await response.json();
        setData(result);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);
  console.log(data?.data?.data);
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Error: {error}
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-linear-to-br from-orange-50 to-yellow-50 p-8">
      <div className="mx-auto max-w-7xl">
        <h1 className="mb-2 text-center text-5xl font-bold text-gray-900">
          🍽️ Meals Explorer
        </h1>

        <p className="mb-10 text-center text-gray-600">
          Discover delicious meals from around the world
        </p>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {data?.data?.data?.map((meal) => (
            <div
              key={meal.idMeal}
              className="group overflow-hidden rounded-2xl bg-white shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={meal.strMealThumb}
                  alt={meal.strMeal}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />

                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-sm font-medium">
                  {meal.strCategory}
                </span>
              </div>

              <div className="p-6">
                <div className="mb-3 flex items-center justify-between">
                  <h2 className="line-clamp-2 text-xl font-bold text-gray-900">
                    {meal.strMeal}
                  </h2>

                  <span className="rounded-full bg-orange-100 px-3 py-1 text-sm text-orange-700">
                    {meal.strArea}
                  </span>
                </div>

                <p className="mb-4 line-clamp-3 text-sm text-gray-600">
                  {meal.strInstructions}
                </p>

                {meal.strTags && (
                  <div className="mb-4 flex flex-wrap gap-2">
                    {meal.strTags.split(",").map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-gray-100 px-2 py-1 text-xs"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}

                <div className="flex gap-3">
                  {meal.strYoutube && (
                    <a
                      href={meal.strYoutube}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 rounded-lg bg-red-500 px-4 py-2 text-center text-white transition hover:bg-red-600"
                    >
                      Watch Video
                    </a>
                  )}

                  {meal.strSource && (
                    <a
                      href={meal.strSource}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 rounded-lg border border-gray-300 px-4 py-2 text-center transition hover:bg-gray-100"
                    >
                      Recipe
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default App;
