import { FaHeart, FaRegHeart } from "react-icons/fa";
import { useSelector, useDispatch } from "react-redux";
import { addToFavourites, removeFromFavorites, setFavorites } from "../../redux/features/favorites/favoriteSlice";
import { addFavoriteToLocalStorage, removeFavoriteFromLocalStorage, getFavoritesFromLocalStorage } from "../../Utilis/localStorage";
import { useEffect } from "react";

const HeartIcon = ({ product }) => {
    const dispatch = useDispatch();
    const favourites = useSelector(state => state.favorites) || [];
    const isFavorite = favourites.some(p => p._id === product._id);

    useEffect(() => {
        dispatch(setFavorites(getFavoritesFromLocalStorage()));
    }, []);

    const toggleFavorites = () => {
        if (isFavorite) {
            dispatch(removeFromFavorites(product._id));
            removeFavoriteFromLocalStorage(product._id);
        } else {
            dispatch(addToFavourites(product));
            addFavoriteToLocalStorage(product);
        }
    };

    return (
        <div 
        onClick={toggleFavorites}
        className="absolute top-2 right-5 cursor-pointer">
            {isFavorite ? (
                <FaHeart  className="text-Black" />
            ) : (
                <FaRegHeart  className="text-black" />
            )}
        </div>
    );
};

export default HeartIcon;
