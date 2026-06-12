import { useState } from "react";
import { CheckCircle, AlertCircle, Loader2, Sparkles, Send } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Waitlist() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [selectedFocus, setSelectedFocus] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const trackingOptions = [
    "Peptides",
    "Supplements",
    "Medications",
    "Labs",
    "Body composition",
    "Recovery",
    "Multiple protocols",
    "Other",
  ];

  const toggleOption = (option: string) => {
    if (selectedFocus.includes(option)) {
      setSelectedFocus(selectedFocus.filter((item) => item !== option));
    } else {
      setSelectedFocus([...selectedFocus, option]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Basic Validation
    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (selectedFocus.length === 0) {
      setError("Please select at least one item you are tracking.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          tracking_focus: selectedFocus,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSuccess(true);
        // Reset form
        setName("");
        setEmail("");
        setSelectedFocus([]);
      } else {
        setError(data.message || "Something went wrong. Please try again.");
      }
    } catch (err) {
      setError("Failed to connect to waitlist. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="waitlist" className="py-20 md:py-28 bg-gradient-to-b from-white to-[#EDF4ED]/40 relative">
      <div className="absolute top-0 left-[20%] w-[300px] h-[300px] rounded-full bg-secondary/30 blur-[80px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        
        {/* Section Header */}
        <div className="max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#2E7D3B] bg-[#EDF4ED] px-3.5 py-1.5 rounded-full border border-[#DCE8DC]">
            Early Access
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#151515] mt-6 mb-5 tracking-tight">
            Built for people taking their health seriously.
          </h2>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
            Join early access for Vector Health and help shape the future of protocol tracking.
          </p>
        </div>

        {/* Form Card */}
        <div className="max-w-xl mx-auto bg-white border border-border rounded-[28px] p-6 md:p-8 shadow-premium text-left relative overflow-hidden">
          
          {success ? (
            /* Success State */
            <div className="py-8 text-center animate-in fade-in zoom-in-95 duration-300">
              <div className="h-16 w-16 bg-[#EDF4ED] border border-[#DCE8DC] rounded-2xl flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="h-8 w-8 text-primary animate-bounce" />
              </div>
              <h3 className="text-xl font-bold text-[#151515] mb-2">You're on the list!</h3>
              <p className="text-sm text-muted-foreground max-w-sm mx-auto mb-6">
                We'll be in touch as early access opens. Thank you for joining Vector Health.
              </p>
              <Button
                onClick={() => setSuccess(false)}
                variant="outline"
                className="rounded-full text-xs font-bold px-6"
              >
                Sign up another email
              </Button>
            </div>
          ) : (
            /* Waitlist Form */
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Name Field */}
              <div className="space-y-2">
                <label htmlFor="name-input" className="text-xs font-bold text-[#151515] uppercase tracking-wider block">
                  Name
                </label>
                <input
                  type="text"
                  id="name-input"
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-2xl border border-border bg-[#F8FAF8] px-4 py-3.5 text-sm text-[#151515] placeholder:text-muted-foreground focus:outline-none focus:border-primary/40 focus:bg-white transition-all shadow-sm"
                  required
                />
              </div>

              {/* Email Field */}
              <div className="space-y-2">
                <label htmlFor="email-input" className="text-xs font-bold text-[#151515] uppercase tracking-wider block">
                  Email
                </label>
                <input
                  type="email"
                  id="email-input"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-2xl border border-border bg-[#F8FAF8] px-4 py-3.5 text-sm text-[#151515] placeholder:text-muted-foreground focus:outline-none focus:border-primary/40 focus:bg-white transition-all shadow-sm"
                  required
                />
              </div>

              {/* Tracking Choices Options */}
              <div className="space-y-3">
                <label className="text-xs font-bold text-[#151515] uppercase tracking-wider block">
                  What are you currently tracking?
                </label>
                <p className="text-[11px] text-muted-foreground">Select all that apply:</p>
                
                <div className="flex flex-wrap gap-2 pt-1.5">
                  {trackingOptions.map((opt) => {
                    const isSelected = selectedFocus.includes(opt);
                    return (
                      <button
                        type="button"
                        key={opt}
                        onClick={() => toggleOption(opt)}
                        className={`text-xs font-bold px-4 py-2 rounded-full border transition-all ${
                          isSelected
                            ? "bg-[#EDF4ED] border-primary text-primary shadow-sm"
                            : "bg-[#F8FAF8] border-border text-muted-foreground hover:bg-white hover:text-foreground shadow-sm"
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Error Display */}
              {error && (
                <div className="flex items-center gap-2 text-xs text-destructive font-bold bg-destructive/5 border border-destructive/10 p-3.5 rounded-xl animate-in fade-in duration-200">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {/* Submit CTA */}
              <Button
                type="submit"
                disabled={loading}
                className="w-full rounded-full bg-primary hover:bg-[#1F5F2E] text-white text-sm font-semibold py-6 shadow-premium transition-all duration-300 hover:shadow-xl hover:shadow-primary/25 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Reserving your spot...</span>
                  </>
                ) : (
                  <>
                    <span>Request Early Access</span>
                    <Send className="h-3.5 w-3.5" />
                  </>
                )}
              </Button>

              {/* Founder Price Promo Code Note */}
              <div className="text-center pt-3 border-t border-border/50 text-[10px] text-muted-foreground font-semibold flex items-center justify-center gap-1">
                <Sparkles className="h-3.5 w-3.5 text-primary" />
                <span>Early members may receive founder pricing when Vector launches.</span>
              </div>

              {/* TODO: Connect waitlist form submission to Supabase.
                  Suggested data structure:
                    name: text
                    email: text (unique)
                    tracking_focus: text[] / jsonb
                    created_at: timestamp with time zone default now()
              */}

            </form>
          )}

        </div>

      </div>
    </section>
  );
}
