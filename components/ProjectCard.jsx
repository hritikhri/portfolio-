export default function ProjectsCard({ projectData }) {
  console.log(projectData);
  // import from "../public/tweeter.png"
  return (
    <>
      {/* <img src="public\tweeter.png" alt="" /> */}
      <div className="projectCon">
        {projectData.map((project, index) => (
          <div className="ProjectCardCon" key={project.id || index}>
            <div className="nameImg">
              <div className="project-img">
                {/* <img src={project.image} alt={project.name} /> */}
              </div>
              <div className="project-name">
                <h3>{project.name}</h3>
              </div>
              <div className="project-phara">
                <p>{project.phara}</p>
              </div>
              <div className="projects-techStacks">
                {project.tech?.map((tech, i) => (
                  <i key={i}>{tech}</i>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="githubBtn">
        <button>
          See all at
          <span>{/* <img src="" alt="" /> */}</span>
        </button>
      </div>
    </>
  );
}
