import {StrictMode} from "react";
import ReactDOM from "react-dom/client";
import {createRoot} from "react-dom/client";
import {BrowserRouter, Routes, Route} from "react-router-dom";

import Home from "./pages/home";
import Projects from "./pages/projects";
import It from "./pages/it";
import Cards from "./pages/cards";
import Rimworld from "./pages/rimworld";
import Posters from "./pages/posters";
import Fanart from "./pages/fanart";
import Art from "./pages/art";
import Sona from "./pages/sona";
import NotFound from "./pages/404";

import Banner from "./components/banner";
import ShowOnScrollDown from "./components/showOnScrollDown";
import Footer from "./components/footer";
import Blog from "./components/blog";
import Showcase from "./components/showcase";

import "./index.css";

import {projects} from "./data/projects";
import {Me} from "./data/socials";
import {Home as HomePath} from "./data/nav";

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <>
            <BrowserRouter>
                <Banner style={{backgroundColor: "var(--accent)"}} name="" >
                    <a href={HomePath}>Home</a>
                    <a href={HomePath + "it"}>CV</a>
                    <a href={HomePath + "projects"}>Projects</a>
                    <a href={HomePath + "art"}>Art</a>
                    <a href={HomePath + "fanart"}>Fanart</a>
                </Banner>
                <ShowOnScrollDown>
                    <Banner style={{backgroundColor: "var(--accent)"}} name={Me.name}>
                        <a href={HomePath}>Home</a>
                        <a href={HomePath + "it"}>CV</a>
                        <a href={HomePath + "Projects"}>Projects</a>
                        <a href={HomePath + "art"}>Art</a>
                        <a href={HomePath + "fanart"}>Fanart</a>
                    </Banner>
                </ShowOnScrollDown>

                <Routes>
                    <Route exact path="/" element={<Home />} />
                    <Route exact path="/it" element={<It />} />
                    <Route exact path="/projects" element={<Projects />} />
                    <Route exact path="/cards" element={<Cards />} />
                    <Route exact path="/rimworld" element={<Rimworld />} />
                    <Route exact path="/posters" element={<Posters />} />
                    <Route exact path="/fanart" element={<Fanart />} />
                    <Route exact path="/art" element={<Art />} />
                    <Route exact path="/sona" element={<Sona />} />

                    {projects.map(project => (
                        <Route
                            key={project.projectName}
                            path={project.showcasePath}
                            element={<Showcase project={project} />}
                        />
                    ))}
                    {projects.map(project => (
                        <Route
                            key={project.projectName + "blog"}
                            path={project.blogPath}
                            element={<Blog project={project} />}
                        />
                    ))}

                    <Route path="*" element={<NotFound />} />
                </Routes>

                <Footer />
            </BrowserRouter>
        </>
    </StrictMode>
);
