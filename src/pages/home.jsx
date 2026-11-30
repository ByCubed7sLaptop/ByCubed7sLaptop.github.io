import ProjectBox from "../components/projectBox.jsx";
import ImageCollectionRow from "../components/imageCollectionRow.jsx";
import Part from "../components/part.jsx";
import Article from "../components/article.jsx";
import Row from "../components/row.jsx";
import Subtitle from "../components/subtitle.jsx";
// import Experience from "../components/experience.jsx";
import BackgroundImage from "../components/backgroundImage.jsx";
import Dots from "../components/dots.jsx";
// import Card from "../components/card.jsx";
import Socials from "../components/socialIcons.jsx";
import Aes from "../components/aes.jsx";
import { Me, Technologies } from "../data/socials.js";

import { PlasmaEngine, Infected, WizardRogue, MarioProject, PaperRogue } from "../data/projects.js";
import HorizontalScroll from "../components/horizontalScroll.jsx";

import styles from "./home.module.css"

export default function Index() {
    // <Part>
    //
    //     <ImageCollectionRow
    //         style={{maxWidth: "1150px", margin: "auto"}}
    //         images={[
    //             "games/Jak 3.png",
    //             "games/Paper Mario.png",
    //             "games/Terraria.png",
    //             "games/Minecraft.png",
    //             "games/Brawlhalla.png",
    //             "games/Noita.png"
    //         ]}
    //     />
    // </Part>

    return (
        <>
            <BackgroundImage src="pom/pom.png" />
            <Dots style={{ opacity: "0.7" }} />

            <Article>
                <Part contentStyle={{ minHeight: "10em" }}>
                    <div className={styles.title}>
                        <div className={styles.titleRight}>
                            <h1 style={{ fontSize: "3em", margin: "0" }}>{Me.name}</h1>
                            <h1 style={{ color: "purple", margin: "0 0 0 10px", fontSize: "2em" }}>
                                {Me.title}
                            </h1>
                            <div style={{
                                maxWidth: "400px",
                                float: "right", lineHeight: "initial"
                            }}>
                                Passionate for programming, innovation and collaboration
                            </div>

                            <div style={{ maxWidth: "500px", lineHeight: "initial", transform: "translate(20px, 30px)" }}>
                                <small>
                                    <Aes
                                        k="9OnhsAYc12P8ZuBZJ6XZPdsbvQGQLiuLK-egu0toX64"
                                        decode
                                    >CUhfh31xXtk5QeFbYtkrT5QsLApdM6vXPp8tytC4xM
                                    </Aes>
                                </small>
                            </div>
                        </div>

                    </div>

                    <div className={styles.titleIcon}>
                        <img
                            src="./Court Jester.png"
                            style={{
                                borderRadius: "15em",
                                border: "groove 1em",
                                objectFit: "cover",
                                width: "25em",
                                height: "25em"
                            }}
                        />
                    </div>
                </Part>

                <Part style={{ backgroundColor: "var(--accent)" }}>
                    <Subtitle style={{ color: "purple", padding: "0 1em", margin: "0" }}>
                        Hello!
                    </Subtitle>
                    <div className={styles.row}>
                        <div style={{ padding: "1em", minWidth: "30%" }}>
                            I'm {Me.name}, over the years I have developed a huge personal background in computer
                            science, game dev and programming. I have developed a diverse set of skills that enable me to tackle
                            complex projects across all domains.
                            <br />
                        </div>
                        <div style={{ padding: "1em", paddingTop: "1em" }}>
                            My journey has gone through the creation of
                            high-performance applications utilizing C++ and .NET
                            Core, as well as the development of games and applications using
                            Unity and Godot; Lead me to explore web development,
                            machine learning frameworks, rendering pipelines,
                            statitics, and so.. so much more.

                            <br />
                            <br />
                            I look forward to connecting with you!
                        </div>
                    </div>
                </Part>

                <Part>
                <div className={styles.featuredLogos}>
                    <img src="languages/Unity.png" alt="Unity" />
                    <img src="languages/Godot.png" alt="Godot" />
                    <img src="languages/Unreal.png" alt="Unreal Engine" />
                    <img src="languages/CPlusCSharpPythonJava.png" alt="Programming Languages" />
                    <img src="languages/HtmlCssJs.png" alt="HTML, CSS and JavaScript"/>
                    <img src="languages/DirectXOpenGL.png" alt="DirectX and OpenGL" />
                </div>

                <div className={styles.logoSlider}>
                  <div className={styles.logoTrack}>
                  {[...Technologies, ...Technologies].map((tech) => (
                    <img
                      key={tech.name}
                      src={tech.imageSrc}
                      alt={tech.name}
                    />
                  ))}
                  </div>
                </div>

                    <h3 style={{ textAlign: "center" }}>100+ Projects deployed across so <i>so</i> many environments<br /><small>(ask me about them!)</small></h3>
                </Part>

                <Part
                    style={{ backgroundColor: "var(--accent)" }}
                    contentStyle={{  }}
                >
                    <Subtitle>Game Dev</Subtitle>

                    <div
                        style={{
                            display: "flex",
                            flexWrap: "wrap",
                            minHeight: "350px",
                            marginBottom: "2em",
                            justifyContent: "center",
                        }}
                    >
                        <ProjectBox
                            fromProject={PlasmaEngine}
                            className={styles.projectBox}
                        />

                        <ProjectBox
                            fromProject={WizardRogue}
                            className={styles.projectBox}
                        />

                        <ProjectBox
                            fromProject={Infected}
                            className={styles.projectBox}
                        />

                        <ProjectBox
                            fromProject={MarioProject}
                            className={styles.projectBox}
                        />

                        <ProjectBox
                            fromProject={PaperRogue}
                            className={styles.projectBox}
                        />
                    </div>

                    <div>
                        <a href="projects">SEE MORE ✨</a>
                    </div>
                </Part>

                <Part contentStyle={{  }}></Part>

                <Part
                    style={{ backgroundColor: "var(--accent)" }}
                    contentStyle={{  }}
                >
                    <Subtitle>Art & Design</Subtitle>

                    <Row>

                        <div style={{ width: "32%", textAlign: "center" }}>
                            <a href="cards">
                                <div style={{ width: "100%", textAlign: "center", height: "340px", overflow: "hidden" }}>
                                    <img src="art and design/TTRPG Cards/SnakeTwist Motor.png" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                                </div>
                            </a>
                            TTRPG Cards
                        </div>

                        <div style={{ width: "32%", textAlign: "center" }}>
                            <a href="posters">
                                <div style={{ width: "100%", textAlign: "center", height: "340px", overflow: "hidden" }}>
                                    <img src="art and design/Posters/The Gang Poster.png" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                                </div>
                            </a>
                            Posters
                        </div>

                        <div style={{ width: "32%", textAlign: "center" }}>
                            <a href="https://vgen.co/ByCubed7">
                                <div style={{ width: "100%", textAlign: "center", height: "340px", overflow: "hidden" }}>
                                    <img src="art and design/Commissions/GrayXAppity.png" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                                </div>
                            </a>
                            Commissions
                        </div>
                    </Row>

                    <br />

                    <Row style={{ justifyContent: "space-evenly" }}>

                        <div style={{ width: "32%", textAlign: "center" }}>
                            <a href="https://vgen.co/ByCubed7/service/minecraft-skin/453823d1-432d-4be3-bf0d-7fcae192e204">
                                <div style={{ width: "100%", textAlign: "center", height: "340px", overflow: "hidden" }}>
                                    <img src="art and design/Minecraft Skins/Render5.png" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                                </div>
                            </a>
                            Game Assets
                        </div>

                        <div style={{ width: "32%", textAlign: "center" }}>
                            <a href="https://vgen.co/ByCubed7">
                                <div style={{ width: "100%", textAlign: "center", height: "340px", overflow: "hidden" }}>
                                    <img src="art and design/Emotes and Stickers/Stickers Stare crop.png" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                                </div>
                            </a>
                            Emotes & Stickers
                        </div>

                    </Row>

                </Part>

                <Part contentStyle={{  }}></Part>

                <Part
                    style={{ backgroundColor: "var(--accent)" }}
                    contentStyle={{  }}
                >
                    <Subtitle>3D modeling</Subtitle>

                    <Row>

                        <div style={{ width: "32%", textAlign: "center" }}>
                            <img src="models/Me/Render 1.png" style={{ maxWidth: "100%" }} />
                            VRMs & Me
                        </div>

                        <div style={{ width: "32%", textAlign: "center" }}>
                            <img src="models/2026 Tabletop/DC Table 1.jpg" style={{ maxWidth: "100%" }} />
                            Tabletop models
                        </div>

                        <div style={{ width: "32%", textAlign: "center" }}>
                            <img src="models/2024 Furret mod/Render 1.png" style={{ maxWidth: "100%" }} />
                            Games & Modding
                        </div>
                    </Row>

                    <br />

                    <Row style={{ justifyContent: "space-evenly" }}>

                        <div style={{ width: "32%", textAlign: "center" }}>
                            <img src="models/2021 Weapons/Katana Render 2.png" style={{ maxWidth: "100%" }} />
                            Weapons
                        </div>

                        <div style={{ width: "32%", textAlign: "center" }}>
                            <img src="models/2022 Minecraft/Grayscaped.png" style={{ maxWidth: "100%" }} />
                            3D Renders
                        </div>

                    </Row>

                </Part>

                <Part contentStyle={{  }}></Part>

                <Part
                    style={{ backgroundColor: "var(--accent)" }}
                    contentStyle={{  }}
                >
                    <h3 style={{ textAlign: "center", marginTop: "0" }}>Come find me!</h3>
                    <Socials />
                </Part>

            </Article>
        </>
    );
}
