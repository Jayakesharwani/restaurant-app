import './index.css'

const CategoryTabs = ({menuList, activeTab, setActiveTab}) => (
  <div className="tabs-container">
    {menuList.map((each, index) => (
      <button
        key={each.menu_category_id}
        className={`tab-btn ${activeTab === index ? 'active-tab' : ''}`}
        onClick={() => setActiveTab(index)}
      >
        {each.menu_category}
      </button>
    ))}
  </div>
)

export default CategoryTabs
