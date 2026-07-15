// @ts-ignore
import React, {useEffect, useState} from 'react'
import {BrowserRouter as Router, Routes, Route, Link} from 'react-router-dom';
// @ts-ignore
import reactLogo from './assets/react.svg'
// @ts-ignore
import viteLogo from './assets/vite.svg'
// @ts-ignore
import heroImg from './assets/hero.png'
// @ts-ignore
import nasaLogo from './assets/nasa_logo.png'
import {Component1} from "./components/component1";
import './App.css'

function complexComponent(props) {
  const component = <props.Component1>
    <props.Component2>
      <button type="button"></button>
    </props.Component2>
    <props.Component3>
      props.Com
    </props.Component3>
  </props.Component1>
}

function Template(props) {
  return <div>
    <h2>{props.title}</h2>
    <p>{props.paragraph1}</p>
    <p>{props.paragraph2}</p>
    <img src={props.image} className="base" height={props.size} alt="" />
  </div>
}

function NASA() {
  return <Template title="WELCOME TO NASA"
                   paragraph1="Information is important!"
                   paragraph2="But MORE Information is MUCH MORE IMPORTANT!!!"
                   image={nasaLogo}
                   size={90}/>
}

function ButtonCounter() {
  const [count, setCount] = useState(parseInt(localStorage.getItem("NASAclicker")));

  useEffect(() => {setCount(parseInt(localStorage.getItem("NASAclicker")))}, [count, setCount]);

  return <button type="button"
                 className="counter"
                 onClick={() => { localStorage.setItem("NASAclicker", String(count + 1)); setCount(count + 1); }}>
    NASA clicker: {count}!
  </button>
}

function App() {
  const [count, setCount] = useState(0)

  return (
    <Router>
      <section id="center">
          <div className="hero">
            <img src={heroImg} className="base" width="170" height="179" alt=""/>
            <img src={reactLogo} className="framework" alt="React logo"/>
            <img src={viteLogo} className="vite" alt="Vite logo"/>
          </div>
          <Routes>
            <Route path="/" element={<>
              <div>
                <h1>Get started!!!</h1>
                <p>
                  Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
                </p>
              </div>
              <button
              type="button"
              className="counter"
              onClick={() => setCount((count) => count + 1)}
            >
              Count is {count}
            </button>
            </>}/>
            <Route path="/nasa" element={<><NASA /><ButtonCounter/></>}/>
            <Route path="/counter" element={<Component1/>}/>
          </Routes>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Documentation</h2>
          <p>Your questions, answered</p>
          <ul>
            <li>
              <a href="https://vite.dev/" target="_blank">
                <img className="logo" src={viteLogo} alt="" />
                Explore Vite
              </a>
            </li>
            <li>
              <a href="https://react.dev/" target="_blank">
                <img className="button-icon" src={reactLogo} alt="" />
                Learn more
              </a>
            </li>
          </ul>
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect with us</h2>
          <p>Join the Vite community</p>
          <ul>
            <li>
              <a href="https://github.com/vitejs/vite" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="https://chat.vite.dev/" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                Discord
              </a>
            </li>
            <li>
              <a href="https://x.com/vite_js" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                X.com
              </a>
            </li>
            <li>
              <a href="https://bsky.app/profile/vite.dev" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#bluesky-icon"></use>
                </svg>
                Bluesky
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </Router>
  )
}

export default App
