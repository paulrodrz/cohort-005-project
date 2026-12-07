import { Link } from "react-router";
import {
  ArrowRight,
  ChartNoAxesColumnIncreasing,
  CircleCheckBig,
  Layers,
} from "lucide-react";
import { Button } from "~/components/ui/button";

const features = [
  {
    icon: Layers,
    title: "Structured modules",
    body: "Every course is broken into short lessons, in the order an instructor would teach them.",
  },
  {
    icon: CircleCheckBig,
    title: "Quizzes as you go",
    body: "Check what stuck before you move on, not after the course ends.",
  },
  {
    icon: ChartNoAxesColumnIncreasing,
    title: "Progress that keeps your place",
    body: "Pick up exactly where you stopped, on any device.",
  },
];

export function LandingHero({ signedIn }: { signedIn: boolean }) {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 sm:py-24 lg:grid-cols-[3fr_2fr]">
      <div>
        <p className="text-sm font-semibold uppercase tracking-widest text-primary">
          Courses for developers
        </p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-6xl">
          Learn to code,
          <br />
          <span className="text-muted-foreground">at your own pace</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg text-muted-foreground">
          Structured courses built by experienced instructors. Track your
          progress, take quizzes, and build real-world skills.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Button asChild size="lg">
            <Link to="/courses">
              Browse Courses
              <ArrowRight className="ml-2 size-4" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            {signedIn ? (
              <Link to="/dashboard">Go to your dashboard</Link>
            ) : (
              <Link to="/signup">Create a free account</Link>
            )}
          </Button>
        </div>
      </div>
      <ul className="space-y-4 border-l-2 border-primary/30 pl-6">
        {features.map(({ icon: Icon, title, body }) => (
          <li key={title} className="flex gap-4 rounded-lg bg-muted/50 p-4">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-primary/10">
              <Icon className="size-5 text-primary" />
            </span>
            <div>
              <p className="font-semibold">{title}</p>
              <p className="mt-1 text-sm text-muted-foreground">{body}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
