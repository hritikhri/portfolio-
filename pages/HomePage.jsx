"use client";
import { Projectsinfo } from "@/app/projectData";
import Projects from "@/app/projects/page";
import ProjectsCard from "@/components/ProjectCard";

export default function HomePage() {
  return (
    <>
      {/* <Projects/> */}
      <div className="HomePage">
        <div className="persnol-info">
          <div className="name">
            <h1>Hritikk...</h1>
            <h3>Full Stack mern Developer</h3>
            <h2>
              <p>
                Senior Software Engineer building SaaS products and web apps.
              </p>
              <p>Find me on twitter for tech updates and memes.</p>
            </h2>
          </div>
          {/* <div className="profile-Pic"> */}
          <div className="dp">
            {/* <img src="" alt="" /> */}
            {/* </div> */}
          </div>
        </div>
      </div>
      <div className="projects-Main flex justify-center">
        <div className="homeProjects">
        <div className="home-projects-head flex text-2xl">
          <h1>Projects</h1>
        </div>
        <ProjectsCard projectData={Projectsinfo} />
      </div>
      </div>
    </>
  );
}
