import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { FaStar } from "react-icons/fa6";
import { Link, Links } from 'react-router-dom';



export default function ProductAPI() {

  let [categouryData, setCategouryData] = useState([]);
  let [brandData, setBrandData] = useState([]);
  let [productData, setProductdata] = useState([]);

  let getCategory = async () => {
    let apiRes = await axios.get(`https://www.wscubetech.co/ecommerce-api/categories.php`)
    let { data } = apiRes.data;
    setCategouryData(data);
  }

  let getBrands = async () => {
    let apiRes = await axios.get(`https://www.wscubetech.co/ecommerce-api/brands.php`)
    let { data } = apiRes.data;
    setBrandData(data);
  }

  let getProduct = async () => {
    let apiRes = await axios.get(`https://www.wscubetech.co/ecommerce-api/products.php`)
    let { data } = apiRes.data;
    setProductdata(data);
  }

  // getProduct()
  // console.log("Hello");

  useEffect(() => {
    const fetchData = async () => {
      await getCategory();
      await getBrands();
      await getProduct();
    }

    fetchData()
  }, [])

  // useEffect(() => {
  //   getProduct()
  //   console.log("Hello");
  // }, [count2])


  return (
    <section className=''>
      <h1 className='py-10 text-center text-3xl font-bold'>Our Product  </h1>

      <div className='max-w-[1320px] mx-auto grid grid-cols-[20%_auto] gap-10 py-10 '>

        <aside >
          <div className='border p-4 h-[250px] overflow-y-scroll m-4 rounded-lg'>
            <h3 className=' font-bold text-2xl'>
              Category
            </h3>
            <ul>
              {
                categouryData.map((obj, index) => {
                  return (
                    <li key={index}><input type="checkbox" /> {obj.name}</li>
                  )
                })
              }

            </ul>
          </div>
          <div className='border p-4 h-[250px] overflow-y-scroll m-4 rounded-lg'>
            <h3 className=' font-bold text-2xl'>
              Brand
            </h3>
            <ul>
              {
                brandData.map((obj, index) => {
                  return (
                    <li key={index}
                    ><input type="checkbox" /> {obj.name}</li>
                  )
                })
              }
            </ul>

          </div>
          <div className='border p-4 h-[250px] overflow-y-scroll m-4 rounded-lg'>
            <h3 className=' font-bold text-2xl'>
              Price
            </h3>
            <ul className='text-lg m-2'>
              <li><input type="radio " />Rs 100 - 500</li>
              <li><input type="radio " />Rs 500-1000 </li>
              <li><input type="radio " />Rs 1000-1500</li>
              <li><input type="radio " />Rs 1500-2000</li>
            </ul>

          </div>
          <div className='border p-4 h-[250px] m-4 rounded-lg'>
            <h3 className=' font-bold text-2xl mx-2'>
              Rating
            </h3>
            <ul>
              <li className='flex m-4 '><input type="radio" /> <FaStar /> <FaStar /> <FaStar /> <FaStar /> <FaStar /></li>
              <li className='flex m-4 '><input type="radio" /> <FaStar /><FaStar /><FaStar /><FaStar /></li>
              <li className='flex m-4 '><input type="radio" /> <FaStar /><FaStar /><FaStar /></li>
              <li className='flex m-4 '><input type="radio" /> <FaStar /><FaStar /></li>
              <li className='flex m-4 '><input type="radio" /> <FaStar /></li>
            </ul>
          </div>
        </aside>

        <div>
          <h3 className='text-xl'>Products {productData.length} </h3>
          <div className='grid grid-cols-4 gap-5'>
            {
              productData.map((obj, index) => {
                return (
                  <ProductCard key={index} pData={obj} />
                )
              })
            }
          </div>

        </div>

      </div >

      {/* <div className='text-center'>
        <h2>{count}</h2>
        <button
          onClick={() => setCount(count + 1)}
          className='rounded-lg bg-amber-200 cursor-pointer m-2 p-2'>
          Change Count1
        </button>
      </div>

      <div className='text-center m-4'rounded-lg>
        <h2>{count2}</h2>
        <button
          onClick={() => setCount2(count2 + 1)}
          className='rounded-lg bg-blue-400 cursor-pointer  m-2 p-2'>
          Change Count2
        </button>
      </div> */}

    </section >
  )
}

function ProductCard({ pData }) {
  let { name, image,slug } = pData
  return (
    <Link to={`/product-details-api/${slug}`}>
      <figure className='shadow-lg'>
        <img src={image} alt="" />
        <h3>
          {
            name
          }
        </h3>
      </figure>
    </Link>
  )
}
