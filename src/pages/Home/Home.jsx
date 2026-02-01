import React,{useState} from 'react'
import './Home.css'
import Header from '../../components/Header/Header'
import ExploreMenu from '../../components/ExploreMenu/ExploreMenu'
import FoodDisplay from '../../components/FoodDisplay/FoodDisplay'
import AppDownLoad from '../../components/AppDownload/AppDownLoad'
import NearestFood from '../../components/NearestFood/NearestFood'
const Home = () => {

  const [category,setCategory] = useState("All");
  const url ="http://localhost:4000";
  return (
    <div>
      <Header/>
      <ExploreMenu category={category} setCategory={setCategory}/>
      <FoodDisplay category={category}  />
      <NearestFood url={url}/>
      <AppDownLoad/>
    </div>
  )
}

export default Home