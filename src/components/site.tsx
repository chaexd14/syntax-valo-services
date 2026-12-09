"use client";

import * as Accordion from "@radix-ui/react-accordion";
import * as Dialog from "@radix-ui/react-dialog";
import {
  AlertTriangle,
  ArrowDownRight,
  ArrowRight,
  Check,
  ChevronDown,
  Clock3,
  Copy,
  Crosshair,
  Download,
  ExternalLink,
  FileSearch,
  Menu,
  MessageCircle,
  ShieldCheck,
  Target,
  UserRound,
  X,
} from "lucide-react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { toast, Toaster } from "sonner";
import { Button } from "@/components/ui/button";
import { faqItems } from "@/config/faq";
import { defaultCurrentRank, defaultTargetRank, rankColors } from "@/config/ranks";
import { services } from "@/config/services";
import { activeSocialLinks } from "@/config/socials";
import { siteConfig } from "@/config/site";
import { testimonials } from "@/config/testimonials";
import { calculateQuotation } from "@/lib/calculate-price";
import { formatCurrency } from "@/lib/format-currency";
import { RANK_TIERS, type Division, type RankSelection, type RankTier } from "@/types/rank";
import type { ServiceId } from "@/types/service";

const navItems = [
  ["About", "#about"],
  ["Services", "#services"],
  ["Pricing", "#pricing"],
  ["Reviews", "#reviews"],
  ["FAQ", "#faq"],
] as const;

const focusAreas = [
  "General improvement",
  "Aim and mechanics",
  "Game sense",
  "Positioning",
  "Agent mastery",
  "Decision-making",
];

const preferences = ["Priority scheduling", "Live progress updates"];

const serviceIcons = {
  rank: Target,
  coaching: Crosshair,
} satisfies Record<ServiceId, typeof Target>;

