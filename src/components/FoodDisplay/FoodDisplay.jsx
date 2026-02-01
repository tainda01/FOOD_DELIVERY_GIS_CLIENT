import React, { useContext } from 'react'
import './FoodDisplay.css'
import { StoreContext } from '../../context/StoreContext'
import FoodItem from '../FoodItem/FoodItem'
import Pagination from '../Pagination/Pagination'
import { RiDeleteBin7Line } from "react-icons/ri";

const FoodDisplay = ({category}) => {

    const {food_list,fetchFoodlist,currentPage,totalPages,search,setSearch} =useContext(StoreContext)

    const handleClearSearch = () => {
      setSearch(""); 
  }
    
  return (
    <div className='food-display' id='food-display'>
      {search?
      <div className='search-header'>
      <h2> <span style={{color:"tomato"}}>{search}</span> - The dish you are searching</h2>
        <button className="clear-search-btn" onClick={handleClearSearch}>
          Clear Search <RiDeleteBin7Line className='edit-iconClear' />
        </button>
      </div>
      :
        <h2>Top special dishes</h2>
      }
      <div className="food-display-list">
        {food_list.map((item,index)=>{
           
           if(category==="All" || category===item.category ){
            return <FoodItem key={index} id={item._id} name={item.name} 
            description={item.description} price={item.price} image={item.image}/>
           }
        })}
      </div>
      {search? "":
        <Pagination 
        currentPage={currentPage} 
        totalPages={totalPages} 
        onPageChange={fetchFoodlist} 
     />
      }

    </div>
  )
}

export default FoodDisplay