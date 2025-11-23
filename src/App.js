import { useState } from 'react';
import LikeCard from './components/LikeCard';
import './App.css';
function App() {
  const [user, setuser] = useState("invite");
  const [likes, setlikes] = useState(0);

  function incrementLikes() {

    setlikes(likes + 1)

  }
  function changeUser() {
    const newname = prompt("add a new name ")
    setuser(newname);
    setlikes(0);
  }

  return (
    <div className="App">
      <LikeCard likes={likes} user={user} onLike={incrementLikes} onChangeUser={changeUser} />
    </div>

  );
}

export default App;
