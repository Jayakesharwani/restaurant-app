const DishItem = ({dish, increaseCount, decreaseCount, count}) => {
  const hasAddon = dish.addonCat && dish.addonCat.length > 0

  return (
    <div className="dish-item">
      <h3>{dish.dish_name}</h3>

      <p>₹ {dish.dish_price}</p>

      <p>{dish.dish_description}</p>

      <div className="counter">
        <button onClick={() => decreaseCount(dish.dish_id)}>-</button>

        <p>{count}</p>

        <button onClick={() => increaseCount(dish.dish_id)}>+</button>
      </div>

      {hasAddon && <p className="custom">Customizations available</p>}
    </div>
  )
}

export default DishItem
