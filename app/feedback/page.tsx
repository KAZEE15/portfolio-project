import { Card, CardContent } from "@/components/ui/card";

export default function FeedbackPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="text-3xl font-bold">
        <span className="text-accent">FEEDBACK</span>
      </h1>

      {/* Placeholder star rating display */}
      <div className="mt-6 flex items-center gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <svg
            key={i}
            className="h-6 w-6 text-accent"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>

      {/* Testimonial cards */}
      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {[
          {
            name: "Placeholder Reviewer",
            role: "Colleague",
            text: "Shanne is an exceptional developer with a keen eye for detail and design. Highly recommended!",
            rating: 5,
          },
          {
            name: "Another Reviewer",
            role: "Mentor",
            text: "A hardworking and creative engineer who consistently delivers quality work on time.",
            rating: 5,
          },
        ].map((review, i) => (
          <Card key={i} className="glow-border bg-box/20 border-none">
            <CardContent>
              <div className="flex items-center gap-1">
                {Array.from({ length: review.rating }).map((_, j) => (
                  <svg
                    key={j}
                    className="h-4 w-4 text-accent"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="mt-4 leading-relaxed text-muted">{review.text}</p>
              <div className="mt-4">
                <p className="font-semibold">{review.name}</p>
                <p className="text-xs text-muted">{review.role}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
