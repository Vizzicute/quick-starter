import ThemeToggler from "@/components/theme-toggler"
import { buttonVariants } from "@/components/ui/button"
import { ArrowRight, Check, Code2, Layers3, Rocket } from "lucide-react"
import Link from "next/link"


const features = [
  {
    icon: Rocket,
    title: "Ship faster",
    description: "Start with a focused foundation so you can spend more time building your product.",
  },
  {
    icon: Layers3,
    title: "Built to scale",
    description: "A clean structure and sensible defaults make it easy to grow from idea to launch.",
  },
  {
    icon: Code2,
    title: "Stay in flow",
    description: "Everything you need to create a polished experience, without unnecessary setup.",
  },
]

const Page = () => {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6 lg:px-8">
        <Link
          href="#"
          className="flex items-center gap-2 font-semibold tracking-tight"
        >
          <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Code2 className="size-4" />
          </span>
          Quick Starter
        </Link>
        <div className="flex items-center gap-3">
          <Link
            href="#features"
            className="hidden text-sm text-muted-foreground transition-colors hover:text-foreground sm:inline-block"
          >
            Features
          </Link>
          <ThemeToggler />
        </div>
      </nav>

      <section className="mx-auto max-w-6xl px-6 pb-20 pt-16 lg:px-8 lg:pb-28 lg:pt-24">
        <div className="max-w-3xl">
          <p className="mb-6 inline-flex items-center rounded-full border border-border px-3 py-1 text-sm text-muted-foreground">
            <span className="mr-2 size-1.5 rounded-full bg-primary" />A better
            way to start
          </p>
          <h1 className="text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">
            Build something{" "}
            <span className="text-muted-foreground">great.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground sm:text-xl">
            A modern, thoughtfully designed starter template for turning your
            next idea into a real product.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="#get-started"
              className={buttonVariants({
                variant: "default",
                className:
                  "items-center gap-2 px-5 py-3 text-sm font-medium transition-opacity hover:opacity-90",
              })}
            >
              Get started <ArrowRight className="size-4" />
            </Link>
            <Link
              href="#features"
              className={buttonVariants({
                variant: "link",
                className:
                  "border border-foreground px-5 py-3 text-sm font-medium transition-colors hover:bg-accent",
              })}
            >
              Explore features
            </Link>
          </div>
        </div>
      </section>

      <section id="features" className="border-y border-border bg-muted/30">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 py-16 lg:grid-cols-3 lg:px-8">
          {features.map(({ icon: Icon, title, description }) => (
            <div key={title} className="space-y-4">
              <div className="flex size-10 items-center justify-center rounded-lg border border-border bg-background">
                <Icon className="size-5" />
              </div>
              <h2 className="text-lg font-semibold">{title}</h2>
              <p className="leading-7 text-muted-foreground">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section
        id="get-started"
        className="mx-auto max-w-6xl px-6 py-20 lg:px-8"
      >
        <div className="flex flex-col justify-between gap-8 rounded-2xl border border-border p-8 sm:p-12 lg:flex-row lg:items-center">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight">
              Your next big idea starts here.
            </h2>
            <p className="mt-3 text-muted-foreground">
              Simple tools. Clear direction. Zero distractions.
            </p>
          </div>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex items-center gap-2">
              <Check className="size-4 text-primary" /> Ready for customization
            </li>
            <li className="flex items-center gap-2">
              <Check className="size-4 text-primary" /> Designed for developers
            </li>
          </ul>
        </div>
      </section>
    </main>
  );
}

export default Page
