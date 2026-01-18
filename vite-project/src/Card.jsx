import blockpic from './assets/ubuntu_pr.png'

function Card(){

    return(
        <>
        <div className="card">
            <img className='card-image' src={blockpic} alt="profile pic"></img>
            <h2>Tony starks</h2>
            <p>I make rockets and self driving cars</p>

        </div>
        </>

    );

}

export default Card