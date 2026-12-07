import { Link } from "react-router";

const footerLink =
  "text-muted-foreground transition-colors hover:text-foreground";

export function LandingFooter({ signedIn }: { signedIn: boolean }) {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 text-sm sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-base font-bold tracking-tight">Cadence</p>
          <p className="mt-1 text-muted-foreground">
            Learn to code, at your own pace.
          </p>
        </div>
        <nav className="flex flex-wrap gap-x-6 gap-y-2">
          <Link to="/courses" className={footerLink}>
            Courses
          </Link>
          {signedIn ? (
            <Link to="/dashboard" className={footerLink}>
              Dashboard
            </Link>
          ) : (
            <>
              <Link to="/login" className={footerLink}>
                Log In
              </Link>
              <Link to="/signup" className={footerLink}>
                Sign Up
              </Link>
            </>
          )}
        </nav>
      </div>
    </footer>
  );
}
