import { Heart } from "lucide-react";
import { useState } from "react";
import "../../css/Profile/Favorites.css"

export default function Favorites() {
  const [favorites, setFavorites] = useState([]);
  return (
    <div className="favorites">
      <div className="favorite-header">
        <Heart />
        <p>علاقه مندی های {}</p>
      </div>
      {favorites.length > 0 ? (
        favorites.map((favorite) => (
          <div key={favorite._id}>{favorite.title}</div>
        ))
      ) : (
        <p>هنوز چیزی را نپسندیده است! {}</p>
      )}
    </div>
  );
}
