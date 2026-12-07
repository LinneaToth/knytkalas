import type { Metadata } from "next";
import InfoPage from "@/features/pageFrame/components/InfoPage";

export const metadata: Metadata = {
  title: "About - Knytkalas",
};

export default function AboutPage() {
  return (
    <InfoPage title="About">
      <p>Last updated: 2026-12-07</p>
      <p>
        Knytkalas.net is my graduation project ("examensarbete") for the{" "}
        <a
          className="underline"
          href="https://www.boras.se/utbildningochforskola/yrkeshogskolaniboras/program/frontendutvecklarereactdistans.4.5c8e67e919bd49098c771b3.html"
          rel="noopener noreferrer"
          target="_blank"
        >
          Frontendutvecklare React program at Yrkeshögskolan i Borås
        </a>
        , A 400 YHp, two-year higher vocational education in frontend and
        fullstack development. The program covers user experience and
        interaction design, JavaScript/TypeScript programming, React, app
        development, agile ways of working, database technology with SQL and
        MongoDB, and backend programming with Node.js and Express, alongside two
        internship periods (LIA).
      </p>
      <p>
        For my degree project, I wanted to build something that solved a problem
        I have been running into in real life: The chaos of coordinating a
        potluck over a Messenger thread, where nobody can tell who is bringing
        what, who is avoiding stuff, and who is even coming?
      </p>
      <p>
        I also used this project to push past what the curriculum strictly
        requires. I designed and built the full stack myself: The data model,
        authentication, and server logic alongside the frontend, with Next.js,
        TypeScript, Prisma, PostgreSQL, Better Auth and Tailwind. It was a
        deliberate choice to demonstrate fullstack ability, not just the
        frontend specialization the program is named for. I also took it a step
        further into unknown territory, by using different tech than what was
        covered in the education.
      </p>
      <p>
        This final project permits AI-assisted work. I have used Claude and
        Gemini as a sounding board, for debugging and for code reviws. The clay
        figure-mascot is generated with Gemini, based on a hand sketch. The
        montages are made with Affinity. On a few narrow, explicitly scoped
        occasions I had Claude write and implement the code directly, mainly to
        get a first taste of LLM-augmented development. Post graduation, Claude
        and I will tackle the backlog!
      </p>
      <p>
        The full source code is public on GitHub:{" "}
        <a
          href="https://github.com/LinneaToth/knytkalas"
          target="_blank"
          rel="noopener noreferrer"
          className="underline"
        >
          github.com/LinneaToth/knytkalas
        </a>
        .
      </p>
      <p className="italic">~ Linnéa</p>
    </InfoPage>
  );
}
