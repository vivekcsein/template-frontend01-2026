import { ArrowRight } from "lucide-react";
import { Button } from "../ui";

const Footer = () => {
  return (
    <div className="relative flex flex-col justify-center items-center pt-24 pb-32 border-t">
      {/* Footer CTA */}
      <div className="mx-auto max-w-3xl text-center space-y-6">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">
          Ready to build something great?
        </h2>
        <p className="text-lg text-slate-600 dark:text-slate-400">
          Start with create-frontend-2026 today and focus on what matters.
        </p>
        <Button className="inline-flex items-center justify-center gap-2 rounded-lg bg-foreground px-8 py-3 font-semibold text-background transition-all hover:shadow-lg hover:scale-105">
          Get Started Now
          <ArrowRight className="w-5 h-5" />
        </Button>
      </div>
    </div>
  );
};

export default Footer;
