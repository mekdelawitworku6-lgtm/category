import React from "react";
import ServicesCss from './services.module.css'

function Services() {
    return(
        <div className={`${ServicesCss.service_warapper} section`}>
             <div className={ServicesCss.service_cards}>
            <small className="heading">Facilites</small>
            <h2 className="title">Our Best <span id="serv">Services</span></h2>
           </div>
<div className={ServicesCss.service_cards}>
<i className="ri-hotel-line"></i>
            <h3>Basic Faclites</h3>
            <p>- Reception /Front Desk</p>
            <p>- Room Services</p>
            <p>- House keeping</p>
            <p>- WiFi & parking</p>
            
</div>
<div className={ServicesCss.service_cards}>
<i className="ri-hotel-line"></i>
            <h3>Room Aminities</h3>
            <p>- comfortabel Bedding</p>
            <p>-Bed Room and Pool</p>
            <p>- Tv and Ac</p>
            <p>-Bar</p>
            
</div>
<div className={ServicesCss.service_cards}>
<i className="ri-goblet-line"></i>
            <h3>Dining Options</h3>
            <p>- Restorant Cafe</p>
            <p>- Bar & Longe</p>
            <p>- Cafe & Canteen</p>
            <p>-Room service</p>
            
</div>
<div className={ServicesCss.service_cards}>
<i className="ri-restaurant-line"></i>
            <h3>Special Features</h3>
            <p>- Custom Rooms</p>
            <p>- Cricket Ground</p>
            <p>- Gym</p>
            
</div>
</div>
    
    )
}
export default Services