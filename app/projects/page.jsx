import Navbar from "@/components/Navbar";
import ProjectsCard from "@/components/ProjectCard";
import { Projectsinfo } from "../projectData";
const ProjectsData = Projectsinfo;

export default function Projects() {
  return (
    <>
      <div className="projects">
        <div className="projectsCon">
          <section className="projects-top">
            <h1>Projects</h1>
            <h2>
              <p>
                I’ve developed commercial projects as well as hobby projects.
                All projects are included (along with course related projects)
                here. – checkout my blog while you're here.
              </p>
              <span>I love to watch movies and the memes.</span>
            </h2>
          </section>
          <section className="projects-bottom">
            <h1>Full Stack</h1>
            <ProjectsCard projectData={ProjectsData} />
          </section>
        </div>
      </div>
    </>
  );
}
