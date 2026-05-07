import { diskTree } from "@/data/landing-data";

const diskProperties = [
  "Local — no cloud dependency",
  "Project-scoped — no cross-contamination",
  "Readable outside the UI",
  "Compatible with git and version control"
];

export function DiskFirstSection() {
  return (
    <section id="disk" className="disk">
      <div className="disk__inner">
        <div className="disk__left">
          <div className="disk__label">Disk-first</div>
          <h3 className="disk__title">Artifacts live with the project.</h3>
          <p className="disk__body">
            Every prompt, execution, finding and rule is stored in a predictable folder structure.
            Inspectable outside the UI, version-controllable, project-scoped.
          </p>
          <div className="disk__props">
            {diskProperties.map((item) => <div className="disk__prop" key={item}>{item}</div>)}
          </div>
        </div>
        <pre className="disk__tree">{diskTree}</pre>
      </div>
    </section>
  );
}
