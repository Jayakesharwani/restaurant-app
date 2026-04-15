import './index.css'

const DishItem = ({dish, increaseCount, decreaseCount, count}) => {
  return (
    <div className="dish-card">
      <div className="dish-details">

        <h2>{dish.dish_name}</h2>

        <p>
          {dish.dish_currency} {dish.dish_price}
        </p>

        <p>{dish.dish_description}</p>

        <p>{dish.dish_calories} calories</p>

        {dish.dish_Availability ? (
          <div className="counter">

            <button onClick={() => decreaseCount(dish.dish_id)}>
              -
            </button>

            <p>{count}</p>

            <button onClick={() => increaseCount(dish.dish_id)}>
              +
            </button>

          </div>
        ) : (
          <>
            <p>{count}</p>
            <p>Not available</p>
          </>
        )}

        {dish.addonCat.length > 0 && (
          <p>Customizations available</p>
        )}

      </div>

      <img
        src={dish.dish_image}
        alt={dish.dish_name}
        className="dish-image"
      />
    </div>
  )
}

export default DishItem