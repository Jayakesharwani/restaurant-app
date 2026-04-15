import DishItem from '../DishItem'

const DishList = ({dishes, increaseCount, decreaseCount, cartItems}) => (
  <div>
    {dishes.map(dish => (
      <DishItem
        key={dish.dish_id}
        dish={dish}
        increaseCount={increaseCount}
        decreaseCount={decreaseCount}
        count={cartItems[dish.dish_id] || 0}
      />
    ))}
  </div>
)

export default DishList
