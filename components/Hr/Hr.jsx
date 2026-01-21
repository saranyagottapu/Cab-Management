import { Link } from "react-router-dom"

function Hr(){
    return(
        <>
        <h2>Hr Dashboard</h2>
        <Link to='/bcab'>Book a cab</Link><br/>
        <Link to='/vall'>View all bookings</Link>
        </>
    )
}
export default Hr