

function Food(){

    const food1 = "Orange";
    const food2 = "Cake";
    const food3 = "Sweets";
    const food4 = "Muffins";

    return(
        <>

        <ul>
            <li><a href="#">Apple </a></li>
            <li><a href="#">{food1}</a></li>
            <li><a href="#">{food2}</a></li>
            <li><a href="#">{food3}</a></li>
            <li><a href="#">{food4.toUpperCase()}</a></li>
            <li><a href="#">{"tomatoes".toUpperCase()}</a></li>
            <li><a href="#">spinash</a></li>
            <li><a href="#">Potatoes</a></li>

        </ul>

        <hr></hr>

        
        </>
    );



}

export default Food