function Logo() {
  return (
    <a className="logo" href="#top" aria-label="Syntax home">
      <span className="logo-mark" aria-hidden="true">
        <i />
      </span>
      <span>SYNTAX</span>
    </a>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="navbar-shell">
      <nav className="navbar page-width" aria-label="Primary navigation">
        <Logo />
        <div className="desktop-nav">
          {navItems.map(([label, href]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </div>
        <Button asChild size="compact" className="desktop-contact">
          <a href="#contact">Contact <ArrowRight size={16} /></a>
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="mobile-menu-button"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </Button>
      </nav>
      <AnimatePresence>
        {open ? (
          <motion.div
            className="mobile-nav"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
          >
            {navItems.map(([label, href]) => (
              <a key={href} href={href} onClick={() => setOpen(false)}>
                {label}<ArrowDownRight size={18} />
              </a>
            ))}
            <a href="#contact" onClick={() => setOpen(false)}>Contact<ArrowDownRight size={18} /></a>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

function RankMark({ rank, compact = false }: { rank: RankSelection; compact?: boolean }) {
  const style = { "--rank-color": rankColors[rank.tier] } as CSSProperties;
  return (
    <span className={compact ? "rank-mark rank-mark-compact" : "rank-mark"} style={style} aria-hidden="true">
      <i />
      <b>{rank.division}</b>
    </span>
  );
}

function RankFields({
  label,
  value,
  onChange,
}: {
  label: string;
  value: RankSelection;
  onChange: (rank: RankSelection) => void;
}) {
  return (
    <div className="rank-field">
      <span className="field-label">{label}</span>
      <div className="rank-select-row">
        <RankMark rank={value} compact />
        <label className="select-wrap">
          <span className="sr-only">{label} tier</span>
          <select
            value={value.tier}
            onChange={(event) => onChange({ ...value, tier: event.target.value as RankTier })}
          >
            {RANK_TIERS.map((tier) => <option key={tier}>{tier}</option>)}
          </select>
        </label>
        <label className="select-wrap">
          <span className="sr-only">{label} division</span>
          <select
            value={value.division}
            onChange={(event) => onChange({ ...value, division: Number(event.target.value) as Division })}
          >
            {[1, 2, 3].map((division) => <option key={division} value={division}>Div {division}</option>)}
          </select>
        </label>
      </div>
    </div>
  );
}

type CalculatorProps = {
  selectedService: ServiceId;
  setSelectedService: (service: ServiceId) => void;
};

function PricingCalculator({ selectedService, setSelectedService }: CalculatorProps) {
  const [currentRank, setCurrentRank] = useState<RankSelection>(defaultCurrentRank);
  const [targetRank, setTargetRank] = useState<RankSelection>(defaultTargetRank);
  const [currentRr, setCurrentRr] = useState(0);
  const [duration, setDuration] = useState(1);
  const [focus, setFocus] = useState(focusAreas[0]);
  const [selectedPreferences, setSelectedPreferences] = useState<string[]>([]);
  const [generatedAt, setGeneratedAt] = useState("");
  const quoteRef = useRef<HTMLDivElement>(null);
  const isRankService = selectedService === "rank";
  const activeService = services.find((service) => service.id === selectedService) ?? services[0];

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setGeneratedAt(new Intl.DateTimeFormat("en-PH", { dateStyle: "medium" }).format(new Date()));
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const result = useMemo(
    () => calculateQuotation({
      service: selectedService,
      currentRank,
      targetRank,
      currentRr,
      duration,
      focus,
      preferences: selectedPreferences,
    }),
    [selectedService, currentRank, targetRank, currentRr, duration, focus, selectedPreferences],
  );

  const quoteText = useMemo(() => {
    const details = isRankService
      ? `Current rank: ${currentRank.tier} ${currentRank.division} (${currentRr} RR)\nTarget rank: ${targetRank.tier} ${targetRank.division}`
      : `Duration: ${duration} hour${duration === 1 ? "" : "s"}\nFocus: ${focus}`;
    return `SYNTAX SERVICE QUOTATION\nService: ${activeService.name}\n${details}\nEstimated total: ${result.status === "ready" ? formatCurrency(result.total) : "Custom quotation"}\nGenerated: ${generatedAt}\n\n${siteConfig.disclaimer}`;
  }, [activeService.name, currentRank, currentRr, duration, focus, generatedAt, isRankService, result, targetRank]);

  async function copyQuotation() {
    try {
      await navigator.clipboard.writeText(quoteText);
      toast.success("Quotation copied");
    } catch {
      toast.error("Could not access the clipboard. Select and copy the quotation manually.");
    }
  }

  async function saveQuotation() {
    if (!quoteRef.current) return;
    try {
      const { toPng } = await import("html-to-image");
      const dataUrl = await toPng(quoteRef.current, {
        cacheBust: true,
        pixelRatio: 2,
        backgroundColor: "#151F2B",
      });
      const link = document.createElement("a");
      const rankSlug = isRankService
        ? `-${currentRank.tier}${currentRank.division}-${targetRank.tier}${targetRank.division}`.toLowerCase()
        : `-${selectedService}-${duration}h`;
      link.download = `valorant-quotation${rankSlug}.png`;
      link.href = dataUrl;
      link.click();
      toast.success("Quotation saved as PNG");
    } catch {
      toast.error("Image export is unavailable here. Take a screenshot of the quotation card instead.");
    }
  }

  function togglePreference(preference: string) {
    setSelectedPreferences((current) =>
      current.includes(preference)
        ? current.filter((item) => item !== preference)
        : [...current, preference],
    );
  }

  return (
    <div className="calculator-shell">
      <div className="calculator-config">
        <div className="calculator-header">
          <div className="service-tabs" role="tablist" aria-label="Choose a service">
            {services.map((service) => {
              const Icon = serviceIcons[service.id];
              return (
                <button
                  key={service.id}
                  type="button"
                  role="tab"
                  aria-selected={selectedService === service.id}
                  className={selectedService === service.id ? "service-tab is-active" : "service-tab"}
                  onClick={() => setSelectedService(service.id)}
                >
                  <Icon size={17} aria-hidden="true" /> {service.shortName}
                </button>
              );
            })}
          </div>
          <span className="estimate-badge">Instant estimate</span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={selectedService}
            className="config-fields"
            initial={{ opacity: 0, clipPath: "inset(0 0 14% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0 0)" }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            {isRankService ? (
              <>
                <div className="rank-route" aria-label={`${currentRank.tier} ${currentRank.division} to ${targetRank.tier} ${targetRank.division}`}>
                  <div className="rank-endpoint">
                    <RankMark rank={currentRank} />
                    <div className="rank-endpoint-text">
                      <strong>{currentRank.tier} {currentRank.division}</strong>
                      <span>Start</span>
                    </div>
                  </div>
                  <span className="route-line" aria-hidden="true"><i /></span>
                  <div className="rank-endpoint rank-endpoint-target">
                    <RankMark rank={targetRank} />
                    <div className="rank-endpoint-text">
                      <strong>{targetRank.tier} {targetRank.division}</strong>
                      <span>Target</span>
                    </div>
                  </div>
                </div>
                <div className="field-grid two-col">
                  <RankFields label="Current rank" value={currentRank} onChange={setCurrentRank} />
                  <RankFields label="Target rank" value={targetRank} onChange={setTargetRank} />
                </div>
                <label className="range-field">
                  <span className="field-label"><span>Current RR</span><b>{currentRr} / 99</b></span>
                  <input
                    type="range"
                    min="0"
                    max="99"
                    value={currentRr}
                    style={{ "--range": `${(currentRr / 99) * 100}%` } as CSSProperties}
                    onChange={(event) => setCurrentRr(Number(event.target.value))}
                  />
                </label>
              </>
            ) : (
              <div className="field-grid two-col">
                <label className="select-wrap">
                  <span className="field-label">Session duration</span>
                  <select value={duration} onChange={(event) => setDuration(Number(event.target.value))}>
                    {[1, 2, 3].map((hours) => <option key={hours} value={hours}>{hours} hour{hours === 1 ? "" : "s"}</option>)}
                  </select>
                </label>
                <label className="select-wrap">
                  <span className="field-label">Focus area</span>
                  <select value={focus} onChange={(event) => setFocus(event.target.value)}>
                    {focusAreas.map((area) => <option key={area}>{area}</option>)}
                  </select>
                </label>
              </div>
            )}

            <div className="field-grid">
              <fieldset className="preference-field">
                <legend className="field-label">Optional preferences</legend>
                <div className="check-row">
                  {preferences.map((preference) => (
                    <label key={preference} className={selectedPreferences.includes(preference) ? "check-chip is-checked" : "check-chip"}>
                      <input
                        type="checkbox"
                        checked={selectedPreferences.includes(preference)}
                        onChange={() => togglePreference(preference)}
                      />
                      <Check size={14} />{preference}
                    </label>
                  ))}
                </div>
              </fieldset>
            </div>

            {result.status === "invalid" ? (
              <p className="field-error" role="alert"><AlertTriangle size={16} />{result.message}</p>
            ) : null}
          </motion.div>
        </AnimatePresence>
      </div>

      <aside className="quote-column">
        <motion.div
          ref={quoteRef}
          className="quotation-card"
          animate={{ boxShadow: result.status === "ready" ? "14px 18px 42px rgba(0,0,0,.28)" : "10px 14px 34px rgba(0,0,0,.2)" }}
        >
          <div className="quotation-topline"><Logo /><span>Service quotation</span></div>
          <div className="quote-service"><span>Selected service</span><strong>{activeService.name}</strong></div>

          {isRankService ? (
            <div className="quote-ranks">
              <div className="quote-rank-item">
                <RankMark rank={currentRank} compact />
                <div className="quote-rank-text">
                  <span>Current</span>
                  <strong>{currentRank.tier} {currentRank.division}</strong>
                  <small>{currentRr} RR</small>
                </div>
              </div>
              <ArrowRight aria-hidden="true" className="quote-ranks-arrow" />
              <div className="quote-rank-item quote-rank-target">
                <RankMark rank={targetRank} compact />
                <div className="quote-rank-text">
                  <span>Target</span>
                  <strong>{targetRank.tier} {targetRank.division}</strong>
                </div>
              </div>
            </div>
          ) : (
            <div className="quote-session">
              <Clock3 /><div><span>Session</span><strong>{duration} hour{duration === 1 ? "" : "s"}</strong><small>{focus}</small></div>
            </div>
          )}

          <dl className="quote-details">
            {selectedPreferences.length ? <div><dt>Preferences</dt><dd>{selectedPreferences.join(", ")}</dd></div> : null}
            <div><dt>Base estimate</dt><dd>{result.status === "ready" ? formatCurrency(result.basePrice) : "—"}</dd></div>
          </dl>

          <div className="quote-total">
            <span>Estimated total</span>
            <motion.strong key={result.total} initial={{ opacity: 0.35, y: 6 }} animate={{ opacity: 1, y: 0 }}>
              {result.status === "ready" ? formatCurrency(result.total) : "Adjust selection"}
            </motion.strong>
          </div>
          <p className="quote-date">Generated {generatedAt || "today"}</p>
          <p className="quote-disclaimer">{siteConfig.disclaimer}</p>
        </motion.div>

        <div className="quote-actions" aria-label="Quotation actions">
          <Button onClick={saveQuotation} disabled={result.status !== "ready"}><Download size={17} />Save PNG</Button>
          <Button variant="secondary" onClick={copyQuotation} disabled={result.status !== "ready"}><Copy size={17} />Copy</Button>
        </div>
      </aside>
    </div>
  );
}

function Services({ onSelect }: { onSelect: (service: ServiceId) => void }) {
  return (
    <section id="services" className="section page-width services-section">
      <div className="section-heading split-heading">
        <h2>TWO WAYS FORWARD.</h2>
        <p>Choose the format that matches the work you need. Every estimate stays transparent and every booking is confirmed directly.</p>
      </div>
      <div className="service-list">
        {services.map((service, index) => {
          const Icon = serviceIcons[service.id];
          return (
            <article key={service.id} className={`service-item service-item-${index + 1}`}>
              <div className="service-head">
                <div className="service-index">
                  <Icon aria-hidden="true" />
                  <span>{String(index + 1).padStart(2, "0")}</span>
                </div>
                <div className="service-price">
                  <span>From</span>
                  <strong>{formatCurrency(service.startingPrice)}</strong>
                </div>
              </div>
              <div className="service-body">
                <h3>{service.name}</h3>
                <p>{service.description}</p>
              </div>
              <div className="service-footer">
                <Button variant="secondary" onClick={() => onSelect(service.id)}>
                  Configure<ArrowDownRight size={16} aria-hidden="true" />
                </Button>
                <p className="service-note">
                  <AlertTriangle size={14} aria-hidden="true" />
                  <span>{service.note}</span>
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function EmptyTestimonials() {
  return (
    <section id="reviews" className="section page-width proof-section">
      <div className="proof-copy">
        <FileSearch />
        <h2>PROOF, WHEN IT’S REAL.</h2>
        <p>No manufactured reviews, inflated counters, or borrowed screenshots. Verified client feedback can be added here through <code>config/testimonials.ts</code>.</p>
      </div>
      <div className="proof-rule" aria-hidden="true"><span>REAL FEEDBACK ONLY</span></div>
    </section>
  );
}

function Testimonials() {
  if (!testimonials.length) return <EmptyTestimonials />;
  return (
    <section id="reviews" className="section page-width">
      <div className="section-heading"><h2>CLIENT FEEDBACK.</h2></div>
      <div className="testimonial-grid">
        {testimonials.map((item) => (
          <article key={`${item.name}-${item.service}`} className="testimonial-item">
            <strong>{item.name}</strong><span>{item.service}</span><p>{item.feedback}</p>
            {item.screenshot ? (
              <Dialog.Root>
                <Dialog.Trigger asChild><Button variant="secondary">View proof</Button></Dialog.Trigger>
                <Dialog.Portal>
                  <Dialog.Overlay className="dialog-overlay" />
                  <Dialog.Content className="dialog-content">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.screenshot} alt={`Feedback screenshot from ${item.name}`} />
                    <Dialog.Close asChild><Button size="icon" variant="secondary" aria-label="Close"><X /></Button></Dialog.Close>
                  </Dialog.Content>
                </Dialog.Portal>
              </Dialog.Root>
            ) : null}
          </article>
        ))}
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="section page-width faq-section">
      <div className="section-heading"><h2>BEFORE YOU QUEUE.</h2><p>Clear estimates, direct confirmation, and no hidden automation.</p></div>
      <Accordion.Root type="single" collapsible className="faq-list">
        {faqItems.map((item) => (
          <Accordion.Item value={item.question} key={item.question} className="faq-item">
            <Accordion.Header>
              <Accordion.Trigger className="faq-trigger">{item.question}<ChevronDown /></Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="faq-content"><p>{item.answer}</p></Accordion.Content>
          </Accordion.Item>
        ))}
      </Accordion.Root>
    </section>
  );
}

export function Site() {
  const [selectedService, setSelectedService] = useState<ServiceId>("rank");

  function configureService(service: ServiceId) {
    setSelectedService(service);
    document.querySelector("#pricing")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main id="top">
        <section id="pricing" className="hero">
          <div className="hero-orbit" aria-hidden="true"><span /><span /><span /></div>
          <div className="page-width hero-inner">
            <motion.div className="hero-copy" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}>
              <p className="hero-side-note">Directly operated by Syntax<br />No marketplace handoff</p>
              <h1>YOUR NEXT RANK<br />STARTS <em>HERE.</em></h1>
              <div className="hero-intro">
                <p>Build an instant estimate for a direct Valorant service, save the quotation, then confirm availability with the player doing the work.</p>
                <a href="#about" className="hero-link"><span>Why direct matters</span><ArrowDownRight size={18} aria-hidden="true" /></a>
              </div>
            </motion.div>
            <PricingCalculator selectedService={selectedService} setSelectedService={setSelectedService} />
          </div>
        </section>

        <section id="about" className="section page-width about-section">
          <div className="about-lead"><UserRound /><h2>ONE OPERATOR.<br />ONE LINE OF ACCOUNTABILITY.</h2></div>
          <div className="about-copy">
            <p className="about-main">Syntax is positioned as a direct service, not a marketplace routing your request to an unknown player.</p>
            <div className="principles">
              <div><ShieldCheck /><strong>Direct coordination</strong><p>Discuss scope, timing, and conditions with the same operator responsible for the service.</p></div>
              <div><Target /><strong>Built around your goal</strong><p>Start with the rank span or session focus that actually matters to you.</p></div>
              <div><MessageCircle /><strong>Manual confirmation</strong><p>No automated checkout. You decide only after availability and final terms are clear.</p></div>
            </div>
          </div>
        </section>

        <Services onSelect={configureService} />

        <section className="section process-section">
          <div className="page-width">
            <div className="section-heading split-heading"><h2>FROM PICK TO PING.</h2><p>A simple handoff designed for social-first booking.</p></div>
            <ol className="process-list">
              <li><span>1</span><strong>Choose</strong><p>Pick the service that matches your goal.</p></li>
              <li><span>2</span><strong>Configure</strong><p>Set the rank route or session duration.</p></li>
              <li><span>3</span><strong>Save</strong><p>Export or copy the complete quotation.</p></li>
              <li><span>4</span><strong>Confirm</strong><p>Send it to Syntax and arrange details manually.</p></li>
            </ol>
          </div>
        </section>

        <Testimonials />
        <Faq />

        <section id="contact" className="contact-section">
          <div className="page-width contact-inner">
            <h2>READY TO<br />LEVEL UP?</h2>
            <div>
              <p>Have a custom rank span or a question the calculator cannot answer? Reach out directly and attach your saved quotation.</p>
              {activeSocialLinks.length ? (
                <div className="social-list">
                  {activeSocialLinks.map((social) => (
                    <Button asChild key={social.platform}><a href={social.url} target="_blank" rel="noreferrer">{social.label}<ExternalLink size={16} /></a></Button>
                  ))}
                </div>
              ) : (
                <div className="contact-empty"><MessageCircle /><span>Contact links are ready to activate in <code>config/socials.ts</code>.</span></div>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="page-width footer-grid">
          <div><Logo /><p>Direct Valorant services, configured clearly and confirmed personally.</p></div>
          <div className="footer-links">{navItems.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</div>
          <p className="footer-legal">{siteConfig.riotDisclaimer}<br /><br />Account sharing and rank manipulation may violate Riot Games rules and can result in account penalties. This site never requests Riot account credentials.</p>
        </div>
        <div className="page-width footer-bottom"><span>© {new Date().getFullYear()} Syntax</span><span>Static, private-by-design quotation flow</span></div>
      </footer>
      <Toaster theme="dark" position="bottom-center" richColors />
    </MotionConfig>
  );
}
