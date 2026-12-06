import { Link } from "react-router-dom";
import { productList } from "../data/produvt";

export default function Product() {
    console.log(productList);
console.log(Array.isArray(productList));
    return (
        <>
            <section className="py-10 text-center text-3xl font-bold bg-amber-400">
                <h1>Our Products</h1>
            </section>

            <section className="py-10">
                <div className="max-w-[1320px] mx-auto grid lg:grid-cols-4 sm:grid-cols-2 
        grid-cols-1 gap-5">

                    {
                        productList.map((obj, index) => {
                            return (
                                <ProductCard data={obj} key={index} />
                            )
                        })
                    }
                </div>

            </section>
        </>
    )
}


function ProductCard({data}) {
    let {title,thumbnail,id} = data
    return (
        <>
            <figure className="shadow-lg">
                <Link to={`/product-details/${id}`}>
                <img src={thumbnail} alt="" />
                <h3 className="text-center py-2">{title}</h3>
                </Link>
            </figure>

        </>
    )
}