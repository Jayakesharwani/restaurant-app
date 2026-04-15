import {useEffect, useState} from 'react'
import Header from './components/Header'
import CategoryTabs from './components/CategoryTabs'
import DishList from './components/DishList'
import './App.css'

const App = () => {
  const [restaurantName, setRestaurantName] = useState('')
  const [menuList, setMenuList] = useState([])
  const [activeTab, setActiveTab] = useState(0)
  const [cartItems, setCartItems] = useState({})

  useEffect(() => {
    getMenu()
  }, [])

  const getMenu = async () => {
    const response = await fetch(
      'https://apis2.ccbp.in/restaurant-app/restaurant-menu-list-details',
    )
    const data = await response.json()

    setRestaurantName(data[0].restaurant_name)
    setMenuList(data[0].table_menu_list)
  }

  const increaseCount = id => {
    setCartItems(prev => ({
      ...prev,
      [id]: (prev[id] || 0) + 1,
    }))
  }

  const decreaseCount = id => {
    setCartItems(prev => {
      if (!prev[id]) return prev

      const updated = {...prev}
      updated[id] -= 1

      if (updated[id] === 0) delete updated[id]

      return updated
    })
  }

  const cartCount = Object.values(cartItems).reduce(
    (total, each) => total + each,
    0,
  )

  return (
    <div className="app">
      <Header restaurantName={restaurantName} cartCount={cartCount} />

      <CategoryTabs
        menuList={menuList}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {menuList.length > 0 && (
        <DishList
          dishes={menuList[activeTab].category_dishes}
          increaseCount={increaseCount}
          decreaseCount={decreaseCount}
          cartItems={cartItems}
        />
      )}
    </div>
  )
}

export default App
