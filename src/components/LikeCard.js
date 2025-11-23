export default function LikeCard({user,likes,onLike,onChangeUser}){
    return(
        <div className="card">
            <h3>GESTION DU STATE </h3>
            
            <p> {user}  aime ce post  <span>❤</span> {likes} fois</p>
            <button onClick={onLike}>+1 Like</button><br/>
            <button onClick={onChangeUser}> Changer d’utilisateur</button>
        </div>
    );

}