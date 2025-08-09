import React ,{ useState } from 'react'
import Mealcards from './Mealcards';

const Mainpage = () => {
const [data, setData] =useState()
const [search, setSearch] = useState()
const[msg,setMsg]= useState("");

  const handleInput = (event) => {
  setSearch(event.target.value);
  }
  const myFun=async () => {
    if(search==""){
      setMsg("Please enter a recipe name to search.");
      return;
    }else{
         const get= await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`);
    const jsondata = await get.json();
    //console.log(jsondata.meals);
    setData(jsondata.meals);
    }
    
   }
   
   //console.log(data);
  return (
    <>
    <h1 className='head'>Food Recipe App</h1>
    <div className='conatiner'>
      <div className='searchBar'>
        <input type='text' placeholder='Search for a recipe...' onChange={handleInput} />
        <button onClick={myFun}>Search</button>
      </div>
      <h4>{msg}</h4>
    </div>
    <div>
      <Mealcards detail={data}/>
    </div>
    </>
  )
}



export default Mainpage
