import { useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const courseUrl = "https://www.aeeron.in/courses/full-stack-web-development";
const description = "Explore Aeeron Academy's live, online Full Stack Web Development course: curriculum path, projects, Hindi and English instruction, plan durations, fees, and career preparation.";

const plans = [
  {
    name: "Basic Plan",
    price: "₹29,999",
    duration: "3 months",
    topics: [
      "HTML, CSS, and JavaScript fundamentals",
      "Responsive website projects and interactive UI basics",
      "Live classes, project-based practice, a completion certificate, and community doubt support",
    ],
  },
  {
    name: "Pro Plan",
    price: "₹49,999",
    duration: "6 months",
    topics: [
      "Everything in Basic, plus advanced React training",
      "Components, state, hooks, and API integration",
      "More portfolio projects, a React interview guide, placement assistance, and career support",
    ],
  },
  {
    name: "Elite Plan",
    price: "₹79,999",
    duration: "12 months",
    topics: [
      "Everything in Basic and Pro, plus backend development",
      "Databases, Node.js, Express.js, authentication, security, and performance basics",
      "Real-time projects, deployment, one-to-one mentorship, internship opportunities, and placement assistance",
    ],
  },
];

const courseStructuredData = {
  "@context": "https://schema.org",
  "@type": "Course",
  name: "Full Stack Web Development Course",
  description,
  url: courseUrl,
  provider: {
    "@type": "EducationalOrganization",
    name: "Aeeron Academy",
    url: "https://www.aeeron.in/",
  },
  courseMode: "Online, live classes",
  inLanguage: ["Hindi", "English"],
  teaches: [
    "HTML",
    "CSS",
    "JavaScript",
    "MongoDB",
    "Git and GitHub",
    "Cloud technologies",
    "Responsive web design",
    "React",
    "API integration",
    "Node.js",
    "Express.js",
    "Database management",
    "Web application deployment",
  ],
};

const CareerCoursePage = () => {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Full Stack Web Development Course | Aeeron Academy";

    const setMeta = (selector: string, attribute: string, value: string) => {
      let tag = document.head.querySelector<HTMLMetaElement>(selector);
      if (!tag) {
        tag = document.createElement("meta");
        const [key, content] = attribute.split("=");
        tag.setAttribute(key, content.replaceAll('"', ""));
        document.head.appendChild(tag);
      }
      tag.content = value;
    };

    setMeta('meta[name="description"]', 'name="description"', description);
    setMeta('meta[property="og:title"]', 'property="og:title"', document.title);
    setMeta('meta[property="og:description"]', 'property="og:description"', description);
    setMeta('meta[property="og:url"]', 'property="og:url"', courseUrl);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    const previousCanonical = canonical.href;
    canonical.href = courseUrl;

    const schema = document.createElement("script");
    schema.type = "application/ld+json";
    schema.dataset.pageSchema = "course";
    schema.textContent = JSON.stringify(courseStructuredData);
    document.head.appendChild(schema);

    return () => {
      document.title = previousTitle;
      canonical!.href = previousCanonical || "https://www.aeeron.in/";
      schema.remove();
    };
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="container mx-auto max-w-5xl px-4 pb-20 pt-28 text-light">
        <header className="mb-12 rounded-xl border border-primary/20 bg-dark/30 p-8 text-center backdrop-blur-sm md:p-12">
          <p className="mb-3 font-semibold uppercase tracking-wide text-primary">Aeeron Academy · Jaipur, Rajasthan</p>
          <h1 className="mb-5 text-4xl font-bold md:text-5xl">Full Stack Web Development Course</h1>
          <p className="mx-auto max-w-3xl text-lg leading-relaxed text-light/80">
            Learn to build web applications from the user interface to the backend through live online classes, guided practice, and projects. Instruction is offered in Hindi and English.
          </p>
          <a href="/hi/full-stack-web-development-course" className="mr-3 mt-7 inline-flex rounded-lg border border-primary px-7 py-3 font-semibold text-light">हिंदी में पढ़ें</a>
          <a href="#plans" className="mt-7 inline-flex rounded-lg bg-primary px-7 py-3 font-semibold text-white transition hover:bg-secondary">
            Compare course plans
          </a>
        </header>

        <section className="mb-14" aria-labelledby="career-path">
          <h2 id="career-path" className="mb-5 text-3xl font-bold">How to build a career in software development</h2>
          <p className="mb-6 leading-relaxed text-light/80">
            A strong start in web development comes from learning fundamentals, practising regularly, and showing what you can build. A course can provide structure and feedback; progress still depends on consistent study and project work.
          </p>
          <ol className="list-decimal space-y-4 pl-6 leading-relaxed text-light/80">
            <li><strong className="text-light">Learn the foundations.</strong> Start with HTML, CSS, and JavaScript, and understand how browser interfaces work.</li>
            <li><strong className="text-light">Build small projects.</strong> Practise responsive layouts and interactive features, then explain the choices you made.</li>
            <li><strong className="text-light">Move into a framework and APIs.</strong> Learn React components, state, hooks, and how a frontend communicates with APIs.</li>
            <li><strong className="text-light">Add backend skills.</strong> Study Node.js, Express.js, databases, authentication, and deployment as you progress toward full-stack applications.</li>
            <li><strong className="text-light">Prepare a portfolio and interview.</strong> Publish projects, use Git, practise problem solving, and be ready to discuss your work clearly.</li>
          </ol>
          <p className="mt-6 leading-relaxed text-light/80">
            Aeeron Academy's course follows this progression across its three plans: Basic focuses on web foundations, Pro adds React, and Elite extends the path into backend and full-stack topics. The plans are levels of one course, not separate courses.
          </p>
        </section>

        <section className="mb-14" aria-labelledby="curriculum">
          <h2 id="curriculum" className="mb-5 text-3xl font-bold">What the course covers</h2>
          <p className="leading-relaxed text-light/80">
            The published curriculum covers HTML, CSS, JavaScript, responsive web design, and UI development. The Pro plan adds React, component-based development, state, hooks, and API integration. The Elite plan adds databases, Node.js, Express.js, authentication, security, performance, and deployment of full-stack applications. The site describes the classes as live and online, with Hindi and English instruction.
          </p>
        </section>

        <section id="plans" className="mb-14 scroll-mt-24" aria-labelledby="plan-heading">
          <h2 id="plan-heading" className="mb-3 text-center text-3xl font-bold">Course plans and fees</h2>
          <p className="mb-8 text-center text-light/70">Published plan durations and fees; contact the academy to confirm current batches and availability.</p>
          <div className="grid gap-6 md:grid-cols-3">
            {plans.map((plan) => (
              <article key={plan.name} className="rounded-xl border border-primary/25 bg-dark/30 p-6 backdrop-blur-sm">
                <h3 className="text-2xl font-bold">{plan.name}</h3>
                <p className="mt-3 text-3xl font-bold text-primary">{plan.price}</p>
                <p className="mb-5 text-light/70">{plan.duration} access</p>
                <ul className="list-disc space-y-3 pl-5 text-light/80">
                  {plan.topics.map((topic) => <li key={topic}>{topic}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="mb-14" aria-labelledby="who-for">
          <h2 id="who-for" className="mb-5 text-3xl font-bold">Who this course is for</h2>
          <p className="leading-relaxed text-light/80">
            The Basic plan is described for beginners starting their coding journey. Pro is for learners ready to build on web fundamentals with React. Elite is for learners who want to continue into backend and full-stack development. Students should compare the published topics with their goals and ask the academy about the current class schedule before enrolling.
          </p>
        </section>

        <section className="mb-14" aria-labelledby="career-support">
          <h2 id="career-support" className="mb-5 text-3xl font-bold">Projects and career preparation</h2>
          <p className="leading-relaxed text-light/80">
            The plans describe hands-on projects and portfolio work. Pro includes placement assistance and career support; Elite includes one-to-one mentorship, internship opportunities, and placement assistance. These are support offerings, not a promise of a job or a particular salary.
          </p>
        </section>

        <section className="mb-14" aria-labelledby="course-format">
          <h2 id="course-format" className="mb-5 text-3xl font-bold">Classes, projects, and learner support</h2>
          <p className="leading-relaxed text-light/80">Aeeron Academy describes the course as fully online, with live classes and recorded sessions available during the course period. Its FAQ mentions flexible learning, doubt support, and 15+ real-world projects per course. The Basic plan includes community doubt support; Pro and Elite list placement assistance.</p>
          <p className="mt-4 leading-relaxed text-light/80">The Academy FAQ says a digital, industry-recognized certificate is provided after successful completion, EMI/monthly installments are available, and a free demo class can be requested. It publishes a 7-day, 100% refund policy; confirm the written terms, payment schedule, and current availability before enrolling.</p>
        </section>

        <section className="mb-14" aria-labelledby="academy-profile">
          <h2 id="academy-profile" className="mb-5 text-3xl font-bold">About Aeeron Academy</h2>
          <p className="leading-relaxed text-light/80">Aeeron Academy is based in Jaipur, Rajasthan, and focuses on Full Stack Web Development. Its published vision is to bridge learning and real-world application. The homepage reports 100+ students trained and 500+ projects completed.</p>
          <p className="mt-4 leading-relaxed text-light/80">The website lists Piyush Chaturvedi as Founder and Lead Instructor, and Lakhan Singh Rathore, Dushyant Jangid, and Ankit Sharma as top performers.</p>
          <h3 className="mt-5 text-xl font-semibold">Learning resources</h3>
          <p className="mt-2 leading-relaxed text-light/80">Published resources include study material, video tutorials, practice projects, coding tools, interview preparation, and community support.</p>
        </section>

        <section className="mb-14" aria-labelledby="course-questions">
          <h2 id="course-questions" className="mb-5 text-3xl font-bold">Course questions</h2>
          <h3 className="text-xl font-semibold">What technologies are included?</h3>
          <p className="mt-2 leading-relaxed text-light/80">The site lists HTML, CSS, JavaScript, React, Node.js, Express.js, databases, MongoDB, Git/GitHub, API development, deployment, and cloud technologies. Coverage varies by plan.</p>
          <h3 className="mt-5 text-xl font-semibold">Does the course guarantee a job?</h3>
          <p className="mt-2 leading-relaxed text-light/80">No job or salary guarantee is stated. Pro and Elite list placement assistance; Pro also lists career support. See the <a className="text-primary underline" href="/faq">course FAQ</a> for other published information.</p>
        </section>

        <section className="rounded-xl border border-primary/20 bg-dark/30 p-8 text-center backdrop-blur-sm" aria-labelledby="course-contact">
          <h2 id="course-contact" className="mb-4 text-3xl font-bold">Ask about the next batch</h2>
          <p className="mb-6 text-light/80">Contact Aeeron Academy in Jaipur about course fit, schedule, and current plan details.</p>
          <a className="mr-3 inline-flex rounded-lg bg-primary px-6 py-3 font-semibold text-white" href="https://wa.me/917976161649?text=Hi%2C%20I%27d%20like%20to%20know%20about%20the%20Full%20Stack%20Web%20Development%20course.">WhatsApp +91 7976-161649</a>
          <a className="mt-3 inline-flex rounded-lg border border-primary px-6 py-3 font-semibold text-light md:mt-0" href="mailto:hello@aeeron.in">hello@aeeron.in</a>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default CareerCoursePage;
