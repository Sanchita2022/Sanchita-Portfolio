import { projects } from "../data/projects";

export default function Projects() {
  return (
    <section id="projects" className="py-16 bg-gray-100">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold mb-8">Projects</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <article
              key={p.id}
              className="bg-white shadow rounded-lg overflow-hidden"
            >
              <img
                src={p.image}
                alt={p.title}
                className="w-full h-40 object-cover"
              />
              <div className="p-4">
                <h3 className="text-lg font-semibold">{p.title}</h3>
                <p className="text-sm text-gray-600 mt-2">{p.description}</p>
                <div className="flex flex-wrap gap-2 mt-3">
                  {p.tech.map((t) => (
                    <span key={t} className="text-xs px-2 py-1 border rounded">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4 mt-4">
                  <a
                    href={p.live}
                    target="_blank"
                    className="text-brand-blue text-sm underline"
                  >
                    Live
                  </a>
                  <a
                    href={p.repo}
                    target="_blank"
                    className="text-brand-orange text-sm underline"
                  >
                    Code
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
