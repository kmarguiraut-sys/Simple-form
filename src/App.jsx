import { useState } from "react";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [isRegistered, setIsRegistered] = useState(false); // ← la clé

  return (
    <div>
      {isRegistered ? (
        // PAGE RÉSULTATS
        <>
          <header>Results</header>
          <section>
            <div className="results-card">
              {/*The class is for the style only*/}
              <p>Name : {name}</p>
              <p>Email : {email}</p>
              <p>Password : {password}</p>
            </div>
            <button onClick={() => setIsRegistered(false)}>
              {/*if you click on the button "Edit your information isRegistered is false so you are re-directed to the main page <form></form>" */}
              Edit your information
            </button>
          </section>
        </>
      ) : (
        // PAGE FORMULAIRE
        <>
          <header>Create account</header>
          <section>
            <form
              onSubmit={(event) => {
                event.preventDefault();
                if (!name || !email || !password || !confirm) {
                  alert("You need to fill the full form");
                  // add a text in red that says you forgot to fill all the content in the form
                } else if (password !== confirm) {
                  alert("Vos 2 mots de passe ne sont pas identiques");
                } else {
                  setIsRegistered(true); // ← bascule vers les résultats
                  // if setIsRegistered is truthy then the content inside of it get displayed
                }
              }}
            >
              <p>Name</p>
              <input
                value={name}
                type="text"
                placeholder="Jean Dupont"
                onChange={(event) => setName(event.target.value)}
              />
              <p>Email</p>
              <input
                value={email}
                type="email"
                placeholder="Jeandupont@lereacteur.io"
                onChange={(event) => setEmail(event.target.value)}
              />
              <p>Password</p>
              <input
                value={password}
                type="password"
                placeholder="qwerty"
                onChange={(event) => setPassword(event.target.value)}
              />
              <p>Confirm your password</p>
              <input
                value={confirm}
                type="password"
                placeholder="qwerty"
                onChange={(event) => setConfirm(event.target.value)}
              />
              <input type="submit" value="Register" />
            </form>
          </section>
        </>
      )}
      <footer>
        Made with <strong>React</strong> at <strong>Le Reacteur</strong> by{" "}
        <strong>Brice</strong>
      </footer>
    </div>
  );
}

export default App;
