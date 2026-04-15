import './index.css'

const Header = ({restaurantName, cartCount}) => (
  <div className="header">
    <h1 className="restaurant-name">{restaurantName}</h1>

    <div className="cart-container">
      <p className="my-orders">My Orders</p>

      <div className="cart-icon">
        <span className="cart-count">{cartCount}</span>
      </div>
    </div>
  </div>
)

export default Header
