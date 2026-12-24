import { createRoot } from "react-dom/client";
import reactLogo from "./assets/react.svg";

const root = createRoot(document.getElementById("root"))

function Header (){
    return(
        <header>
        <img src={reactLogo} alt="React logo" />
        </header>
    )
}

function Page() {
    return (
        <>
        <Header />
        <main>
            <h1>Fun facts about React!</h1>
            <ul>
                <li>Was first launched in 2013</li>
                <li>Was originally created by Jordan Walke</li>
                <li>Has well over 100k stars on GitHub</li>
                <li>Is maintained by Meta</li>
                <li>Powers thousands of enterprise apps</li>
            </ul>
            <ul>
                <li>React is cool</li>
                <li>It can help me make good money</li>
                <li>I think it will be fun to learn React</li>
                <li>It is worth investing my time in learning</li>
                <li>Mastering it makes me excited, so I am learning it</li>
            </ul>
        </main>
        </>
    )
}

root.render(<Page />)


