import {
  awards,
  education,
  experience,
  persona,
  profile,
  skillMatrix,
} from "@/data/portfolio";

/**
 * Print-only CV. Hidden on screen; rendered when the user prints / saves as PDF.
 */
export function ResumeDoc() {
  return (
    <article className="print-doc" aria-hidden>
      <header>
        <h1>Ankit Jha</h1>
        <p className="role">{profile.tagline}</p>
        <p className="meta">
          {profile.contact.phone} · {profile.contact.email} · {profile.contact.location}
          <br />
          {profile.contact.github} · {profile.contact.linkedin}
          <br />
          {profile.contact.fiverr} · {profile.contact.cults3d}
        </p>
      </header>

      <section>
        <h2>Introduction</h2>
        <p>{profile.bio}</p>
      </section>

      <section>
        <h2>Education</h2>
        <p>
          <strong>{education.degree}</strong> — {education.institution} (
          {education.period}), {education.cgpa}
        </p>
        <p>
          <strong>Major:</strong> {education.major} · <strong>Minor:</strong> {education.minor}
        </p>
        <p>
          Semester SGPI:{" "}
          {education.semesters.map((s) => `${s.term}: ${s.sgpi.toFixed(2)}`).join(" | ")}
        </p>
        {education.timeline.slice(1).map((t) => (
          <p key={t.title}>
            <strong>{t.title}</strong> — {t.place}. {t.detail}
          </p>
        ))}
      </section>

      <section>
        <h2>Experience</h2>
        {experience.map((e) => (
          <p key={e.id}>
            <strong>
              {e.company} — {e.role}
            </strong>{" "}
            ({e.period}). {e.detail}
          </p>
        ))}
        <p>
          <strong>Leadership:</strong> {education.leadership.join("; ")}.
        </p>
      </section>

      <section>
        <h2>Skills</h2>
        {skillMatrix.map((g) => (
          <p key={g.category}>
            <strong>{g.category}:</strong> {g.items.join(", ")}.
          </p>
        ))}
      </section>

      <section>
        <h2>Achievements</h2>
        <ul>
          {awards.map((a) => (
            <li key={a.title}>
              {a.place} — {a.title} ({a.detail})
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Research</h2>
        <ul>
          <li>EEG-Based Mental Health Monitoring — ongoing paper on neuro-cognitive HMI.</li>
          <li>
            Triphibious Robot — ongoing paper on a unified architecture for air, land and water
            traversal.
          </li>
        </ul>
      </section>

      <section>
        <h2>Weaknesses</h2>
        <ul>
          {persona.weaknesses.map((w) => (
            <li key={w}>{w}</li>
          ))}
        </ul>
      </section>
    </article>
  );
}
