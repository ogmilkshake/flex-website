import Reveal from "@/components/Reveal";

export default function ComingSoon({ kicker, title, message }: { kicker: string; title: string; message: string }) {
  return (
    <section>
      <div className="mx-auto max-w-5xl px-6 pt-20 pb-32 md:pt-32 md:pb-40">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.2em] text-[#4b4b4b] mb-6">{kicker}</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h1 className="text-[40px] md:text-[72px] leading-[0.95] font-bold tracking-tight">{title}</h1>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-8 text-lg text-[#4b4b4b] max-w-2xl leading-relaxed">{message}</p>
        </Reveal>
      </div>
    </section>
  );
}
